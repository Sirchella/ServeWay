import React, { useState } from 'react';
import { Button, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { setLanguage } from '@/store/ui.slice';
import type { SupportedLanguage } from '@/store/ui.slice';

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'zh', label: '中文 (Mandarin)', flag: '🇨🇳' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية (Arabic)', flag: '🇸🇦' },
] as const;

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const currentLangCode = useAppSelector((state) => state.ui.language) || i18n.language || 'en';
  const themeMode = useAppSelector((state) => state.ui.themeMode);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelectLang = (code: SupportedLanguage) => {
    i18n.changeLanguage(code);
    dispatch(setLanguage(code));
    if (typeof window !== 'undefined') {
      localStorage.setItem('serveway_language', code);
    }
    handleClose();
  };

  const currentLangObj = LANGUAGES.find((l) => l.code === currentLangCode) || LANGUAGES[0];

  return (
    <div>
      <Button
        id="language-switcher-button"
        aria-controls={open ? 'language-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        startIcon={<LanguageIcon fontSize="small" className="text-[#C85A32] hidden sm:inline-block" />}
        endIcon={<ExpandMoreIcon fontSize="small" />}
        sx={{
          color: themeMode === 'dark' ? '#F8FAFC' : '#0B132B',
          fontWeight: 600,
          fontSize: { xs: '0.75rem', sm: '0.8125rem' },
          textTransform: 'none',
          minWidth: 0,
          py: { xs: 0.55, sm: 0.8 },
          px: { xs: 1, sm: 1.5 },
          borderRadius: '8px',
          border: '1px solid',
          borderColor: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(11, 19, 43, 0.12)',
          bgcolor: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(11, 19, 43, 0.04)',
          '&:hover': {
            borderColor: '#C85A32',
            bgcolor: 'rgba(200, 90, 50, 0.1)',
          },
        }}
      >
        <span className="mr-1">{currentLangObj.flag}</span>
        <span>{currentLangObj.code.toUpperCase()}</span>
      </Button>

      <Menu
        id="language-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'language-switcher-button',
          },
          paper: {
            sx: {
              backgroundColor: themeMode === 'dark' ? '#131D3B' : '#FFFFFF',
              color: themeMode === 'dark' ? '#F8FAFC' : '#0B132B',
              border: '1px solid',
              borderColor: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(11, 19, 43, 0.12)',
              borderRadius: '12px',
              mt: 1,
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            },
          },
        }}
      >
        {LANGUAGES.map((lang) => (
          <MenuItem
            key={lang.code}
            selected={lang.code === currentLangCode}
            onClick={() => handleSelectLang(lang.code)}
            sx={{
              fontSize: '0.875rem',
              py: 1,
              px: 2,
              '&.Mui-selected': {
                backgroundColor: 'rgba(200, 90, 50, 0.2)',
                color: '#C85A32',
                fontWeight: 700,
              },
              '&:hover': {
                backgroundColor: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(11, 19, 43, 0.06)',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 28, fontSize: '1.1rem' }}>
              {lang.flag}
            </ListItemIcon>
            <ListItemText primary={lang.label} />
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
