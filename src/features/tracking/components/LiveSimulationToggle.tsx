import React from 'react';
import { Paper, Button } from '@mui/material';
import SensorsIcon from '@mui/icons-material/Sensors';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  toggleLiveSimulation,
  setSimulationSpeed,
  advanceShipmentStage,
  triggerExceptionHold,
  resolveExceptionHold,
  searchShipment,
} from '../store/tracking.slice';
import type { SimulationSpeed } from '@/types';

export const LiveSimulationToggle: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { isSimulatingLive: isSimulating, simulationSpeed, currentShipment, activeTrackingNumber } = useAppSelector(
    (state) => state.tracking
  );
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const isDelivered = currentShipment?.status === 'Delivered';
  const isException = currentShipment?.status === 'Exception';

  return (
    <Paper
      elevation={0}
      className={`p-4 md:p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
        isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
      }`}
      sx={{
        backgroundColor: isDark ? 'rgba(19, 29, 59, 0.72)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className={`p-2.5 rounded-xl border flex items-center justify-center ${
            isSimulating
              ? 'bg-[#C85A32]/20 text-[#FF8C61] border-[#C85A32]/40 animate-pulse'
              : 'bg-slate-800 text-slate-400 border-slate-700'
          }`}
        >
          <SensorsIcon fontSize="medium" />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold">
              {t('tracking.simTitle')}
            </h4>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide ${isSimulating ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
              {isSimulating ? t('tracking.simConnected') : t('tracking.simStandby')}
            </span>
          </div>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {isSimulating
              ? t('tracking.simDescActive')
              : t('tracking.simDescStandby')}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-slate-700/60 overflow-hidden text-xs">
          {([1, 300, 600] as SimulationSpeed[]).map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => dispatch(setSimulationSpeed(spd))}
              className={`px-2.5 py-1.5 font-mono font-bold transition-colors cursor-pointer ${
                simulationSpeed === spd
                  ? 'bg-[#C85A32] text-white'
                  : isDark
                  ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title={spd === 1 ? 'Real-time 1x' : `${spd}x time-compressed simulation`}
            >
              {spd}x
            </button>
          ))}
        </div>

        <Button
          variant={isSimulating ? 'outlined' : 'contained'}
          size="small"
          disabled={isDelivered || isException}
          onClick={() => dispatch(toggleLiveSimulation())}
          startIcon={isSimulating ? <PauseIcon /> : <PlayArrowIcon />}
          sx={{
            backgroundColor: isSimulating ? 'transparent' : '#C85A32',
            borderColor: isSimulating ? '#C85A32' : 'transparent',
            color: isSimulating && !isDark ? '#C85A32' : '#FFFFFF',
            px: 2,
            py: 0.9,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            '&:hover': {
              backgroundColor: isSimulating ? 'rgba(200, 90, 50, 0.15)' : '#B54D27',
            },
          }}
        >
          {isSimulating ? t('tracking.simulating') : t('tracking.liveSimulation')}
        </Button>

        <Button
          variant="outlined"
          size="small"
          disabled={isDelivered || isException}
          onClick={() => dispatch(advanceShipmentStage())}
          startIcon={<SkipNextIcon />}
          sx={{
            borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(11,19,43,0.2)',
            color: isDark ? '#F8FAFC' : '#0B132B',
            fontWeight: 600,
          }}
        >
          Advance Stage
        </Button>

        <Button
          variant="outlined"
          size="small"
          disabled={isDelivered}
          onClick={() => dispatch(isException ? resolveExceptionHold() : triggerExceptionHold())}
          startIcon={<ReportProblemIcon />}
          sx={{
            borderColor: isException ? '#10B981' : 'rgba(245, 158, 11, 0.45)',
            color: isException ? '#10B981' : '#F59E0B',
            fontWeight: 600,
          }}
        >
          {isException ? 'Clear Customs Hold' : 'Simulate Hold'}
        </Button>

        <Button
          variant="text"
          size="small"
          onClick={() => dispatch(searchShipment(activeTrackingNumber || 'SW-849204-US'))}
          startIcon={<RestartAltIcon />}
          sx={{ color: isDark ? '#94A3B8' : '#475569', fontWeight: 600 }}
        >
          Reset
        </Button>
      </div>
    </Paper>
  );
};
