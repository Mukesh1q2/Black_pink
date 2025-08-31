import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ThemeState } from '../../types/store';
import type { ThemeType } from '../../types/theme';

const initialState: ThemeState = {
  currentTheme: 'cosmic-matte-black' as ThemeType,
  availableThemes: ['cosmic-matte-black', 'blush-pink', 'velvet-noir'] as ThemeType[],
  isTransitioning: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeType>) => {
      state.currentTheme = action.payload;
      // Persist to localStorage
      localStorage.setItem('thrift-store-theme', action.payload);
    },
    startThemeTransition: (state) => {
      state.isTransitioning = true;
    },
    endThemeTransition: (state) => {
      state.isTransitioning = false;
    },
    loadThemeFromStorage: (state) => {
      const savedTheme = localStorage.getItem('thrift-store-theme') as ThemeType;
      if (savedTheme && state.availableThemes.includes(savedTheme)) {
        state.currentTheme = savedTheme;
      }
    },
  },
});

export const { 
  setTheme, 
  startThemeTransition, 
  endThemeTransition, 
  loadThemeFromStorage 
} = themeSlice.actions;

export default themeSlice.reducer;