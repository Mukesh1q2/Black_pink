import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import type { Theme, ThemeType } from '../types';
import { themes } from '../themes';
import { 
  saveTheme, 
  loadTheme, 
  addToThemeHistory
} from '../utils/themeStorage';

interface ThemeContextType {
  currentTheme: Theme;
  themeType: ThemeType;
  setTheme: (themeType: ThemeType) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeType;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ 
  children, 
  defaultTheme = 'cosmic-matte-black' 
}) => {
  const [themeType, setThemeType] = useState<ThemeType>(() => {
    // Try to load theme from localStorage using enhanced storage
    if (typeof window !== 'undefined') {
      const savedTheme = loadTheme();
      if (savedTheme) {
        return savedTheme;
      }
    }
    return defaultTheme;
  });

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [themeStartTime, setThemeStartTime] = useState<Date>(new Date());
  const currentTheme = themes[themeType];

  // Save theme to localStorage and update usage statistics whenever it changes
  // Uses THEME_STORAGE_KEY for persistence
  useEffect(() => {
    if (typeof window !== 'undefined') {
      saveTheme(themeType);
      setThemeStartTime(new Date());
    }
  }, [themeType]);

  // Apply CSS custom properties for smooth transitions
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;
      
      // Set CSS custom properties for the current theme
      root.style.setProperty('--color-primary', currentTheme.colors.primary);
      root.style.setProperty('--color-secondary', currentTheme.colors.secondary);
      root.style.setProperty('--color-background', currentTheme.colors.background);
      root.style.setProperty('--color-text', currentTheme.colors.text);
      root.style.setProperty('--color-accent', currentTheme.colors.accent);
      root.style.setProperty('--color-surface', currentTheme.colors.surface || currentTheme.colors.secondary);
      root.style.setProperty('--color-border', currentTheme.colors.border || currentTheme.colors.secondary);
      root.style.setProperty('--color-hover', currentTheme.colors.hover || currentTheme.colors.primary);
      
      // Typography
      root.style.setProperty('--font-heading', currentTheme.typography.headingFont);
      root.style.setProperty('--font-body', currentTheme.typography.bodyFont);
      root.style.setProperty('--font-accent', currentTheme.typography.accentFont || currentTheme.typography.headingFont);
      
      // Animation durations
      root.style.setProperty('--duration-hover', `${currentTheme.animations.hover.duration}s`);
      root.style.setProperty('--duration-theme', `${currentTheme.animations.theme.duration}s`);
      root.style.setProperty('--duration-logo', `${currentTheme.animations.logo.duration}s`);
      root.style.setProperty('--duration-chatbot', `${currentTheme.animations.chatbot.duration}s`);
      root.style.setProperty('--duration-page', `${currentTheme.animations.page.duration}s`);
      
      // Animation easings
      root.style.setProperty('--easing-hover', currentTheme.animations.hover.easing);
      root.style.setProperty('--easing-theme', currentTheme.animations.theme.easing);
      root.style.setProperty('--easing-logo', currentTheme.animations.logo.easing);
      root.style.setProperty('--easing-chatbot', currentTheme.animations.chatbot.easing);
      root.style.setProperty('--easing-page', currentTheme.animations.page.easing);
    }
  }, [currentTheme]);

  const setTheme = (newThemeType: ThemeType) => {
    if (newThemeType === themeType) return;
    
    // Add current theme to history with duration
    const duration = new Date().getTime() - themeStartTime.getTime();
    addToThemeHistory(themeType, duration);
    
    setIsTransitioning(true);
    setThemeType(newThemeType);
    
    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, currentTheme.animations.theme.duration * 1000);
  };

  const contextValue: ThemeContextType = {
    currentTheme,
    themeType,
    setTheme,
    isTransitioning
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <StyledThemeProvider theme={currentTheme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme context
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Hook to get theme-aware styled-components theme
export const useStyledTheme = (): Theme => {
  const { currentTheme } = useTheme();
  return currentTheme;
};