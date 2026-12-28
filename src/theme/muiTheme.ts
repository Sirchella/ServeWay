import { createTheme } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material';

export const getServeWayTheme = (mode: PaletteMode = 'dark') =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#C85A32',
        light: '#E26D43',
        dark: '#B54D27',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#38BDF8',
        light: '#7DD3FC',
        dark: '#0284C7',
        contrastText: '#0B132B',
      },
      background: {
        default: mode === 'dark' ? '#0B132B' : '#F8FAFC',
        paper: mode === 'dark' ? '#131D3B' : '#FFFFFF',
      },
      text: {
        primary: mode === 'dark' ? '#F8FAFC' : '#0B132B',
        secondary: mode === 'dark' ? '#94A3B8' : '#64748B',
      },
      divider: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(11, 19, 43, 0.1)',
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
      h1: { fontFamily: '"Playfair Display", Georgia, serif', fontSize: 'clamp(1.75rem, 4.8vw, 3.75rem)', lineHeight: 1.18 },
      h2: { fontFamily: '"Playfair Display", Georgia, serif', fontSize: 'clamp(1.45rem, 3.8vw, 2.5rem)', lineHeight: 1.22 },
      h3: { fontFamily: '"Playfair Display", Georgia, serif', fontSize: 'clamp(1.2rem, 3vw, 1.875rem)', lineHeight: 1.28 },
      h4: { fontFamily: '"Playfair Display", Georgia, serif', fontSize: 'clamp(1.05rem, 2.4vw, 1.5rem)', lineHeight: 1.32 },
      h5: { fontFamily: '"Playfair Display", Georgia, serif', fontSize: 'clamp(0.95rem, 2vw, 1.25rem)', lineHeight: 1.35 },
      h6: { fontFamily: '"Playfair Display", Georgia, serif', fontSize: '1rem', lineHeight: 1.4 },
      body1: { fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' },
      body2: { fontSize: 'clamp(0.8125rem, 1.3vw, 0.875rem)' },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
            fontWeight: 600,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });

export const muiTheme = getServeWayTheme('dark');
