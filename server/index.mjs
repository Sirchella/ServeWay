import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readDb, writeDb, SEED_SHIPMENTS } from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 4000);
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@servewayy.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ServeWayAdmin2026!';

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

      if (pathname === '/api/admin/login' && req.method === 'POST') {
        const body = await readBody(req);
        if (body.email === ADMIN_EMAIL && body.password === ADMIN_PASSWORD) {
          return sendJson(res, 200, {
            token: `sw-admin-${Buffer.from(`${ADMIN_EMAIL}:${Date.now()}`).toString('base64')}`,
            admin: { email: ADMIN_EMAIL, name: 'ServeWay Operations Admin', role: 'Dispatcher Admin' },
          });
        }
        return sendJson(res, 401, { error: 'Invalid admin email or password.' });
      }

      if (pathname === '/api/shipments') {
        const db = readDb();
        if (req.method === 'GET') {
          return sendJson(res, 200, Object.values(db.shipments));
        }
        if (req.method === 'POST') {
          const body = await readBody(req);
          const trackingNumber = (
            body.trackingNumber || `SW-${Math.floor(100000 + Math.random() * 900000)}-US`
          ).toUpperCase();
          const totalDurationMinutes = Number(body.totalDurationMinutes) || 300;
          const launchedAt = body.launchedAt || new Date().toISOString();
          const elapsedMins = Math.max(0, (Date.now() - Date.parse(launchedAt)) / 60000);
          const initialProgress = Math.min(100, Math.max(0, Number(((elapsedMins / totalDurationMinutes) * 100).toFixed(1))));
          const newShipment = {
            trackingNumber,
            origin: body.origin || 'Chicago O’Hare Cargo Gate (ORD)',
            destination: body.destination || 'Hamburg Maritime Terminal (HAM)',
            estimatedDelivery: body.estimatedDelivery || `${Math.round((totalDurationMinutes / 60) * 10) / 10}h from launch`,
            serviceType: body.serviceType || 'Priority Air Freight',
            status: initialProgress >= 100 ? 'Delivered' : initialProgress >= 75 ? 'Out for Delivery' : initialProgress >= 15 ? 'In Transit' : (body.status || 'Order Placed'),
            customsStatus: initialProgress >= 75 ? 'Cleared' : (body.customsStatus || 'Pending'),
            weightKg: Number(body.weightKg) || 120,
            dimensions: body.dimensions || '100 x 80 x 80 cm',
            carrier: body.carrier || 'ServeWay Global Fleet',
            sender: body.sender || 'Verified Shipper',
            recipient: body.recipient || 'Verified Recipient',
            launchedAt,
            routeProgress: body.routeProgress !== undefined ? Number(body.routeProgress) : initialProgress,
            totalDurationMinutes,
            totalStops: Number(body.totalStops) || 12,
            speedLabel: 'Manifest Registered',
            originCoordinates: body.originCoordinates || { lat: 41.974, lng: -87.907, code: 'ORG' },
            destinationCoordinates: body.destinationCoordinates || { lat: 53.551, lng: 9.993, code: 'DST' },
            liveCoordinates: body.liveCoordinates || { lat: 41.974, lng: -87.907, locationName: body.origin || 'Origin Gate' },
            timeline: [
              {
                id: `evt-${Date.now()}`,
                title: 'Shipment Created by Dispatch Admin',
                location: body.origin || 'Origin Hub',
                timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
                description: 'Manifest generated and tracking number activated.',
                status: body.status || 'Order Placed',
                completed: true,
                current: true,
              },
            ],
          };
          db.shipments[trackingNumber] = newShipment;
          writeDb(db);
          return sendJson(res, 201, newShipment);
        }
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

        if (req.method === 'PATCH' && !action) {
          const body = await readBody(req);
          const s = db.shipments[trackingId];
          Object.assign(s, body);
          if (body.status) {
            s.timeline = (s.timeline || []).map((e) => ({ ...e, current: false }));
            s.timeline.push({
              id: `adm-${Date.now()}`,
              title: `Admin Status Update: ${body.status}`,
              location: s.liveCoordinates?.locationName || s.destination,
              timestamp: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
              description: body.exceptionReason || `Updated by Operations Admin (${s.customsStatus || 'Cleared'})`,
              status: body.status,
              completed: body.status !== 'Exception',
              current: true,
            });
          }
          writeDb(db);
          return sendJson(res, 200, s);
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

      const ticketPatchMatch = pathname.match(/^\/api\/tickets\/([^/]+)$/);
      if (ticketPatchMatch && req.method === 'PATCH') {
        const tid = decodeURIComponent(ticketPatchMatch[1]);
        const body = await readBody(req);
        const db = readDb();
        const found = db.tickets.find((t) => t.ticketId === tid);
        if (!found) return sendJson(res, 404, { error: 'Ticket not found' });
        found.status = body.status || found.status;
        writeDb(db);
        return sendJson(res, 200, found);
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

      if (pathname === '/api/alerts' && req.method === 'POST') {
        const body = await readBody(req);
        const db = readDb();
        db.alerts = db.alerts || [];
        const record = { ...body, subscribedAt: new Date().toISOString() };
        db.alerts.unshift(record);
        writeDb(db);
        return sendJson(res, 201, record);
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
