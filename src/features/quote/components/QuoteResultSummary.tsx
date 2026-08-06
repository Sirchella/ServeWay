import React, { useState } from 'react';
import { Paper, Typography, Button, Divider, Snackbar, Alert } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { QuoteResult } from '@/types';
import { useAppSelector } from '@/store';

interface QuoteResultSummaryProps {
  quote?: QuoteResult | null;
  result?: QuoteResult | null;
}

export const QuoteResultSummary: React.FC<QuoteResultSummaryProps> = ({ quote, result }) => {
  const { t } = useTranslation();
  const activeQuote = quote || result;
  const navigate = useNavigate();
  const [downloaded, setDownloaded] = useState(false);
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  if (!activeQuote) {
    return (
      <Paper
        className={`p-8 rounded-2xl border text-center flex flex-col items-center justify-center min-h-100 ${
          isDark ? 'glass-panel text-slate-400' : 'glass-panel-light text-slate-500'
        }`}
      >
        <LocalShippingIcon className="text-slate-600 text-6xl mb-4" />
        <Typography variant="h5" className="font-editorial font-bold text-white mb-2">
          {t('quote.rateReady')}
        </Typography>
        <p className="text-sm max-w-xs">
          {t('quote.rateReadySub')}
        </p>
      </Paper>
    );
  }

  const handleBookNow = () => {
    navigate(`/contact?quoteId=${encodeURIComponent(activeQuote.quoteId)}&rate=${encodeURIComponent(activeQuote.totalAmount)}`);
  };

  const handleDownloadPdf = () => {
    window.print();
    setDownloaded(true);
  };

  return (
    <Paper
      className={`p-6 md:p-8 rounded-2xl border ${
        isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
      }`}
    >
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800/80">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#C85A32] block">
            {t('quote.rateReference')}
          </span>
          <Typography variant="h4" className="font-editorial text-2xl font-bold font-mono text-white">
            {activeQuote.quoteId}
          </Typography>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold whitespace-nowrap shrink-0">
          {t('quote.rateLocked')}
        </span>
      </div>

      {/* Price Total */}
      <div className="p-6 rounded-xl bg-slate-950/70 border border-slate-800 mb-6 text-center">
        <span className="text-xs text-slate-400 block mb-1">{t('quote.estTotal')}</span>
        <span className="text-4xl sm:text-5xl font-editorial font-bold text-[#C85A32] block">
          ${activeQuote.totalAmount.toFixed(2)}
        </span>
        <span className="text-xs text-slate-400 block mt-1">{t('quote.estTransitLabel')} {activeQuote.estimatedDays}</span>
      </div>

      {/* Breakdown */}
      <div className="space-y-3 text-xs mb-6">
        <Typography variant="subtitle2" className="font-bold text-white mb-2">
          {t('quote.breakdownTitle')}
        </Typography>
        <div className="flex justify-between text-slate-300">
          <span>{t('quote.baseRate')}</span>
          <span className="font-semibold text-white">${activeQuote.breakdown.baseRate.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>{t('quote.fuelSurcharge')}</span>
          <span className="font-semibold text-white">${activeQuote.breakdown.fuelSurcharge.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>{t('quote.customsTaxes')}</span>
          <span className="font-semibold text-white">${activeQuote.breakdown.taxes.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>{t('quote.insuranceOffset')}</span>
          <span className="font-semibold text-white">${activeQuote.breakdown.insuranceCost.toFixed(2)}</span>
        </div>
        <Divider className="my-2 bg-slate-800" />
        <div className="flex justify-between text-emerald-400 font-semibold">
          <span>{t('quote.carbonOffset')}</span>
          <span>{activeQuote.carbonFootprintKg} kg CO₂e</span>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="space-y-3">
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={handleBookNow}
          endIcon={<ArrowForwardIcon />}
          sx={{
            backgroundColor: '#C85A32',
            py: 1.4,
            fontWeight: 700,
            fontSize: '0.95rem',
            '&:hover': { backgroundColor: '#B54D27' },
          }}
        >
          {t('quote.bookNow')}
        </Button>
        <Button
          fullWidth
          variant="outlined"
          size="medium"
          onClick={handleDownloadPdf}
          startIcon={<DownloadIcon />}
          sx={{
            borderColor: 'rgba(255, 255, 255, 0.15)',
            color: '#F8FAFC',
            py: 1.1,
            fontWeight: 600,
            '&:hover': { borderColor: '#C85A32', color: '#C85A32' },
          }}
        >
          {t('quote.downloadPdf')}
        </Button>
      </div>

      <Snackbar open={downloaded} autoHideDuration={3000} onClose={() => setDownloaded(false)}>
        <Alert severity="success" sx={{ width: '100%' }}>
          {t('quote.pdfGenerated')}
        </Alert>
      </Snackbar>
    </Paper>
  );
};
