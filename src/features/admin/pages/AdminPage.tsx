import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Tabs,
  Tab,
  Chip,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import CalculateIcon from '@mui/icons-material/Calculate';
import WorkIcon from '@mui/icons-material/Work';
import type { Shipment, QuoteResult } from '@/types';
import { getAllSeededShipments, getLocalCustomShipments } from '@/features/tracking/api/tracking.api';
import { isSupabaseConfigured, sbSelect, sbUpsert, sbPatch } from '@/lib/supabaseRest';
import { useAppSelector } from '@/store';

interface TicketRecord {
  ticketId: string;
  fullName: string;
  email: string;
  department?: string;
  subject: string;
  message: string;
  status?: string;
  createdAt?: string;
}

interface ApplicationRecord {
  refId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  resumeName?: string;
  submittedAt?: string;
}

const DEMO_ADMIN_EMAIL = 'admin@servewayy.com';
const DEMO_ADMIN_PASS = 'ServeWayAdmin2026!';

const KNOWN_HUB_COORDS: Record<string, { lat: number; lng: number; code: string }> = {
  chicago: { lat: 41.974, lng: -87.907, code: 'ORD' },
  ord: { lat: 41.974, lng: -87.907, code: 'ORD' },
  'new york': { lat: 40.641, lng: -73.778, code: 'JFK' },
  jfk: { lat: 40.641, lng: -73.778, code: 'JFK' },
  london: { lat: 51.47, lng: -0.454, code: 'LHR' },
  lhr: { lat: 51.47, lng: -0.454, code: 'LHR' },
  hamburg: { lat: 53.551, lng: 9.993, code: 'HAM' },
  ham: { lat: 53.551, lng: 9.993, code: 'HAM' },
  rotterdam: { lat: 51.924, lng: 4.477, code: 'RTM' },
  rtm: { lat: 51.924, lng: 4.477, code: 'RTM' },
  paris: { lat: 49.009, lng: 2.547, code: 'CDG' },
  cdg: { lat: 49.009, lng: 2.547, code: 'CDG' },
  singapore: { lat: 1.364, lng: 103.991, code: 'SIN' },
  sin: { lat: 1.364, lng: 103.991, code: 'SIN' },
  dubai: { lat: 25.253, lng: 55.365, code: 'DXB' },
  dxb: { lat: 25.253, lng: 55.365, code: 'DXB' },
  lagos: { lat: 6.577, lng: 3.321, code: 'LOS' },
  los: { lat: 6.577, lng: 3.321, code: 'LOS' },
  shanghai: { lat: 31.144, lng: 121.808, code: 'PVG' },
  pvg: { lat: 31.144, lng: 121.808, code: 'PVG' },
  tokyo: { lat: 35.549, lng: 139.779, code: 'HND' },
  hnd: { lat: 35.549, lng: 139.779, code: 'HND' },
  miami: { lat: 25.795, lng: -80.287, code: 'MIA' },
  mia: { lat: 25.795, lng: -80.287, code: 'MIA' },
};

const resolveLocationCoords = (text: string, fallback: { lat: number; lng: number; code: string }) => {
  const lower = text.toLowerCase();
  const parenMatch = text.match(/\(([A-Za-z]{3,4})\)/);
  const derivedCode = parenMatch
    ? parenMatch[1].toUpperCase()
    : text.trim().replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || fallback.code;
  for (const [key, coords] of Object.entries(KNOWN_HUB_COORDS)) {
    if (lower.includes(key)) {
      return { ...coords, code: derivedCode };
    }
  }
  return { ...fallback, code: derivedCode };
};

const buildMilestoneEvent = (
  status: Shipment['status'],
  title: string,
  location: string,
  description: string
) => {
  const now = new Date();
  return {
    id: `adm-${now.getTime()}`,
    title,
    location,
    timestamp: `Today • ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
    description,
    status,
    completed: status !== 'Exception',
    current: true,
  };
};

export const AdminPage: React.FC = () => {
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const [session, setSession] = useState<{ token: string; email: string } | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem('serveway_admin_session');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [tab, setTab] = useState(0);

  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [quotes, setQuotes] = useState<QuoteResult[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);

  const toLocalDateTimeInput = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const [checkpointTarget, setCheckpointTarget] = useState<Shipment | null>(null);
  const [checkpointForm, setCheckpointForm] = useState({
    status: 'In Transit' as Shipment['status'],
    location: '',
    title: '',
    description: '',
  });
  const [createOpen, setCreateOpen] = useState(false);
  const [newShip, setNewShip] = useState({
    trackingNumber: '',
    origin: '',
    destination: '',
    serviceType: 'Priority Air Freight',
    weightKg: 350,
    durationHours: 5,
    launchTimeLocal: toLocalDateTimeInput(new Date()),
    sender: '',
    recipient: '',
  });

  const loadDashboardData = useCallback(async () => {
    if (isSupabaseConfigured()) {
      try {
        const [sbShips, sbTickets, sbQuotes, sbApps] = await Promise.all([
          sbSelect<{ data: Shipment }>('shipments', 'select=data&order=updated_at.desc'),
          sbSelect<{ data: TicketRecord }>('tickets', 'select=data&order=created_at.desc'),
          sbSelect<{ data: QuoteResult }>('quotes', 'select=data&order=created_at.desc'),
          sbSelect<{ data: ApplicationRecord }>('applications', 'select=data&order=created_at.desc'),
        ]);
        const seeded = getAllSeededShipments();
        const sbMap = new Map(sbShips.map((r) => [r.data.trackingNumber, r.data]));
        for (const s of seeded) {
          if (!sbMap.has(s.trackingNumber)) sbMap.set(s.trackingNumber, s);
        }
        setShipments(Array.from(sbMap.values()));
        setTickets(sbTickets.map((r) => r.data));
        setQuotes(sbQuotes.map((r) => r.data));
        setApplications(sbApps.map((r) => r.data));
        return;
      } catch {
        // Fall through to /api or localStorage
      }
    }

    // Load shipments (API with local fallback; guard against SPA HTML rewrites returning string)
    try {
      const res = await axios.get<Shipment[]>('/api/shipments', { timeout: 2000 });
      if (Array.isArray(res.data)) {
        setShipments(res.data);
      } else {
        setShipments(getAllSeededShipments());
      }
    } catch {
      setShipments(getAllSeededShipments());
    }

    // Load tickets
    try {
      const res = await axios.get<TicketRecord[]>('/api/tickets', { timeout: 2000 });
      if (Array.isArray(res.data)) {
        setTickets(res.data);
      } else {
        throw new Error('Non-array response');
      }
    } catch {
      try {
        const local = JSON.parse(localStorage.getItem('serveway_contact_tickets') || '[]');
        setTickets(Array.isArray(local) ? local : []);
      } catch {
        setTickets([]);
      }
    }

    // Load quotes
    try {
      const res = await axios.get<QuoteResult[]>('/api/quotes', { timeout: 2000 });
      if (Array.isArray(res.data)) {
        setQuotes(res.data);
      } else {
        throw new Error('Non-array response');
      }
    } catch {
      try {
        const local = JSON.parse(localStorage.getItem('serveway_saved_quotes') || '[]');
        setQuotes(Array.isArray(local) ? local : []);
      } catch {
        setQuotes([]);
      }
    }

    // Load applications
    try {
      const res = await axios.get<ApplicationRecord[]>('/api/applications', { timeout: 2000 });
      if (Array.isArray(res.data)) {
        setApplications(res.data);
      } else {
        throw new Error('Non-array response');
      }
    } catch {
      try {
        const local = JSON.parse(localStorage.getItem('serveway_job_applications') || '[]');
        setApplications(Array.isArray(local) ? local : []);
      } catch {
        setApplications([]);
      }
    }
  }, []);

  useEffect(() => {
    if (session) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void loadDashboardData();
    }
  }, [session, loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      const res = await axios.post<{ token: string; admin: { email: string } }>(
        '/api/admin/login',
        { email: email.trim(), password },
        { timeout: 2500 }
      );
      if (res.data && typeof res.data === 'object' && res.data.token && res.data.admin?.email) {
        const sess = { token: res.data.token, email: res.data.admin.email };
        localStorage.setItem('serveway_admin_session', JSON.stringify(sess));
        setSession(sess);
        return;
      }
      throw new Error('Non-JSON response');
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setLoginError('Invalid admin email or password.');
        return;
      }
      // Static hosting fallback (e.g. Vercel)
      if (email.trim() === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASS) {
        const sess = { token: `sw-local-${Date.now()}`, email: DEMO_ADMIN_EMAIL };
        localStorage.setItem('serveway_admin_session', JSON.stringify(sess));
        setSession(sess);
      } else {
        setLoginError('Invalid admin email or password.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('serveway_admin_session');
    setSession(null);
  };

  const handleCreateShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    const trackingNumber = (
      newShip.trackingNumber.trim() || `SW-${Math.floor(100000 + Math.random() * 900000)}-US`
    ).toUpperCase();

    const durationHrs = Math.max(0.25, Number(newShip.durationHours) || 5);
    const totalDurationMinutes = Math.round(durationHrs * 60);
    const launchedDate = newShip.launchTimeLocal ? new Date(newShip.launchTimeLocal) : new Date();
    const launchedAt = Number.isNaN(launchedDate.getTime()) ? new Date().toISOString() : launchedDate.toISOString();
    const elapsedMins = Math.max(0, (Date.now() - Date.parse(launchedAt)) / 60000);
    const initialProgress = Math.min(100, Math.max(0, Number(((elapsedMins / totalDurationMinutes) * 100).toFixed(1))));
    const etaDate = new Date(Date.parse(launchedAt) + totalDurationMinutes * 60000);
    const originCoords = resolveLocationCoords(newShip.origin, { lat: 40.712, lng: -74.006, code: 'ORG' });
    const destCoords = resolveLocationCoords(newShip.destination, { lat: 51.47, lng: -0.454, code: 'DST' });
    const tFrac = initialProgress / 100;
    const curLat = Number((originCoords.lat + (destCoords.lat - originCoords.lat) * tFrac).toFixed(3));
    const curLng = Number((originCoords.lng + (destCoords.lng - originCoords.lng) * tFrac).toFixed(3));

    const payload: Shipment = {
      trackingNumber,
      origin: newShip.origin.trim(),
      destination: newShip.destination.trim(),
      estimatedDelivery: `Est. ${etaDate.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })} (${durationHrs}h)`,
      serviceType: newShip.serviceType,
      status: initialProgress >= 100 ? 'Delivered' : initialProgress >= 75 ? 'Out for Delivery' : initialProgress >= 15 ? 'In Transit' : 'Order Placed',
      customsStatus: initialProgress >= 75 ? 'Cleared' : 'Pending',
      weightKg: Number(newShip.weightKg) || 100,
      dimensions: '100 x 80 x 80 cm',
      carrier: 'ServeWay Global Fleet',
      sender: newShip.sender.trim(),
      recipient: newShip.recipient.trim(),
      launchedAt,
      routeProgress: initialProgress,
      totalDurationMinutes,
      totalStops: 12,
      speedLabel: 'Manifest Registered',
      originCoordinates: originCoords,
      destinationCoordinates: destCoords,
      liveCoordinates: { lat: curLat, lng: curLng, locationName: newShip.origin.trim() },
      timeline: [
        {
          id: `evt-${Date.now()}`,
          title: 'Shipment Launched by Dispatch Admin',
          location: newShip.origin,
          timestamp: launchedDate.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
          description: `Delivery window set to ${durationHrs} hours from launch.`,
          status: 'Order Placed',
          completed: true,
          current: true,
        },
      ],
    };

    if (isSupabaseConfigured()) {
      try {
        await sbUpsert('shipments', { tracking_number: trackingNumber, data: payload }, 'tracking_number');
        setShipments((prev) => [payload, ...prev.filter((s) => s.trackingNumber !== trackingNumber)]);
        setCreateOpen(false);
        setNewShip({ ...newShip, trackingNumber: '' });
        return;
      } catch {
        // Fall through to /api or localStorage
      }
    }

    try {
      const res = await axios.post<Shipment>('/api/shipments', payload, { timeout: 2000 });
      if (res.data && typeof res.data === 'object' && 'trackingNumber' in res.data) {
        setShipments((prev) => [res.data, ...prev]);
      } else {
        throw new Error('Non-JSON response');
      }
    } catch {
      const custom = getLocalCustomShipments();
      custom[trackingNumber] = payload;
      localStorage.setItem('serveway_custom_shipments', JSON.stringify(custom));
      setShipments((prev) => [payload, ...prev]);
    }

    setCreateOpen(false);
    setNewShip({ ...newShip, trackingNumber: '' });
  };

  const handleUpdateShipmentStatus = async (
    trackingNumber: string,
    status: Shipment['status'],
    customCheckpoint?: { location: string; title: string; description: string }
  ) => {
    const customsStatus: Shipment['customsStatus'] =
      status === 'Exception' ? 'Inspection Hold' : status === 'Delivered' || status === 'Out for Delivery' ? 'Cleared' : 'Submitted';
    const progressByStatus: Record<Shipment['status'], number> = {
      'Order Placed': 10,
      'Picked Up': 25,
      'In Transit': 55,
      'Out for Delivery': 85,
      Delivered: 100,
      Exception: 50,
    };
    const target = shipments.find((s) => s.trackingNumber === trackingNumber);
    const routeProgress =
      status === 'Delivered'
        ? 100
        : Math.max(target?.routeProgress ?? 0, progressByStatus[status] ?? 50);

    const newEvent = buildMilestoneEvent(
      status,
      customCheckpoint?.title?.trim() || `Status Updated: ${status}`,
      customCheckpoint?.location?.trim() || target?.liveCoordinates?.locationName || target?.destination || 'Transit Hub',
      customCheckpoint?.description?.trim() || `Updated by Operations Admin (${customsStatus})`
    );

    const updatedTimeline = [...(target?.timeline || []).map((e) => ({ ...e, current: false })), newEvent];

    if (isSupabaseConfigured() && target) {
      const updated: Shipment = {
        ...target,
        status,
        customsStatus,
        routeProgress,
        liveCoordinates: target.liveCoordinates
          ? { ...target.liveCoordinates, locationName: newEvent.location }
          : undefined,
        timeline: updatedTimeline,
      };
      try {
        await sbUpsert('shipments', { tracking_number: trackingNumber, data: updated }, 'tracking_number');
        setShipments((prev) => prev.map((s) => (s.trackingNumber === trackingNumber ? updated : s)));
        return;
      } catch {
        // Fall through
      }
    }

    try {
      const res = await axios.patch<Shipment>(
        `/api/shipments/${encodeURIComponent(trackingNumber)}`,
        { status, customsStatus, routeProgress, timeline: updatedTimeline },
        { timeout: 2000 }
      );
      if (res.data && typeof res.data === 'object' && 'trackingNumber' in res.data) {
        setShipments((prev) => prev.map((s) => (s.trackingNumber === trackingNumber ? res.data : s)));
        return;
      }
      throw new Error('Non-JSON response');
    } catch {
      setShipments((prev) =>
        prev.map((s) =>
          s.trackingNumber === trackingNumber
            ? {
                ...s,
                status,
                customsStatus,
                routeProgress,
                liveCoordinates: s.liveCoordinates
                  ? { ...s.liveCoordinates, locationName: newEvent.location }
                  : undefined,
                timeline: updatedTimeline,
              }
            : s
        )
      );
    }
  };

  const handleSaveCheckpoint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkpointTarget) return;
    await handleUpdateShipmentStatus(checkpointTarget.trackingNumber, checkpointForm.status, {
      location: checkpointForm.location,
      title: checkpointForm.title,
      description: checkpointForm.description,
    });
    setCheckpointTarget(null);
    setCheckpointForm({ status: 'In Transit', location: '', title: '', description: '' });
  };

  const handleResolveTicket = async (ticketId: string) => {
    const target = tickets.find((t) => t.ticketId === ticketId);
    if (isSupabaseConfigured() && target) {
      try {
        await sbPatch('tickets', `ticket_id=eq.${encodeURIComponent(ticketId)}`, {
          data: { ...target, status: 'Resolved' },
        });
      } catch {
        // Fall through
      }
    }
    try {
      await axios.patch(`/api/tickets/${encodeURIComponent(ticketId)}`, { status: 'Resolved' }, { timeout: 2000 });
    } catch {
      // fallback local update
    }
    setTickets((prev) => {
      const next = prev.map((t) => (t.ticketId === ticketId ? { ...t, status: 'Resolved' } : t));
      localStorage.setItem('serveway_contact_tickets', JSON.stringify(next));
      return next;
    });
  };

  if (!session) {
    return (
      <div className="py-16 min-h-[80dvh] flex items-center justify-center px-4">
        <Paper
          className={`w-full max-w-md p-6 sm:p-8 rounded-2xl border ${
            isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#C85A32]/20 text-[#C85A32]">
              <LockIcon />
            </div>
            <div>
              <Typography variant="h4" className="font-editorial font-bold">
                Admin Operations Login
              </Typography>
              <span className="text-xs text-slate-400">ServeWay Dispatch & Fleet Control</span>
            </div>
          </div>

          {loginError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {loginError}
            </Alert>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <TextField
              fullWidth
              type="email"
              label="Admin Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ backgroundColor: '#C85A32', py: 1.4, fontWeight: 700, '&:hover': { backgroundColor: '#B54D27' } }}
            >
              Sign In to Dispatch Portal
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800/60 text-xs text-slate-400 space-y-1">
            <span className="font-semibold text-slate-300 block">Demo Admin Credentials:</span>
            <div>Email: <code className="text-[#FF8C61]">{DEMO_ADMIN_EMAIL}</code></div>
            <div>Password: <code className="text-[#FF8C61]">{DEMO_ADMIN_PASS}</code></div>
          </div>
        </Paper>
      </div>
    );
  }

  return (
    <div className="py-12 min-h-[85dvh]">
      <Container maxWidth="xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-1">
              Operations Control Center • {session.email}
            </span>
            <Typography variant="h1" className="font-editorial font-bold text-white">
              ServeWay Admin Portal
            </Typography>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateOpen(true)}
              sx={{ backgroundColor: '#C85A32', fontWeight: 700, '&:hover': { backgroundColor: '#B54D27' } }}
            >
              New Shipment
            </Button>
            <Button
              variant="outlined"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{ borderColor: 'rgba(255,255,255,0.2)', color: '#F8FAFC' }}
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Paper className="p-4 rounded-xl border border-slate-800" sx={{ backgroundColor: '#131D3B' }}>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <LocalShippingIcon fontSize="small" className="text-[#C85A32]" /> Active Shipments
            </div>
            <div className="text-2xl font-bold text-white font-mono">{shipments.length}</div>
          </Paper>
          <Paper className="p-4 rounded-xl border border-slate-800" sx={{ backgroundColor: '#131D3B' }}>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <ConfirmationNumberIcon fontSize="small" className="text-sky-400" /> Support / Bookings
            </div>
            <div className="text-2xl font-bold text-white font-mono">{tickets.length}</div>
          </Paper>
          <Paper className="p-4 rounded-xl border border-slate-800" sx={{ backgroundColor: '#131D3B' }}>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <CalculateIcon fontSize="small" className="text-emerald-400" /> Calculated Quotes
            </div>
            <div className="text-2xl font-bold text-white font-mono">{quotes.length}</div>
          </Paper>
          <Paper className="p-4 rounded-xl border border-slate-800" sx={{ backgroundColor: '#131D3B' }}>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <WorkIcon fontSize="small" className="text-amber-400" /> Job Applications
            </div>
            <div className="text-2xl font-bold text-white font-mono">{applications.length}</div>
          </Paper>
        </div>

        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            mb: 4,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            '& .MuiTabs-indicator': { backgroundColor: '#C85A32' },
            '& .MuiTab-root': { color: '#94A3B8', textTransform: 'none', fontWeight: 600 },
            '& .Mui-selected': { color: '#C85A32 !important' },
          }}
        >
          <Tab label={`Shipments (${shipments.length})`} />
          <Tab label={`Tickets & Bookings (${tickets.length})`} />
          <Tab label={`Quotes (${quotes.length})`} />
          <Tab label={`Applications (${applications.length})`} />
        </Tabs>

        {tab === 0 && (
          <div className="space-y-4">
            {shipments.map((s) => (
              <Paper
                key={s.trackingNumber}
                className="p-5 rounded-2xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                sx={{ backgroundColor: '#131D3B' }}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-white text-base">{s.trackingNumber}</span>
                    <Chip label={s.status} size="small" sx={{ bgcolor: 'rgba(200,90,50,0.2)', color: '#FF8C61', fontWeight: 700 }} />
                    <Chip label={`Customs: ${s.customsStatus || 'Submitted'}`} size="small" sx={{ bgcolor: 'rgba(56,189,248,0.15)', color: '#7DD3FC' }} />
                  </div>
                  <div className="text-xs text-slate-300">
                    {s.origin} → {s.destination}
                  </div>
                  <div className="text-xs text-slate-400">
                    {s.serviceType} • {s.weightKg} kg • {s.sender} → {s.recipient}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="small"
                    variant="contained"
                    sx={{ backgroundColor: '#C85A32', '&:hover': { backgroundColor: '#B54D27' } }}
                    onClick={() => {
                      setCheckpointTarget(s);
                      setCheckpointForm({
                        status: s.status,
                        location: s.liveCoordinates?.locationName || s.origin,
                        title: '',
                        description: '',
                      });
                    }}
                  >
                    + Log Milestone
                  </Button>
                  <Button size="small" variant="outlined" onClick={() => handleUpdateShipmentStatus(s.trackingNumber, 'Picked Up')}>
                    Picked Up
                  </Button>
                  <Button size="small" variant="outlined" onClick={() => handleUpdateShipmentStatus(s.trackingNumber, 'In Transit')}>
                    In Transit
                  </Button>
                  <Button size="small" variant="outlined" onClick={() => handleUpdateShipmentStatus(s.trackingNumber, 'Out for Delivery')}>
                    Out for Delivery
                  </Button>
                  <Button size="small" variant="outlined" color="warning" onClick={() => handleUpdateShipmentStatus(s.trackingNumber, 'Exception')}>
                    Customs Hold
                  </Button>
                  <Button size="small" variant="contained" color="success" onClick={() => handleUpdateShipmentStatus(s.trackingNumber, 'Delivered')}>
                    Delivered
                  </Button>
                </div>
              </Paper>
            ))}
          </div>
        )}

        {tab === 1 && (
          <div className="space-y-4">
            {tickets.length === 0 ? (
              <Paper className="p-8 rounded-2xl border border-slate-800 text-center text-slate-400" sx={{ backgroundColor: '#131D3B' }}>
                No booking or support tickets submitted yet.
              </Paper>
            ) : (
              tickets.map((t) => (
                <Paper key={t.ticketId} className="p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4" sx={{ backgroundColor: '#131D3B' }}>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-bold text-[#C85A32]">{t.ticketId}</span>
                      <Chip label={t.status || 'Open'} size="small" color={t.status === 'Resolved' ? 'success' : 'warning'} />
                    </div>
                    <div className="font-bold text-white text-sm">{t.subject}</div>
                    <div className="text-xs text-slate-300 mt-1">{t.fullName} ({t.email})</div>
                    <div className="text-xs text-slate-400 mt-1">{t.message}</div>
                  </div>
                  {t.status !== 'Resolved' && (
                    <Button size="small" variant="contained" color="success" onClick={() => handleResolveTicket(t.ticketId)}>
                      Mark Resolved
                    </Button>
                  )}
                </Paper>
              ))
            )}
          </div>
        )}

        {tab === 2 && (
          <div className="space-y-4">
            {quotes.length === 0 ? (
              <Paper className="p-8 rounded-2xl border border-slate-800 text-center text-slate-400" sx={{ backgroundColor: '#131D3B' }}>
                No customer quotes calculated yet.
              </Paper>
            ) : (
              quotes.map((q) => (
                <Paper key={q.quoteId} className="p-5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4" sx={{ backgroundColor: '#131D3B' }}>
                  <div>
                    <div className="font-mono font-bold text-white">{q.quoteId} • {q.currency} {q.totalAmount}</div>
                    <div className="text-xs text-slate-300">{q.routeSummary}</div>
                    <div className="text-xs text-slate-400">{q.serviceType} ({q.incoterm}) • Billable {q.billableWeightKg} kg</div>
                  </div>
                  <Chip label={`Expires ${q.expiresAt}`} size="small" sx={{ bgcolor: 'rgba(16,185,129,0.15)', color: '#34D399' }} />
                </Paper>
              ))
            )}
          </div>
        )}

        {tab === 3 && (
          <div className="space-y-4">
            {applications.length === 0 ? (
              <Paper className="p-8 rounded-2xl border border-slate-800 text-center text-slate-400" sx={{ backgroundColor: '#131D3B' }}>
                No job applications received yet.
              </Paper>
            ) : (
              applications.map((a) => (
                <Paper key={a.refId} className="p-5 rounded-2xl border border-slate-800" sx={{ backgroundColor: '#131D3B' }}>
                  <div className="font-mono font-bold text-[#C85A32] text-xs">{a.refId}</div>
                  <div className="font-bold text-white text-sm">{a.fullName} — {a.jobTitle}</div>
                  <div className="text-xs text-slate-300">{a.email} {a.resumeName ? `• CV: ${a.resumeName}` : ''}</div>
                </Paper>
              ))
            )}
          </div>
        )}

        {/* Create Shipment Modal */}
        <Dialog open={createOpen} onClose={() => setCreateOpen(false)} maxWidth="sm" fullWidth slotProps={{ paper: { sx: { backgroundColor: '#131D3B', color: '#F8FAFC', borderRadius: 3 } } }}>
          <DialogTitle className="font-editorial font-bold">Create New Shipment</DialogTitle>
          <form onSubmit={handleCreateShipment}>
            <DialogContent className="flex flex-col gap-4" sx={{ pt: '16px !important' }}>
              <TextField
                fullWidth
                label="Tracking Number (auto-generated if blank)"
                placeholder="e.g. SW-555123-UK"
                value={newShip.trackingNumber}
                onChange={(e) => setNewShip({ ...newShip, trackingNumber: e.target.value })}
              />
              <TextField
                fullWidth
                label="Origin (Any City, Port, or Address)"
                placeholder="e.g. Lagos Cargo Terminal (LOS) or Dubai (DXB)"
                required
                value={newShip.origin}
                onChange={(e) => setNewShip({ ...newShip, origin: e.target.value })}
              />
              <div className="flex flex-wrap gap-1.5 -mt-2">
                {['Chicago HQ (ORD)', 'Lagos (LOS)', 'Dubai (DXB)', 'London (LHR)', 'Singapore (SIN)'].map((preset) => (
                  <Chip
                    key={preset}
                    label={preset}
                    size="small"
                    onClick={() => setNewShip({ ...newShip, origin: preset })}
                    sx={{ bgcolor: 'rgba(255,255,255,0.06)', color: '#CBD5E1', fontSize: '0.7rem', cursor: 'pointer' }}
                  />
                ))}
              </div>
              <TextField
                fullWidth
                label="Destination (Any City, Port, or Address)"
                placeholder="e.g. London Heathrow (LHR) or New York (JFK)"
                required
                value={newShip.destination}
                onChange={(e) => setNewShip({ ...newShip, destination: e.target.value })}
              />
              <TextField select fullWidth label="Service Type" value={newShip.serviceType} onChange={(e) => setNewShip({ ...newShip, serviceType: e.target.value })}>
                <MenuItem value="Priority Air Freight">Priority Air Freight</MenuItem>
                <MenuItem value="Ocean Freight FCL Container">Ocean Freight FCL Container</MenuItem>
                <MenuItem value="Electric Van Last-Mile Express">Electric Van Last-Mile Express</MenuItem>
              </TextField>
              <TextField fullWidth type="number" label="Weight (kg)" required value={newShip.weightKg} onChange={(e) => setNewShip({ ...newShip, weightKg: Number(e.target.value) })} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  fullWidth
                  type="datetime-local"
                  label="Launch Time"
                  required
                  slotProps={{ inputLabel: { shrink: true } }}
                  value={newShip.launchTimeLocal}
                  onChange={(e) => setNewShip({ ...newShip, launchTimeLocal: e.target.value })}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="Delivery Duration (Hours)"
                  required
                  slotProps={{ htmlInput: { min: 0.5, step: 0.5 } }}
                  value={newShip.durationHours}
                  onChange={(e) => setNewShip({ ...newShip, durationHours: Number(e.target.value) })}
                />
              </div>
              <TextField fullWidth label="Sender" required value={newShip.sender} onChange={(e) => setNewShip({ ...newShip, sender: e.target.value })} />
              <TextField fullWidth label="Recipient" required value={newShip.recipient} onChange={(e) => setNewShip({ ...newShip, recipient: e.target.value })} />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button type="submit" variant="contained" sx={{ backgroundColor: '#C85A32' }}>
                Create & Activate Tracking
              </Button>
            </DialogActions>
          </form>
        </Dialog>

        {/* Log Custom Milestone / Checkpoint Modal */}
        <Dialog
          open={Boolean(checkpointTarget)}
          onClose={() => setCheckpointTarget(null)}
          maxWidth="sm"
          fullWidth
          slotProps={{ paper: { sx: { backgroundColor: '#131D3B', color: '#F8FAFC', borderRadius: 3 } } }}
        >
          <DialogTitle className="font-editorial font-bold">
            Log Milestone • {checkpointTarget?.trackingNumber}
          </DialogTitle>
          <form onSubmit={handleSaveCheckpoint}>
            <DialogContent className="flex flex-col gap-4" sx={{ pt: '16px !important' }}>
              <TextField
                select
                fullWidth
                label="Milestone Stage"
                value={checkpointForm.status}
                onChange={(e) => setCheckpointForm({ ...checkpointForm, status: e.target.value as Shipment['status'] })}
              >
                <MenuItem value="Order Placed">Order Placed</MenuItem>
                <MenuItem value="Picked Up">Picked Up</MenuItem>
                <MenuItem value="In Transit">In Transit</MenuItem>
                <MenuItem value="Out for Delivery">Out for Delivery</MenuItem>
                <MenuItem value="Delivered">Delivered</MenuItem>
                <MenuItem value="Exception">Customs Hold (Exception)</MenuItem>
              </TextField>
              <TextField
                fullWidth
                label="Current Location"
                placeholder="e.g. Miami Cargo Hub or London Customs Gate"
                required
                value={checkpointForm.location}
                onChange={(e) => setCheckpointForm({ ...checkpointForm, location: e.target.value })}
              />
              <TextField
                fullWidth
                label="Milestone Title"
                placeholder="e.g. Arrived at Regional Sorting Facility"
                required
                value={checkpointForm.title}
                onChange={(e) => setCheckpointForm({ ...checkpointForm, title: e.target.value })}
              />
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Details / Note"
                placeholder="e.g. Cleared customs inspection and loaded onto EV courier."
                value={checkpointForm.description}
                onChange={(e) => setCheckpointForm({ ...checkpointForm, description: e.target.value })}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setCheckpointTarget(null)}>Cancel</Button>
              <Button type="submit" variant="contained" sx={{ backgroundColor: '#C85A32' }}>
                Save Milestone Update
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Container>
    </div>
  );
};
