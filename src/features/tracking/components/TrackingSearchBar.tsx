import React, { useState } from 'react';
import { Paper, InputBase, Button, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';

interface TrackingSearchBarProps {
  onSearch: (trackingNumber: string) => void;
}

export const TrackingSearchBar: React.FC<TrackingSearchBarProps> = ({ onSearch }) => {
  const { t } = useTranslation();
  const activeTrackingNumber = useAppSelector((state) => state.tracking.activeTrackingNumber);
  const searchHistory = useAppSelector((state) => state.tracking.searchHistory);
  const [inputVal, setInputVal] = useState(activeTrackingNumber || '');

  const SAMPLE_NUMBERS = ['SW-849204-US', 'SW-104928-EU', 'SW-773019-ASIA', 'SW-900112-DEL'];
  const quickChips = Array.from(new Set([...searchHistory, ...SAMPLE_NUMBERS])).slice(0, 6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal.trim());
    }
  };

  const handleChipClick = (num: string) => {
    setInputVal(num);
    onSearch(num);
  };

  return (
    <div className="w-full space-y-3">
      <Paper
        component="form"
        onSubmit={handleSubmit}
        className="p-2 rounded-2xl shadow-2xl transition-all border border-slate-700/60 flex flex-col sm:flex-row items-center gap-2 glass-panel"
        sx={{
          backgroundColor: 'rgba(19, 29, 59, 0.9)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div className="flex items-center flex-1 px-4 w-full">
          <SearchIcon className="text-[#C85A32] mr-3" />
          <InputBase
            fullWidth
            placeholder={t('tracking.inputPlaceholder')}
            inputProps={{ 'aria-label': t('tracking.inputPlaceholder') }}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            sx={{ color: '#F8FAFC', fontSize: '1rem' }}
          />
        </div>
        <Button
          type="submit"
          variant="contained"
          size="large"
          disableElevation
          className="w-full sm:w-auto whitespace-nowrap"
          sx={{
            backgroundColor: '#C85A32',
            py: 1.5,
            px: 4,
            fontWeight: 700,
            borderRadius: '10px',
            '&:hover': { backgroundColor: '#B54D27' },
          }}
        >
          {t('tracking.searchButton')}
        </Button>
      </Paper>

      {/* Quick Lookup Sample Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-slate-400 font-medium">{t('hero.sampleTracks')}</span>
        {quickChips.map((num) => (
          <Chip
            key={num}
            label={num}
            onClick={() => handleChipClick(num)}
            size="small"
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              color: '#E2E8F0',
              fontSize: '0.75rem',
              cursor: 'pointer',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              '&:hover': {
                backgroundColor: 'rgba(200, 90, 50, 0.25)',
                color: '#FFF',
                borderColor: '#C85A32',
              },
            }}
          />
        ))}
      </div>
    </div>
  );
};
