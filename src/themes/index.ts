import { Theme, ThemeType } from '../types/theme';

// Cosmic Matte Black Theme
const cosmicMatteBlack: Theme = {
  id: 'cosmic-matte-black',
  name: 'Cosmic Matte Black',
  colors: {
    primary: '#FF69B4', // Hot pink
    secondary: '#1a1a1a', // Matte black
    background: '#0a0a0a', // Deep black
    text: '#ffffff', // White text
    accent: '#ff1493', // Deep pink
    surface: '#1f1f1f', // Dark surface
    border: '#333333', // Dark border
    hover: '#2a2a2a', // Hover state
  },
  typography: {
    headingFont: '"Playfair Display", serif',
    bodyFont: '"Inter", sans-serif',
    accentFont: '"Dancing Script", cursive',
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
    },
    weights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  animations: {
    hover: {
      duration: 0.3,
      easing: 'ease-out',
    },
    theme: {
      duration: 0.5,
      easing: 'ease-in-out',
    },
    logo: {
      duration: 2,
      easing: 'ease-in-out',
    },
    chatbot: {
      duration: 0.4,
      easing: 'ease-out',
    },
    page: {
      duration: 0.6,
      easing: 'ease-out',
    },
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    largeDesktop: '1440px',
  },
};

// Blush Pink Theme
const blushPink: Theme = {
  id: 'blush-pink',
  name: 'Blush Pink',
  colors: {
    primary: '#2c2c2c', // Dark gray
    secondary: '#ffb6c1', // Light pink
    background: '#fff5f8', // Very light pink
    text: '#2c2c2c', // Dark text
    accent: '#ff69b4', // Hot pink
    surface: '#ffffff', // White surface
    border: '#e0e0e0', // Light border
    hover: '#f0f0f0', // Light hover
  },
  typography: {
    headingFont: '"Playfair Display", serif',
    bodyFont: '"Inter", sans-serif',
    accentFont: '"Dancing Script", cursive',
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
    },
    weights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  animations: {
    hover: {
      duration: 0.3,
      easing: 'ease-out',
    },
    theme: {
      duration: 0.5,
      easing: 'ease-in-out',
    },
    logo: {
      duration: 2,
      easing: 'ease-in-out',
    },
    chatbot: {
      duration: 0.4,
      easing: 'ease-out',
    },
    page: {
      duration: 0.6,
      easing: 'ease-out',
    },
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    largeDesktop: '1440px',
  },
};

// Velvet Noir Theme
const velvetNoir: Theme = {
  id: 'velvet-noir',
  name: 'Velvet Noir',
  colors: {
    primary: '#8b0000', // Dark red
    secondary: '#1c1c1c', // Very dark gray
    background: '#0f0f0f', // Almost black
    text: '#f5f5f5', // Off-white text
    accent: '#dc143c', // Crimson
    surface: '#2a2a2a', // Dark surface
    border: '#444444', // Medium dark border
    hover: '#3a3a3a', // Hover state
  },
  typography: {
    headingFont: '"Playfair Display", serif',
    bodyFont: '"Inter", sans-serif',
    accentFont: '"Dancing Script", cursive',
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
    },
    weights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  animations: {
    hover: {
      duration: 0.3,
      easing: 'ease-out',
    },
    theme: {
      duration: 0.5,
      easing: 'ease-in-out',
    },
    logo: {
      duration: 2,
      easing: 'ease-in-out',
    },
    chatbot: {
      duration: 0.4,
      easing: 'ease-out',
    },
    page: {
      duration: 0.6,
      easing: 'ease-out',
    },
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    largeDesktop: '1440px',
  },
};

// Export themes object
export const themes: Record<ThemeType, Theme> = {
  'cosmic-matte-black': cosmicMatteBlack,
  'blush-pink': blushPink,
  'velvet-noir': velvetNoir,
};

// Export individual themes
export { cosmicMatteBlack, blushPink, velvetNoir };

// Default theme
export const defaultTheme = cosmicMatteBlack;