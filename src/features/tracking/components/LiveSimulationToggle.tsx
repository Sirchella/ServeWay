import React from 'react';
import { Paper, Button } from '@mui/material';
import SensorsIcon from '@mui/icons-material/Sensors';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { toggleLiveSimulation } from '../store/tracking.slice';

export const LiveSimulationToggle: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { isSimulatingLive: isSimulating, currentShipment } = useAppSelector((state) => state.tracking);
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const isDelivered = currentShipment?.status === 'Delivered';
  const isException = currentShipment?.status === 'Exception';

  return (
    <Paper
      elevation={0}
      className={`p-4 md:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
        isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
      }`}
      sx={{
        backgroundColor: isDark ? 'rgba(19, 29, 59, 0.72)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${
            isSimulating
              ? 'bg-[#C85A32]/20 text-[#FF8C61] border-[#C85A32]/40 animate-pulse'
              : isDark
              ? 'bg-slate-800 text-slate-400 border-slate-700'
              : 'bg-slate-100 text-slate-500 border-slate-200'
          }`}
        >
          <SensorsIcon fontSize="medium" />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold">{t('tracking.simTitle')}</h4>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide ${
                isSimulating
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                  : isDark
                  ? 'bg-slate-800 text-slate-400 border border-slate-700'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              {isSimulating ? t('tracking.simConnected') : t('tracking.simStandby')}
            </span>
          </div>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {isSimulating ? t('tracking.simDescActive') : t('tracking.simDescStandby')}
          </p>
        </div>
      </div>

      {!isDelivered && !isException && (
        <Button
          variant={isSimulating ? 'outlined' : 'contained'}
          size="small"
          onClick={() => dispatch(toggleLiveSimulation())}
          startIcon={isSimulating ? <PauseIcon /> : <PlayArrowIcon />}
          sx={{
            backgroundColor: isSimulating ? 'transparent' : '#C85A32',
            borderColor: isSimulating ? '#C85A32' : 'transparent',
            color: isSimulating && !isDark ? '#C85A32' : '#FFFFFF',
            px: 2.5,
            py: 1,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            alignSelf: { xs: 'stretch', sm: 'center' },
            '&:hover': {
              backgroundColor: isSimulating ? 'rgba(200, 90, 50, 0.15)' : '#B54D27',
            },
          }}
        >
          {isSimulating ? t('tracking.simulating') : t('tracking.liveSimulation')}
        </Button>
      )}
    </Paper>
  );
};
