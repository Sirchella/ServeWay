import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'dark' | 'light';
export type SupportedLanguage = 'en' | 'zh' | 'es' | 'de' | 'fr' | 'ar';

export interface UiState {
  language: SupportedLanguage;
  currentLanguage: SupportedLanguage;
  mobileDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  quickTrackInput: string;
  themeMode: ThemeMode;
}

const savedTheme = (typeof window !== 'undefined' && (localStorage.getItem('serveway_theme_mode') as ThemeMode)) || 'dark';
const savedLang = (typeof window !== 'undefined' && (localStorage.getItem('serveway_language') as SupportedLanguage)) || 'en';

const initialState: UiState = {
  language: savedLang,
  currentLanguage: savedLang,
  mobileDrawerOpen: false,
  mobileMenuOpen: false,
  quickTrackInput: '',
  themeMode: savedTheme,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.language = action.payload;
      state.currentLanguage = action.payload;
    },
    setMobileDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.mobileDrawerOpen = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    toggleThemeMode: (state) => {
      state.themeMode = state.themeMode === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        localStorage.setItem('serveway_theme_mode', state.themeMode);
      }
    },
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('serveway_theme_mode', state.themeMode);
      }
    },
  },
});

export const { setLanguage, setMobileDrawerOpen, toggleMobileMenu, toggleThemeMode, setThemeMode } = uiSlice.actions;
export default uiSlice.reducer;
