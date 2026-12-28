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
  result?: QuoteResult | null;
}

const CURRENCY_SYMBOL: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export const QuoteResultSummary: React.FC<QuoteResultSummaryProps> = ({ result }) => {
  const { t } = useTranslation();
  const activeQuote = result;
  const navigate = useNavigate();
  const [downloaded, setDownloaded] = useState(false);
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  if (!activeQuote) {
    return (
      <Paper
        className={`p-8 rounded-2xl border text-center flex flex-col items-center justify-center min-h-100 ${
          isDark ? 'glass-panel text-slate-400' : 'glass-panel-light text-slate-600'
        }`}
      >
        <LocalShippingIcon className="text-slate-500 text-6xl mb-4" />
        <Typography variant="h5" className={`font-editorial font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {t('quote.rateReady')}
        </Typography>
        <p className="text-sm max-w-xs">
          {t('quote.rateReadySub')}
        </p>
      </Paper>
    );
  }

  const sym = CURRENCY_SYMBOL[activeQuote.currency] || '$';

  const handleBookNow = () => {
    navigate(
      `/contact?quoteId=${encodeURIComponent(activeQuote.quoteId)}&rate=${encodeURIComponent(
        `${activeQuote.currency} ${activeQuote.totalAmount}`
      )}&route=${encodeURIComponent(activeQuote.routeSummary)}`
    );
  };

  const handleDownloadQuote = () => {
    const summaryText = [
      'SERVEWAY LOGISTICS — FREIGHT RATE QUOTATION',
      `Quote Reference: ${activeQuote.quoteId}`,
      `Valid Until: ${activeQuote.expiresAt}`,
      `Route: ${activeQuote.routeSummary}`,
      `Service: ${activeQuote.serviceType} (${activeQuote.incoterm})`,
      `Estimated Transit: ${activeQuote.estimatedDays}`,
      `Billable Weight: ${activeQuote.billableWeightKg} kg (Volumetric: ${activeQuote.volumetricWeightKg} kg)`,
      '---',
      `Base Freight: ${sym}${activeQuote.breakdown.baseRate.toFixed(2)}`,
      `Fuel Surcharge: ${sym}${activeQuote.breakdown.fuelSurcharge.toFixed(2)}`,
      `Cargo Insurance: ${sym}${activeQuote.breakdown.insuranceCost.toFixed(2)}`,
      `Hazmat Surcharge: ${sym}${activeQuote.breakdown.hazmatFee.toFixed(2)}`,
      `Cold-Chain Control: ${sym}${activeQuote.breakdown.tempControlFee.toFixed(2)}`,
      `Customs & Duties: ${sym}${activeQuote.breakdown.taxes.toFixed(2)}`,
      `TOTAL: ${activeQuote.currency} ${sym}${activeQuote.totalAmount.toFixed(2)}`,
      `Carbon Footprint: ${activeQuote.carbonFootprintKg} kg CO2e`,
    ].join('\n');

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeQuote.quoteId}-quote.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <Paper
      className={`p-6 md:p-8 rounded-2xl border ${
        isDark ? 'glass-panel text-white' : 'glass-panel-light text-slate-900'
      }`}
    >
      <div className={`flex items-center justify-between pb-4 mb-6 border-b ${isDark ? 'border-slate-800/80' : 'border-slate-200'}`}>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#C85A32] block">
            {t('quote.rateReference')}
          </span>
          <Typography variant="h4" className={`font-editorial text-2xl font-bold font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {activeQuote.quoteId}
          </Typography>
          <span className={`text-[11px] block mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {activeQuote.incoterm} • Valid until {activeQuote.expiresAt}
          </span>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold whitespace-nowrap shrink-0">
          {t('quote.rateLocked')}
        </span>
      </div>

      {/* Price Total */}
      <div className={`p-6 rounded-xl border mb-6 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <span className={`text-xs block mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t('quote.estTotal')} ({activeQuote.currency})</span>
        <span className="text-4xl sm:text-5xl font-editorial font-bold text-[#C85A32] block">
          {sym}{activeQuote.totalAmount.toFixed(2)}
        </span>
        <span className={`text-xs block mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {t('quote.estTransitLabel')} {activeQuote.estimatedDays}
        </span>
        <span className={`text-[11px] block mt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
          Billable: {activeQuote.billableWeightKg} kg (Volumetric: {activeQuote.volumetricWeightKg} kg)
        </span>
      </div>

      {/* Breakdown */}
      <div className="space-y-3 text-xs mb-6">
        <Typography variant="subtitle2" className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {t('quote.breakdownTitle')}
        </Typography>
        <div className={`flex justify-between ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          <span>{t('quote.baseRate')}</span>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sym}{activeQuote.breakdown.baseRate.toFixed(2)}</span>
        </div>
        <div className={`flex justify-between ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          <span>{t('quote.fuelSurcharge')}</span>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sym}{activeQuote.breakdown.fuelSurcharge.toFixed(2)}</span>
        </div>
        <div className={`flex justify-between ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          <span>{t('quote.customsTaxes')}</span>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sym}{activeQuote.breakdown.taxes.toFixed(2)}</span>
        </div>
        <div className={`flex justify-between ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          <span>{t('quote.insuranceOffset')}</span>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sym}{activeQuote.breakdown.insuranceCost.toFixed(2)}</span>
        </div>
        {activeQuote.breakdown.hazmatFee > 0 && (
          <div className={`flex justify-between ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <span>Hazmat Compliance Surcharge</span>
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sym}{activeQuote.breakdown.hazmatFee.toFixed(2)}</span>
          </div>
        )}
        {activeQuote.breakdown.tempControlFee > 0 && (
          <div className={`flex justify-between ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <span>Cold-Chain Temperature Control</span>
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sym}{activeQuote.breakdown.tempControlFee.toFixed(2)}</span>
          </div>
        )}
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
          onClick={handleDownloadQuote}
          startIcon={<DownloadIcon />}
          sx={{
            borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.2)',
            color: isDark ? '#F8FAFC' : '#0B132B',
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
