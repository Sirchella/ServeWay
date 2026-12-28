import React from 'react';
import { Paper, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import type { TimelineEvent } from '@/types';
import { useAppSelector } from '@/store';

interface TrackingTimelineProps {
  timeline: TimelineEvent[];
}

export const TrackingTimeline: React.FC<TrackingTimelineProps> = ({ timeline }) => {
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const steps: { status: TimelineEvent['status']; title: string; desc: string; icon: React.ReactNode }[] = [
    { status: 'Order Placed', title: 'Order Placed', desc: 'Freight manifest generated and sealed', icon: <CheckCircleOutlinedIcon /> },
    { status: 'Picked Up', title: 'Picked Up', desc: 'Carrier dispatched to origin warehouse', icon: <LocalShippingIcon /> },
    { status: 'In Transit', title: 'In Transit', desc: 'Air cargo / Maritime vessel en route', icon: <FlightTakeoffIcon /> },
    { status: 'Out for Delivery', title: 'Out for Delivery', desc: 'EV fleet assigned for final urban mile', icon: <LocationOnIcon /> },
    { status: 'Delivered', title: 'Delivered', desc: 'Package signed & delivered to recipient', icon: <CheckCircleIcon /> },
  ];

  // Derive current step from the latest completed/current milestone's status rather than array length
  const activeEvent = [...timeline].reverse().find((evt) => evt.current || evt.completed);
  const matchedIdx = activeEvent ? steps.findIndex((s) => s.status === activeEvent.status) : 0;
  const currentStep = matchedIdx >= 0 ? matchedIdx : 0;

  return (
    <Paper
      elevation={0}
      className={`p-6 md:p-8 rounded-2xl border transition-colors ${
        isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
      }`}
      sx={{
        backgroundColor: isDark ? 'rgba(19, 29, 59, 0.72)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <Typography variant="h3" className="font-editorial text-2xl font-bold mb-6">
        Shipment Progress & Milestones
      </Typography>

      {/* Stepper Timeline */}
      <div className="relative ps-10 space-y-8">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 w-0.5 bg-slate-700/60"
          style={{ insetInlineStart: '0.875rem' }}
        />
        {steps.map((step, idx) => {
          const isPassed = idx <= currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div key={idx} className="relative flex items-start gap-4 group">
              {/* Dot */}
              <div
                style={{ insetInlineStart: '-2.5rem' }}
                className={`absolute top-1 w-7 h-7 rounded-full flex items-center justify-center border text-xs transition-all ${
                  isPassed
                    ? 'bg-[#C85A32] text-white border-[#C85A32] shadow-[0_0_12px_rgba(200,90,50,0.5)]'
                    : isDark
                    ? 'bg-slate-900 text-slate-500 border-slate-700'
                    : 'bg-slate-100 text-slate-400 border-slate-300'
                }`}
              >
                {isPassed ? step.icon : <RadioButtonUncheckedIcon fontSize="inherit" />}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4
                    className={`font-bold text-base ${
                      isCurrent
                        ? 'text-[#C85A32]'
                        : isPassed
                        ? isDark ? 'text-white' : 'text-slate-900'
                        : isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {step.title}
                  </h4>
                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-full bg-[#C85A32]/20 text-[#FF8C61] border border-[#C85A32]/40 text-[10px] font-bold animate-pulse">
                      Current Milestone
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Milestone History Cards (Newest First) */}
      <div className="mt-10 pt-8 border-t border-slate-800/80">
        <Typography variant="h4" className="font-editorial text-lg font-bold mb-4">
          Detailed Milestone Event Log (Newest First)
        </Typography>

        <div className="space-y-3">
          {[...timeline].reverse().map((evt: TimelineEvent, i: number) => (
            <div
              key={i}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs backdrop-blur-md ${
                isDark ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50/80 border-slate-200'
              }`}
            >
              <div>
                <span className={`font-bold block mb-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>{evt.title}</span>
                <span className={`block ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{evt.location}</span>
                {evt.description && <span className="text-[#C85A32] italic block mt-0.5">{evt.description}</span>}
              </div>
              <span className="font-mono text-[11px] text-slate-400 shrink-0">{evt.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </Paper>
  );
};
