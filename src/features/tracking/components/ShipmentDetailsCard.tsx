import React, { useState } from 'react';
import { Paper, Typography, Button, Snackbar, Alert } from '@mui/material';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ScaleIcon from '@mui/icons-material/Scale';
import AspectRatioIcon from '@mui/icons-material/AspectRatio';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import { useTranslation } from 'react-i18next';
import type { Shipment } from '@/types';
import { useAppSelector } from '@/store';

interface ShipmentDetailsCardProps {
  shipment: Shipment;
}

export const ShipmentDetailsCard: React.FC<ShipmentDetailsCardProps> = ({ shipment }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25 shadow-xs';
      case 'Out for Delivery':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/25 shadow-xs';
      case 'In Transit':
        return 'bg-sky-500/10 text-sky-300 border-sky-500/25 shadow-xs';
      default:
        return 'bg-slate-800/80 text-slate-300 border-slate-700/60';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
    }
  };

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900 text-[#C85A32] border-slate-800' : 'bg-slate-100 text-[#C85A32] border-slate-200'}`}>
            <QrCode2Icon fontSize="large" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Typography variant="h4" className="font-editorial text-2xl font-bold">
                {shipment.trackingNumber}
              </Typography>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full border whitespace-nowrap shrink-0 ${getStatusColor(
                  shipment.status
                )}`}
              >
                {shipment.status}
              </span>
            </div>
            <Typography variant="body2" className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Service: <span className="font-semibold">{shipment.serviceType}</span>
            </Typography>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outlined"
            size="small"
            onClick={handlePrint}
            startIcon={<PrintIcon />}
            sx={{
              borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.2)',
              color: isDark ? '#F8FAFC' : '#0B132B',
              '&:hover': { borderColor: '#C85A32', color: '#C85A32' },
            }}
          >
            {t('tracking.print')}
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={handleShare}
            startIcon={<ShareIcon />}
            sx={{
              borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.2)',
              color: isDark ? '#F8FAFC' : '#0B132B',
              '&:hover': { borderColor: '#C85A32', color: '#C85A32' },
            }}
          >
            {t('tracking.share')}
          </Button>
        </div>
      </div>

      {/* Origin & Destination Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-6 text-xs">
        <div>
          <span className="text-slate-400 block mb-1">{t('tracking.origin')}</span>
          <span className="font-bold text-white text-sm flex items-center gap-1">
            <LocationOnIcon fontSize="small" className="text-sky-400" />
            {shipment.origin}
          </span>
          <span className="text-slate-400 block mt-1">{t('tracking.sender')}: {shipment.sender}</span>
        </div>
        <div>
          <span className="text-slate-400 block mb-1">{t('tracking.destination')}</span>
          <span className="font-bold text-white text-sm flex items-center gap-1">
            <LocationOnIcon fontSize="small" className="text-[#C85A32]" />
            {shipment.destination}
          </span>
          <span className="text-slate-400 block mt-1">{t('tracking.recipient')}: {shipment.recipient}</span>
        </div>
      </div>

      {/* Package Specs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
          <span className="text-slate-400 flex items-center gap-1 mb-1">
            <ScaleIcon fontSize="inherit" /> {t('tracking.weight')}
          </span>
          <span className="font-bold text-white text-sm">{shipment.weightKg} kg</span>
        </div>

        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
          <span className="text-slate-400 flex items-center gap-1 mb-1">
            <AspectRatioIcon fontSize="inherit" /> {t('tracking.dimensions')}
          </span>
          <span className="font-bold text-white text-sm">{shipment.dimensions}</span>
        </div>

        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
          <span className="text-slate-400 flex items-center gap-1 mb-1">
            <LocalOfferIcon fontSize="inherit" /> {t('tracking.carrier')}
          </span>
          <span className="font-bold text-white text-sm">{shipment.carrier}</span>
        </div>

        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
          <span className="text-slate-400 block mb-1">{t('tracking.estArrival')}</span>
          <span className="font-bold text-[#C85A32] text-sm">{shipment.estimatedDelivery}</span>
        </div>
      </div>

      <Snackbar open={copied} autoHideDuration={3000} onClose={() => setCopied(false)}>
        <Alert severity="success" sx={{ width: '100%' }}>
          {t('tracking.copied')}
        </Alert>
      </Snackbar>
    </Paper>
  );
};
