import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, Box, TextField, Button, Alert } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const themeMode = useAppSelector((state) => state.ui.themeMode);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      try {
        await axios.post('/api/newsletter', { email: email.trim() }, { timeout: 2000 });
      } catch {
        // Fallback when backend is offline
      }
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const isDark = themeMode === 'dark';

  return (
    <Box
      component="footer"
      className={`pt-16 pb-10 border-t transition-colors ${
        isDark
          ? 'bg-[#080D1F] text-slate-300 border-slate-800/80'
          : 'bg-white text-slate-700 border-slate-200'
      }`}
    >
      <Container maxWidth="xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Column 1: Brand & Mission */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#C85A32] flex items-center justify-center text-white shadow-md">
                <LocalShippingIcon fontSize="medium" />
              </div>
              <div>
                <span className={`font-editorial text-2xl font-bold tracking-tight block ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  ServeWay
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#C85A32] font-semibold block">
                  Logistics & Freight
                </span>
              </div>
            </div>

            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {t('footer.mission')}
            </p>

            {/* Operational Status Pill */}
            <div className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-medium tracking-wide backdrop-blur-md shadow-xs max-w-full ${
              isDark
                ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-300'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
            }`}>
              <CheckCircleIcon fontSize="small" className="text-emerald-400 text-sm shrink-0" />
              <span className="leading-snug">{t('footer.operational')}</span>
            </div>
          </div>

          {/* Column 2: Platform Services Links */}
          <div className="col-span-6 md:col-span-2">
            <Typography variant="subtitle1" className={`font-editorial font-bold text-base mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('footer.platformServices')}
            </Typography>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <Link to="/services/air-ocean" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.airOcean')}
                </Link>
              </li>
              <li>
                <Link to="/services/express" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.express')}
                </Link>
              </li>
              <li>
                <Link to="/services/warehousing" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.warehousing')}
                </Link>
              </li>
              <li>
                <Link to="/services/ev-fleet" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.evFleet')}
                </Link>
              </li>
              <li>
                <Link to="/services/customs" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.customs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Hubs Links */}
          <div className="col-span-6 md:col-span-2">
            <Typography variant="subtitle1" className={`font-editorial font-bold text-base mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('footer.companyHubs')}
            </Typography>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <Link to="/tracking" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.tracking')}
                </Link>
              </li>
              <li>
                <Link to="/locations" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.hubs')}
                </Link>
              </li>
              <li>
                <Link to="/insights" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.insights')}
                </Link>
              </li>
              <li>
                <Link to="/careers" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.careers')}
                </Link>
              </li>
              <li>
                <Link to="/about" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.about')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className={`${isDark ? 'text-slate-400 hover:text-[#C85A32]' : 'text-slate-600 hover:text-[#C85A32]'} transition-colors no-underline`}>
                  {t('footer.terms')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Dispatch */}
          <div className="md:col-span-4">
            <Typography variant="subtitle1" className={`font-editorial font-bold text-base mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('footer.newsletterTitle')}
            </Typography>
            <p className={`text-xs mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {t('footer.newsletterDesc')}
            </p>

            {subscribed ? (
              <Alert icon={<CheckCircleIcon fontSize="inherit" />} severity="success" sx={{ mb: 2 }}>
                {t('footer.success')}
              </Alert>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <TextField
                  fullWidth
                  size="small"
                  placeholder={t('footer.placeholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="email"
                />
                <Button
                  type="submit"
                  variant="contained"
                  disableElevation
                  sx={{
                    backgroundColor: '#C85A32',
                    minWidth: 48,
                    '&:hover': { backgroundColor: '#B54D27' },
                  }}
                >
                  <SendIcon fontSize="small" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Copyright & Bottom Bar */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-xs gap-4 ${
          isDark ? 'border-slate-800/80 text-slate-500' : 'border-slate-200 text-slate-500'
        }`}>
          <span>{t('footer.rights')}</span>
          <div className="flex flex-wrap gap-4 sm:gap-6">
            <Link to="/terms#privacy" className="hover:underline text-inherit">{t('footer.privacy')}</Link>
            <Link to="/terms#tos" className="hover:underline text-inherit">{t('footer.tos')}</Link>
            <Link to="/contact" className="hover:underline text-inherit">{t('footer.support')}</Link>
            <Link to="/admin" className="hover:underline text-inherit">Admin Portal</Link>
          </div>
        </div>
      </Container>
    </Box>
  );
};
