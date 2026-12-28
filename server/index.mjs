import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readDb, writeDb, SEED_SHIPMENTS } from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 4000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(reqPath, res) {
  if (!fs.existsSync(DIST_DIR)) {
    return sendJson(res, 404, { error: 'Not found' });
  }
  const safePath = reqPath === '/' ? '/index.html' : reqPath;
  let filePath = path.join(DIST_DIR, safePath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://localhost:${PORT}`);
    const pathname = url.pathname;

    if (req.method === 'OPTIONS') {
      return sendJson(res, 204, {});
    }

    try {
      if (pathname === '/api/health' && req.method === 'GET') {
        return sendJson(res, 200, {
          status: 'ok',
          service: 'ServeWay Logistics API',
          timestamp: new Date().toISOString(),
        });
      }

      if (pathname === '/api/shipments' && req.method === 'GET') {
        const db = readDb();
        return sendJson(res, 200, Object.values(db.shipments));
      }

      const shipmentMatch = pathname.match(/^\/api\/shipments\/([^/]+)(?:\/(reset|instructions))?$/);
      if (shipmentMatch) {
        const trackingId = decodeURIComponent(shipmentMatch[1]).trim().toUpperCase();
        const action = shipmentMatch[2];
        const db = readDb();

        if (!db.shipments[trackingId]) {
          return sendJson(res, 404, {
            error: `No shipment found matching "${trackingId}". Please verify your tracking ID or try a sample: SW-849204-US, SW-104928-EU, SW-773019-ASIA, or SW-900112-DEL.`,
          });
        }

        if (req.method === 'GET' && !action) {
          return sendJson(res, 200, db.shipments[trackingId]);
        }

        if (req.method === 'POST' && action === 'reset') {
          if (SEED_SHIPMENTS[trackingId]) {
            db.shipments[trackingId] = structuredClone(SEED_SHIPMENTS[trackingId]);
            writeDb(db);
          }
          return sendJson(res, 200, db.shipments[trackingId]);
        }

        if (req.method === 'PATCH' && action === 'instructions') {
          const body = await readBody(req);
          db.shipments[trackingId].deliveryInstructions = body;
          writeDb(db);
          return sendJson(res, 200, db.shipments[trackingId]);
        }
      }

      if (pathname === '/api/quotes') {
        const db = readDb();
        if (req.method === 'GET') return sendJson(res, 200, db.quotes);
        if (req.method === 'POST') {
          const body = await readBody(req);
          db.quotes.unshift({ ...body, savedAt: new Date().toISOString() });
          db.quotes = db.quotes.slice(0, 50);
          writeDb(db);
          return sendJson(res, 201, body);
        }
      }

      if (pathname === '/api/tickets') {
        const db = readDb();
        if (req.method === 'GET') return sendJson(res, 200, db.tickets);
        if (req.method === 'POST') {
          const body = await readBody(req);
          const ticket = {
            ticketId: `SWT-${Math.floor(100000 + Math.random() * 900000)}`,
            ...body,
            status: 'Open',
            createdAt: new Date().toISOString(),
          };
          db.tickets.unshift(ticket);
          writeDb(db);
          return sendJson(res, 201, ticket);
        }
      }

      if (pathname === '/api/applications') {
        const db = readDb();
        if (req.method === 'GET') return sendJson(res, 200, db.applications);
        if (req.method === 'POST') {
          const body = await readBody(req);
          const application = {
            refId: `SWA-${Math.floor(100000 + Math.random() * 900000)}`,
            ...body,
            status: 'Received',
            submittedAt: new Date().toISOString(),
          };
          db.applications.unshift(application);
          writeDb(db);
          return sendJson(res, 201, application);
        }
      }

      if (pathname === '/api/newsletter' && req.method === 'POST') {
        const body = await readBody(req);
        const db = readDb();
        if (body.email && !db.newsletter.includes(body.email)) {
          db.newsletter.push(body.email);
          writeDb(db);
        }
        return sendJson(res, 201, { subscribed: true, email: body.email });
      }

      if (pathname.startsWith('/api/')) {
        return sendJson(res, 404, { error: 'API endpoint not found' });
      }

      return serveStatic(pathname, res);
    } catch (err) {
      return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Internal server error' });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = createAppServer();
  server.listen(PORT, () => {
    console.log(`ServeWay Logistics API listening on http://localhost:${PORT}`);
  });
}
