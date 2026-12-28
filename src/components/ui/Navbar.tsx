import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  InputBase,
  Paper,
  Button,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { TopAnnouncementTicker } from './TopAnnouncementTicker';
import { useAppDispatch, useAppSelector } from '@/store';
import { toggleThemeMode } from '@/store/ui.slice';
import { searchShipment } from '@/features/tracking/store/tracking.slice';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickTrack, setQuickTrack] = useState('');

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleQuickTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTrack.trim()) {
      dispatch(searchShipment(quickTrack.trim()));
      navigate(`/tracking?id=${encodeURIComponent(quickTrack.trim())}`);
      setQuickTrack('');
      if (mobileOpen) setMobileOpen(false);
    }
  };

  const navItems = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.tracking'), path: '/tracking' },
    { label: t('nav.services'), path: '/services' },
    { label: t('nav.quote'), path: '/quote' },
    { label: t('footer.hubs', 'Global Hubs'), path: '/locations' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.contact'), path: '/contact' },
  ];

  return (
    <AppBar
      position="fixed"
      elevation={0}
      className={`top-0 left-0 right-0 z-50 ${isDark ? 'glass-navbar' : 'glass-navbar-light'}`}
      sx={{
        zIndex: 1200,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 1.5, sm: 3 } }}>
        <Toolbar disableGutters className="py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group text-decoration-none shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-[#C85A32] flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
              <LocalShippingIcon fontSize="small" />
            </div>
            <div>
              <span className={`font-editorial text-base sm:text-2xl font-bold tracking-tight block leading-tight whitespace-nowrap ${isDark ? 'text-white' : 'text-slate-900'}`}>
                ServeWay
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-[#C85A32] font-semibold">
                Logistics & Freight
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive
                      ? 'text-[#C85A32] bg-rust-500/10 font-semibold'
                      : isDark
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </Box>

          {/* Desktop Quick Tracking & Language Switcher */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 2 }}>
            <Paper
              component="form"
              onSubmit={handleQuickTrackSubmit}
              sx={{
                p: '2px 8px',
                display: 'flex',
                alignItems: 'center',
                width: 240,
                backgroundColor: isDark ? 'rgba(19, 29, 59, 0.75)' : 'rgba(255, 255, 255, 0.9)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.15)',
                borderRadius: '8px',
                '&:hover': { borderColor: '#C85A32' },
              }}
            >
              <InputBase
                sx={{ ml: 1, flex: 1, color: isDark ? '#F8FAFC' : '#0B132B', fontSize: '0.8125rem' }}
                placeholder={t('nav.trackPlaceholder', 'Track shipment ID...')}
                inputProps={{ 'aria-label': t('nav.trackPlaceholder', 'Track shipment ID') }}
                value={quickTrack}
                onChange={(e) => setQuickTrack(e.target.value)}
              />
              <IconButton type="submit" size="small" aria-label="Search tracking ID" sx={{ p: '6px', color: '#C85A32' }}>
                <SearchIcon fontSize="small" />
              </IconButton>
            </Paper>

            <IconButton
              onClick={() => dispatch(toggleThemeMode())}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              size="small"
              sx={{
                color: isDark ? '#F8FAFC' : '#0B132B',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(11, 19, 43, 0.12)',
                borderRadius: '8px',
                p: 0.9,
                '&:hover': { borderColor: '#C85A32' },
              }}
            >
              {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
            </IconButton>

            <LanguageSwitcher />

            <Button
              variant="contained"
              disableElevation
              size="small"
              onClick={() => navigate('/quote')}
              endIcon={<ArrowForwardIcon fontSize="small" />}
              sx={{
                backgroundColor: '#C85A32',
                color: '#FFF',
                '&:hover': { backgroundColor: '#B54D27' },
                fontSize: '0.8125rem',
                py: '8px',
                px: '16px',
                borderRadius: '8px',
              }}
            >
              {t('hero.requestQuote')}
            </Button>
          </Box>

          {/* Mobile Drawer Hamburger Trigger */}
          <Box sx={{ display: { xs: 'flex', lg: 'none' }, alignItems: 'center', gap: 0.75, shrink: 0 }}>
            <IconButton
              onClick={() => dispatch(toggleThemeMode())}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              size="small"
              sx={{
                color: isDark ? '#F8FAFC' : '#0B132B',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(11, 19, 43, 0.12)',
                borderRadius: '8px',
                p: 0.65,
              }}
            >
              {isDark ? <LightModeIcon sx={{ fontSize: 18 }} /> : <DarkModeIcon sx={{ fontSize: 18 }} />}
            </IconButton>
            <LanguageSwitcher />
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ p: 0.65, color: isDark ? '#F8FAFC' : '#0B132B' }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Live Sliding Ticker Directly Under Navbar */}
      <TopAnnouncementTicker />

      {/* Mobile Navigation Side Drawer */}
      <Drawer
        anchor={i18n.language === 'ar' ? 'left' : 'right'}
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: 'min(300px, 85vw)',
              backgroundColor: isDark ? '#0B132B' : '#FFFFFF',
              color: isDark ? '#F8FAFC' : '#0B132B',
              p: 2,
              borderLeft: '1px solid',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(11, 19, 43, 0.1)',
            },
          },
        }}
      >
        <Box className="flex justify-between items-center mb-6 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <LocalShippingIcon className="text-[#C85A32]" />
            <span className="font-editorial text-lg font-bold">ServeWay Menu</span>
          </div>
          <IconButton onClick={handleDrawerToggle} sx={{ color: '#94A3B8' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <form onSubmit={handleQuickTrackSubmit} className="mb-6">
          <Paper
            sx={{
              p: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: isDark ? '#131D3B' : '#F1F5F9',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 19, 43, 0.15)',
              borderRadius: '8px',
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1, color: isDark ? '#F8FAFC' : '#0B132B', fontSize: '0.875rem' }}
              placeholder={t('nav.trackPlaceholder', 'Track shipment ID...')}
              inputProps={{ 'aria-label': t('nav.trackPlaceholder', 'Track shipment ID') }}
              value={quickTrack}
              onChange={(e) => setQuickTrack(e.target.value)}
            />
            <IconButton type="submit" aria-label="Search tracking ID" sx={{ p: '6px', color: '#C85A32' }}>
              <SearchIcon />
            </IconButton>
          </Paper>
        </form>

        <List>
          {navItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                sx={{
                  borderRadius: '8px',
                  mb: 0.5,
                  '&:hover': { backgroundColor: 'rgba(200, 90, 50, 0.15)' },
                }}
              >
                <ListItemText
                  primary={<span className="font-semibold text-sm">{item.label}</span>}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box className="mt-8 pt-6 border-t border-slate-800">
          <Button
            fullWidth
            variant="contained"
            onClick={() => {
              navigate('/quote');
              setMobileOpen(false);
            }}
            sx={{
              backgroundColor: '#C85A32',
              py: 1.2,
              fontWeight: 600,
              borderRadius: '8px',
            }}
          >
            {t('hero.requestQuote')}
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};
