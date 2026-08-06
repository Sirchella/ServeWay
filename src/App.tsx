import React, { useMemo, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useTranslation } from 'react-i18next';
import { store, useAppSelector } from './store';
import { getServeWayTheme } from './theme/muiTheme';
import { AppRoutes } from './routes/AppRoutes';
import './locales/i18n';
import './index.css';

const AppContent: React.FC = () => {
  const { i18n } = useTranslation();
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const theme = useMemo(() => getServeWayTheme(themeMode), [themeMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [themeMode]);

  useEffect(() => {
    const root = document.documentElement;
    const currentLang = i18n.language || 'en';
    if (currentLang === 'ar') {
      root.setAttribute('dir', 'rtl');
      root.setAttribute('lang', 'ar');
    } else {
      root.setAttribute('dir', 'ltr');
      root.setAttribute('lang', currentLang);
    }
  }, [i18n.language]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
};

export const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
