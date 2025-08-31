import { Theme, ThemeType, ColorPalette } from '../types';
import { themes } from '../themes';

/**
 * Get a theme by its type
 */
export const getThemeById = (themeType: ThemeType): Theme => {
  return themes[themeType];
};

/**
 * Check if a theme type is valid
 */
export const isValidThemeType = (themeType: string): themeType is ThemeType => {
  return ['cosmic-matte-black', 'blush-pink', 'velvet-noir'].includes(themeType);
};

/**
 * Get the contrast color for better readability
 */
export const getContrastColor = (backgroundColor: string): string => {
  // Simple contrast calculation - in a real app you might want a more sophisticated algorithm
  const hex = backgroundColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

/**
 * Generate CSS custom properties from a color palette
 */
export const generateCSSCustomProperties = (colors: ColorPalette): Record<string, string> => {
  return {
    '--color-primary': colors.primary,
    '--color-secondary': colors.secondary,
    '--color-background': colors.background,
    '--color-text': colors.text,
    '--color-accent': colors.accent,
    '--color-surface': colors.surface || colors.secondary,
    '--color-border': colors.border || colors.secondary,
    '--color-hover': colors.hover || colors.primary,
  };
};

/**
 * Create a CSS transition string for theme changes
 */
export const createThemeTransition = (theme: Theme, properties: string[] = ['all']): string => {
  const { duration, easing } = theme.animations.theme;
  return properties.map(prop => `${prop} ${duration}s ${easing}`).join(', ');
};

/**
 * Get responsive font size based on screen size
 */
export const getResponsiveFontSize = (
  baseSize: string,
  screenWidth: number,
  breakpoints: Theme['breakpoints']
): string => {
  const mobile = parseInt(breakpoints.mobile);
  const tablet = parseInt(breakpoints.tablet);
  
  if (screenWidth <= mobile) {
    return `calc(${baseSize} * 0.875)`; // 87.5% of base size
  } else if (screenWidth <= tablet) {
    return `calc(${baseSize} * 0.9375)`; // 93.75% of base size
  }
  
  return baseSize;
};

/**
 * Generate theme-aware box shadow
 */
export const createThemeShadow = (
  theme: Theme,
  intensity: 'light' | 'medium' | 'heavy' = 'medium'
): string => {
  const shadowColor = theme.colors.primary;
  const opacity = theme.colors.background === '#ffffff' ? '0.1' : '0.3';
  
  const shadows = {
    light: `0 2px 4px ${shadowColor}${opacity}`,
    medium: `0 4px 8px ${shadowColor}${opacity}`,
    heavy: `0 8px 16px ${shadowColor}${opacity}`
  };
  
  return shadows[intensity];
};

/**
 * Create gradient background from theme colors
 */
export const createThemeGradient = (
  theme: Theme,
  direction: string = '45deg'
): string => {
  return `linear-gradient(${direction}, ${theme.colors.primary}, ${theme.colors.accent})`;
};

/**
 * Get theme-appropriate loading spinner color
 */
export const getSpinnerColor = (theme: Theme): string => {
  // Use accent color for spinner, but ensure good contrast
  return theme.colors.accent;
};

/**
 * Calculate if current theme is dark mode
 */
export const isDarkTheme = (theme: Theme): boolean => {
  const backgroundColor = theme.colors.background;
  const hex = backgroundColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  return luminance < 0.5;
};

/**
 * Get theme name for display purposes
 */
export const getThemeDisplayName = (themeType: ThemeType): string => {
  const themeNames: Record<ThemeType, string> = {
    'cosmic-matte-black': 'Cosmic Matte Black',
    'blush-pink': 'Blush Pink',
    'velvet-noir': 'Velvet Noir'
  };
  
  return themeNames[themeType];
};

/**
 * Create theme-aware focus ring styles
 */
export const createFocusRing = (theme: Theme): string => {
  return `
    outline: 2px solid ${theme.colors.accent};
    outline-offset: 2px;
    border-radius: 4px;
  `;
};