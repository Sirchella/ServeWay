import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Typography, Button, Paper, InputBase, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SpeedIcon from '@mui/icons-material/Speed';
import PublicIcon from '@mui/icons-material/Public';
import SecurityIcon from '@mui/icons-material/Security';
import { useTranslation } from 'react-i18next';
import { LiveShippingBackground } from '@/components/ui/LiveShippingBackground';

export const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      navigate(`/tracking?id=${encodeURIComponent(trackingNumber.trim())}`);
    }
  };

  const handleSampleClick = (id: string) => {
    setTrackingNumber(id);
    navigate(`/tracking?id=${encodeURIComponent(id)}`);
  };

  return (
    <section className="relative min-h-[85dvh] flex items-center justify-center pt-10 sm:pt-12 pb-20 sm:pb-24 overflow-x-clip bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B]">
      {/* Editorial Shipping Background Image Visual */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 mix-blend-luminosity pointer-events-none scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url('/hero-shipping-bg.webp')` }}
      />

      {/* Animated Cargo Background Visual Layer */}
      <LiveShippingBackground />

      {/* Ambient Radial Glow Nodes */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#C85A32]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-125 h-125 bg-sky-900/20 rounded-full blur-3xl pointer-events-none" />

      <Container maxWidth="xl" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Quick Tracking Search */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-start">
            
            {/* Operational Glass Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs font-semibold tracking-wide text-slate-200 backdrop-blur-md shadow-lg">
              <PublicIcon className="text-[#C85A32] text-sm" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Editorial Main Headline */}
            <Typography
              variant="h1"
              className="font-editorial text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.28] wrap-break-word max-w-full"
            >
              {t('hero.headline')}{' '}
              <span className="italic font-normal bg-linear-to-r from-[#C85A32] via-[#FF8C61] to-[#E26D43] bg-clip-text text-transparent inline-block pb-3 pr-2 py-1">
                {t('hero.headlineAccent')}
              </span>{' '}
              {t('hero.headlineEnd')}
            </Typography>

            {/* Subtitle */}
            <Typography variant="body1" className="text-slate-300 text-base sm:text-xl font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t('hero.subtitle')}
            </Typography>

            {/* Quick Track Input Bar */}
            <div className="max-w-xl mx-auto lg:mx-0 space-y-3">
              <Paper
                component="form"
                onSubmit={handleTrackSubmit}
                className="p-2 rounded-2xl shadow-2xl transition-all border border-slate-700/60 flex flex-col sm:flex-row items-center gap-2 glass-panel"
                sx={{
                  backgroundColor: 'rgba(19, 29, 59, 0.9)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <div className="flex items-center flex-1 px-3 w-full">
                  <SearchIcon className="text-[#C85A32] me-3" />
                  <InputBase
                    fullWidth
                    placeholder={t('hero.trackInputPlaceholder')}
                    inputProps={{ 'aria-label': t('hero.trackInputPlaceholder') }}
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    sx={{ color: '#F8FAFC', fontSize: '0.95rem' }}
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
                    px: 3.5,
                    fontWeight: 700,
                    borderRadius: '10px',
                    '&:hover': { backgroundColor: '#B54D27' },
                  }}
                >
                  {t('hero.trackButton')}
                </Button>
              </Paper>

              {/* Sample Track Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
                <span>{t('hero.sampleTracks')}</span>
                {['SW-849204-US', 'SW-104928-EU', 'SW-773019-ASIA'].map((num) => (
                  <Chip
                    key={num}
                    label={num}
                    onClick={() => handleSampleClick(num)}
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

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/quote">
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: '#C85A32',
                    py: 1.6,
                    px: 4,
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    '&:hover': { backgroundColor: '#B54D27' },
                  }}
                >
                  {t('hero.requestQuote')}
                </Button>
              </Link>

              <Link to="/services">
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#F8FAFC',
                    py: 1.6,
                    px: 4,
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    '&:hover': {
                      borderColor: '#C85A32',
                      backgroundColor: 'rgba(200, 90, 50, 0.1)',
                    },
                  }}
                >
                  {t('hero.exploreServices')}
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Telematics Dashboard Card */}
          <div className="lg:col-span-5">
            <Paper
              className="p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden glass-panel"
              sx={{
                backgroundColor: 'rgba(19, 29, 59, 0.85)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-slate-400 block mb-1">
                    {t('hero.cardTitle')}
                  </span>
                  <Typography variant="h4" className="font-editorial text-xl font-bold text-white">
                    {t('hero.cardVessel')}
                  </Typography>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold whitespace-nowrap shrink-0">
                  {t('hero.cardStatus')}
                </span>
              </div>

              {/* Progress Line */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs text-slate-300 font-semibold">
                  <span>Chicago (ORD)</span>
                  <span className="text-[#C85A32]">{t('hero.cardProgress')}</span>
                  <span>Hamburg (HAM)</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div className="h-full bg-linear-to-r from-sky-500 via-[#C85A32] to-[#FF8C61] rounded-full w-[68%]" />
                </div>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-1">{t('hero.cardPayload')}</span>
                  <span className="font-bold text-white text-sm">{t('hero.cardPayloadVal')}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-1">{t('hero.cardEstArrival')}</span>
                  <span className="font-bold text-[#C85A32] text-sm">{t('hero.cardEstArrivalVal')}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-1">{t('hero.cardTemp')}</span>
                  <span className="font-bold text-emerald-400 text-sm">{t('hero.cardTempVal')}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-1">{t('hero.cardGps')}</span>
                  <span className="font-bold text-sky-400 text-sm">{t('hero.cardGpsVal')}</span>
                </div>
              </div>

              {/* Bottom Feature Badges */}
              <div className="mt-6 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <SpeedIcon fontSize="small" className="text-[#C85A32]" />
                  <span>Real-Time Radar</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <SecurityIcon fontSize="small" className="text-sky-400" />
                  <span>Tamper Sealed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <PublicIcon fontSize="small" className="text-emerald-400" />
                  <span>140+ Countries</span>
                </div>
              </div>

              <div className="mt-6">
                <Link to="/tracking?id=SW-849204-US" className="no-underline block">
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      borderColor: 'rgba(200, 90, 50, 0.4)',
                      color: '#FF8C61',
                      fontWeight: 600,
                      fontSize: '0.8125rem',
                      '&:hover': {
                        borderColor: '#C85A32',
                        backgroundColor: 'rgba(200, 90, 50, 0.1)',
                      },
                    }}
                  >
                    {t('hero.cardViewTelemetry')}
                  </Button>
                </Link>
              </div>
            </Paper>
          </div>

        </div>
      </Container>
    </section>
  );
};
