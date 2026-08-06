import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'dark' | 'light';

export interface UiState {
  language: string;
  currentLanguage: 'en' | 'es' | 'fr';
  mobileDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  quickTrackInput: string;
  themeMode: ThemeMode;
}

const savedTheme = (typeof window !== 'undefined' && (localStorage.getItem('serveway_theme_mode') as ThemeMode)) || 'dark';

const initialState: UiState = {
  language: 'en',
  currentLanguage: 'en',
  mobileDrawerOpen: false,
  mobileMenuOpen: false,
  quickTrackInput: '',
  themeMode: savedTheme,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<any>) => {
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
