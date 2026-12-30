import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Paper, Typography, Button, Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem } from '@mui/material';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ScaleIcon from '@mui/icons-material/Scale';
import AspectRatioIcon from '@mui/icons-material/AspectRatio';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import EditLocationAltIcon from '@mui/icons-material/EditLocationAlt';
import { useTranslation } from 'react-i18next';
import type { Shipment } from '@/types';
import { useAppSelector } from '@/store';
import { isSupabaseConfigured, sbInsert } from '@/lib/supabaseRest';

interface ShipmentDetailsCardProps {
  shipment: Shipment;
}

export const ShipmentDetailsCard: React.FC<ShipmentDetailsCardProps> = ({ shipment }) => {
  const { t } = useTranslation();
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [alertsEnabled, setAlertsEnabled] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertPhone, setAlertPhone] = useState('');
  const [instOpen, setInstOpen] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState('Leave at Receiving Dock / Front Gate');
  const [gateNote, setGateNote] = useState('');
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const subs = JSON.parse(localStorage.getItem('serveway_alert_subs') || '{}');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAlertsEnabled(Boolean(subs[shipment.trackingNumber]));
    } catch {
      setAlertsEnabled(false);
    }
  }, [shipment.trackingNumber]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25 shadow-xs';
      case 'Out for Delivery':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/25 shadow-xs';
      case 'Exception':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/35 shadow-xs';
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
      setToastMsg(t('tracking.copied'));
    }
  };

  const handleToggleAlerts = () => {
    if (alertsEnabled) {
      try {
        const subs = JSON.parse(localStorage.getItem('serveway_alert_subs') || '{}');
        delete subs[shipment.trackingNumber];
        localStorage.setItem('serveway_alert_subs', JSON.stringify(subs));
      } catch {
        // ignore
      }
      setAlertsEnabled(false);
      setToastMsg('Status & proximity alerts paused.');
      return;
    }
    setAlertOpen(true);
  };

  const handleSaveAlerts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // ignore permission errors
      }
    }
    const payload = {
      trackingNumber: shipment.trackingNumber,
      email: alertEmail.trim(),
      phone: alertPhone.trim(),
    };
    try {
      const subs = JSON.parse(localStorage.getItem('serveway_alert_subs') || '{}');
      subs[shipment.trackingNumber] = payload;
      localStorage.setItem('serveway_alert_subs', JSON.stringify(subs));
    } catch {
      // ignore
    }
    if (isSupabaseConfigured()) {
      sbInsert('alerts', {
        tracking_number: shipment.trackingNumber,
        email: payload.email,
        phone: payload.phone,
      }).catch(() => {});
    } else {
      axios.post('/api/alerts', payload, { timeout: 2000 }).catch(() => {
        // ignore offline
      });
    }
    setAlertsEnabled(true);
    setAlertOpen(false);
    setToastMsg('Proximity & arrival alerts enabled! You will be notified when your package is close by.');
  };

  const handleSaveInstructions = (e: React.FormEvent) => {
    e.preventDefault();
    setInstOpen(false);
    setToastMsg(`Delivery instructions updated: ${deliveryOption}`);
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
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Typography variant="h4" className="font-editorial text-xl sm:text-2xl font-bold break-all">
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

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={alertsEnabled ? 'contained' : 'outlined'}
            size="small"
            onClick={handleToggleAlerts}
            startIcon={<NotificationsActiveIcon />}
            sx={{
              backgroundColor: alertsEnabled ? '#C85A32' : 'transparent',
              borderColor: alertsEnabled ? '#C85A32' : isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.2)',
              color: alertsEnabled ? '#FFF' : isDark ? '#F8FAFC' : '#0B132B',
              '&:hover': { borderColor: '#C85A32' },
            }}
          >
            {alertsEnabled ? 'Alerts On' : 'Get Alerts'}
          </Button>
          {shipment.status !== 'Delivered' && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => setInstOpen(true)}
              startIcon={<EditLocationAltIcon />}
              sx={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.2)',
                color: isDark ? '#F8FAFC' : '#0B132B',
                '&:hover': { borderColor: '#C85A32', color: '#C85A32' },
              }}
            >
              Instructions
            </Button>
          )}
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
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border mb-6 text-xs ${
          isDark ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div>
          <span className={`block mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t('tracking.origin')}</span>
          <span className={`font-bold text-sm flex items-center gap-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <LocationOnIcon fontSize="small" className="text-sky-400" />
            {shipment.origin}
          </span>
          <span className={`block mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{t('tracking.sender')}: {shipment.sender}</span>
        </div>
        <div>
          <span className={`block mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t('tracking.destination')}</span>
          <span className={`font-bold text-sm flex items-center gap-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <LocationOnIcon fontSize="small" className="text-[#C85A32]" />
            {shipment.destination}
          </span>
          <span className={`block mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{t('tracking.recipient')}: {shipment.recipient}</span>
        </div>
      </div>

      {/* Package Specs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <span className={`flex items-center gap-1 mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <ScaleIcon fontSize="inherit" /> {t('tracking.weight')}
          </span>
          <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{shipment.weightKg} kg</span>
        </div>

        <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <span className={`flex items-center gap-1 mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <AspectRatioIcon fontSize="inherit" /> {t('tracking.dimensions')}
          </span>
          <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{shipment.dimensions}</span>
        </div>

        <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <span className={`flex items-center gap-1 mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <LocalOfferIcon fontSize="inherit" /> {t('tracking.carrier')}
          </span>
          <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{shipment.carrier}</span>
        </div>

        <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <span className={`block mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t('tracking.estArrival')}</span>
          <span className="font-bold text-[#C85A32] text-sm">{shipment.estimatedDelivery}</span>
        </div>
      </div>

      <Dialog
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: isDark ? '#131D3B' : '#FFFFFF',
              color: isDark ? '#F8FAFC' : '#0B132B',
              borderRadius: 3,
              p: 1,
            },
          },
        }}
      >
        <DialogTitle className="font-editorial font-bold">Get Close-By & Arrival Alerts</DialogTitle>
        <form onSubmit={handleSaveAlerts}>
          <DialogContent className="flex flex-col gap-4" sx={{ pt: '16px !important' }}>
            <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Receive a notification when <strong>{shipment.trackingNumber}</strong> is Out for Delivery / close by.
            </p>
            <TextField
              fullWidth
              type="email"
              label="Email Address"
              required={!alertPhone.trim()}
              value={alertEmail}
              onChange={(e) => setAlertEmail(e.target.value)}
            />
            <TextField
              fullWidth
              label="Phone / SMS Number (Optional)"
              placeholder="+1 (555) 000-0000"
              value={alertPhone}
              onChange={(e) => setAlertPhone(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAlertOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ backgroundColor: '#C85A32' }}>
              Enable Alerts
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog
        open={instOpen}
        onClose={() => setInstOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: isDark ? '#131D3B' : '#FFFFFF',
              color: isDark ? '#F8FAFC' : '#0B132B',
              borderRadius: 3,
              p: 1,
            },
          },
        }}
      >
        <DialogTitle className="font-editorial font-bold">Delivery Instructions</DialogTitle>
        <form onSubmit={handleSaveInstructions}>
          <DialogContent className="flex flex-col gap-4" sx={{ pt: '16px !important' }}>
            <TextField
              select
              fullWidth
              label="Preference"
              value={deliveryOption}
              onChange={(e) => setDeliveryOption(e.target.value)}
            >
              <MenuItem value="Leave at Receiving Dock / Front Gate">Leave at Receiving Dock / Front Gate</MenuItem>
              <MenuItem value="Hold at Nearest ServeWay Hub">Hold at Nearest ServeWay Hub</MenuItem>
              <MenuItem value="Require Direct Recipient Signature">Require Direct Recipient Signature</MenuItem>
            </TextField>
            <TextField
              fullWidth
              label="Gate Code / Driver Note (Optional)"
              value={gateNote}
              onChange={(e) => setGateNote(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setInstOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ backgroundColor: '#C85A32' }}>
              Save
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar open={Boolean(toastMsg)} autoHideDuration={3000} onClose={() => setToastMsg(null)}>
        <Alert severity="success" sx={{ width: '100%' }}>
          {toastMsg}
        </Alert>
      </Snackbar>
    </Paper>
  );
};
