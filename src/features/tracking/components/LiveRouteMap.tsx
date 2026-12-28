import React from 'react';
import { Paper, Chip } from '@mui/material';
import FlightIcon from '@mui/icons-material/Flight';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import type { Shipment } from '@/types';
import { useAppSelector } from '@/store';

interface LiveRouteMapProps {
  shipment: Shipment;
}

export const LiveRouteMap: React.FC<LiveRouteMapProps> = ({ shipment }) => {
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const progress = Math.max(0, Math.min(100, shipment.routeProgress ?? 50));
  const totalMins = shipment.totalDurationMinutes ?? 300;
  const remainingMins = Math.max(0, Math.round(totalMins * (1 - progress / 100)));
  const remHours = Math.floor(remainingMins / 60);
  const remM = remainingMins % 60;
  const etaCountdown =
    remainingMins === 0
      ? 'Arrived'
      : remHours > 0
      ? `${remHours}h ${remM}m left`
      : `${remM}m left`;
  const stopsLeft =
    shipment.totalStops && progress < 100
      ? Math.max(1, Math.round(shipment.totalStops * (1 - progress / 100)))
      : 0;
  const t = progress / 100;

  // Quadratic Bezier curve from (80, 145) -> control (300, 30) -> (520, 145)
  const x0 = 80;
  const y0 = 145;
  const cx = 300;
  const cy = 30;
  const x1 = 520;
  const y1 = 145;

  const markerX = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
  const markerY = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;

  const originCode = shipment.originCoordinates?.code || 'ORG';
  const destCode = shipment.destinationCoordinates?.code || 'DST';
  const isOcean = shipment.serviceType.toLowerCase().includes('ocean');
  const isEv = shipment.serviceType.toLowerCase().includes('ev') || shipment.serviceType.toLowerCase().includes('last-mile');

  const customsColor =
    shipment.customsStatus === 'Cleared'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : shipment.customsStatus === 'Inspection Hold'
      ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
      : 'bg-sky-500/15 text-sky-300 border-sky-500/30';

  const VehicleIcon = isOcean ? DirectionsBoatIcon : isEv ? LocalShippingIcon : FlightIcon;

  return (
    <Paper
      elevation={0}
      className={`p-5 md:p-6 rounded-2xl border overflow-hidden transition-colors ${
        isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
      }`}
      sx={{
        backgroundColor: isDark ? 'rgba(19, 29, 59, 0.72)' : 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Top Telemetry & Customs Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <GpsFixedIcon className="text-[#C85A32]" fontSize="small" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Live Route Telemetry • {progress}% Complete
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {shipment.launchedAt && (
            <Chip
              label={`Launched: ${new Date(shipment.launchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
              size="small"
              sx={{
                bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(11,19,43,0.06)',
                color: isDark ? '#CBD5E1' : '#334155',
                fontFamily: 'monospace',
                fontSize: '0.72rem',
              }}
            />
          )}
          <Chip
            label={`ETA: ${etaCountdown}${stopsLeft > 0 ? ` • ${stopsLeft} stops away` : ''}`}
            size="small"
            sx={{
              bgcolor: 'rgba(200, 90, 50, 0.15)',
              color: '#FF8C61',
              fontWeight: 700,
              fontFamily: 'monospace',
              fontSize: '0.72rem',
            }}
          />
          {shipment.speedLabel && (
            <Chip
              label={shipment.speedLabel}
              size="small"
              sx={{
                bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(11,19,43,0.06)',
                color: isDark ? '#E2E8F0' : '#0B132B',
                fontFamily: 'monospace',
                fontSize: '0.72rem',
              }}
            />
          )}
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${customsColor}`}>
            {shipment.customsStatus === 'Inspection Hold' ? (
              <WarningAmberIcon sx={{ fontSize: 13 }} />
            ) : (
              <VerifiedUserIcon sx={{ fontSize: 13 }} />
            )}
            Customs: {shipment.customsStatus || 'Submitted'}
          </span>
        </div>
      </div>

      {/* Interactive SVG Corridor Map */}
      <div
        className={`relative rounded-xl border p-3 ${
          isDark ? 'bg-[#070C1B] border-slate-800' : 'bg-slate-900 border-slate-700'
        }`}
      >
        <svg viewBox="0 0 600 190" className="w-full h-44 sm:h-52" role="img" aria-label="Live shipment route map">
          <defs>
            <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#C85A32" />
            </linearGradient>
          </defs>

          {/* Subtle Radar Grid */}
          {[40, 80, 120, 160].map((y) => (
            <line key={y} x1="20" y1={y} x2="580" y2={y} stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
          ))}
          {[100, 200, 300, 400, 500].map((x) => (
            <line key={x} x1={x} y1="15" x2={x} y2="175" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
          ))}

          {/* Planned Dashed Arc */}
          <path
            d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`}
            fill="none"
            stroke="rgba(148,163,184,0.35)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />

          {/* Active Progress Arc */}
          <path
            d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`}
            fill="none"
            stroke="url(#routeGlow)"
            strokeWidth="3.5"
            pathLength={100}
            strokeDasharray={`${progress} 100`}
          />

          {/* Origin Node */}
          <circle cx={x0} cy={y0} r="7" fill="#38BDF8" />
          <text x={x0} y={y0 + 22} textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="bold">
            {originCode}
          </text>

          {/* Destination Node */}
          <circle cx={x1} cy={y1} r="7" fill={progress >= 100 ? '#10B981' : '#C85A32'} />
          <text x={x1} y={y1 + 22} textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="bold">
            {destCode}
          </text>

          {/* Live Moving Vehicle Marker */}
          <g transform={`translate(${markerX}, ${markerY})`}>
            <circle r="16" fill={shipment.status === 'Exception' ? 'rgba(239,68,68,0.25)' : 'rgba(200,90,50,0.25)'} />
            <circle r="8" fill={shipment.status === 'Exception' ? '#EF4444' : '#C85A32'} stroke="#FFF" strokeWidth="2" />
          </g>
        </svg>

        {/* Bottom Live Coordinates Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-300 font-mono">
          <span className="flex items-center gap-1.5">
            <VehicleIcon sx={{ fontSize: 15, color: '#C85A32' }} />
            {shipment.liveCoordinates?.locationName || 'Active Transit Corridor'}
          </span>
          {shipment.liveCoordinates && (
            <span className="text-sky-300">
              GPS: {shipment.liveCoordinates.lat.toFixed(3)}°, {shipment.liveCoordinates.lng.toFixed(3)}°
            </span>
          )}
        </div>
      </div>
    </Paper>
  );
};
