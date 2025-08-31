import { Theme } from '../types/theme';

// Responsive breakpoint utilities
export const breakpoints = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  largeDesktop: 1440
} as const;

export type BreakpointKey = keyof typeof breakpoints;

// Media query helpers for styled-components
export const media = {
  mobile: `@media (max-width: ${breakpoints.tablet - 1}px)`,
  tablet: `@media (min-width: ${breakpoints.tablet}px) and (max-width: ${breakpoints.desktop - 1}px)`,
  desktop: `@media (min-width: ${breakpoints.desktop}px)`,
  largeDesktop: `@media (min-width: ${breakpoints.largeDesktop}px)`,
  
  // Mobile-first approach
  up: {
    mobile: `@media (min-width: ${breakpoints.mobile}px)`,
    tablet: `@media (min-width: ${breakpoints.tablet}px)`,
    desktop: `@media (min-width: ${breakpoints.desktop}px)`,
    largeDesktop: `@media (min-width: ${breakpoints.largeDesktop}px)`
  },
  
  // Desktop-first approach
  down: {
    mobile: `@media (max-width: ${breakpoints.mobile - 1}px)`,
    tablet: `@media (max-width: ${breakpoints.tablet - 1}px)`,
    desktop: `@media (max-width: ${breakpoints.desktop - 1}px)`,
    largeDesktop: `@media (max-width: ${breakpoints.largeDesktop - 1}px)`
  },
  
  // Between breakpoints
  between: (min: BreakpointKey, max: BreakpointKey) =>
    `@media (min-width: ${breakpoints[min]}px) and (max-width: ${breakpoints[max] - 1}px)`
};

// Responsive spacing utilities
export const spacing = {
  mobile: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '2.5rem',
    '3xl': '3rem'
  },
  tablet: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1.25rem',
    lg: '2rem',
    xl: '2.5rem',
    '2xl': '3rem',
    '3xl': '4rem'
  },
  desktop: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2.5rem',
    xl: '3rem',
    '2xl': '4rem',
    '3xl': '5rem'
  }
};

// Responsive typography utilities
export const typography = {
  mobile: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '2rem'
  },
  tablet: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '2.5rem'
  },
  desktop: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.5rem',
    '2xl': '2.25rem',
    '3xl': '3rem'
  }
};

// Container utilities
export const container = {
  mobile: {
    maxWidth: '100%',
    padding: '1rem'
  },
  tablet: {
    maxWidth: '768px',
    padding: '1.5rem'
  },
  desktop: {
    maxWidth: '1024px',
    padding: '2rem'
  },
  largeDesktop: {
    maxWidth: '1200px',
    padding: '2rem'
  }
};

// Grid utilities
export const grid = {
  mobile: {
    columns: 1,
    gap: '1rem'
  },
  tablet: {
    columns: 2,
    gap: '1.5rem'
  },
  desktop: {
    columns: 3,
    gap: '2rem'
  },
  largeDesktop: {
    columns: 4,
    gap: '2rem'
  }
};

// Responsive helper functions
export const getResponsiveValue = <T>(
  values: Partial<Record<BreakpointKey, T>>,
  fallback: T
): T => {
  const currentWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
  
  if (currentWidth >= breakpoints.largeDesktop && values.largeDesktop) {
    return values.largeDesktop;
  }
  if (currentWidth >= breakpoints.desktop && values.desktop) {
    return values.desktop;
  }
  if (currentWidth >= breakpoints.tablet && values.tablet) {
    return values.tablet;
  }
  if (values.mobile) {
    return values.mobile;
  }
  
  return fallback;
};

// CSS-in-JS responsive value generator
export const responsive = <T>(values: Partial<Record<BreakpointKey, T>>) => {
  const styles: string[] = [];
  
  if (values.mobile) {
    styles.push(`${values.mobile}`);
  }
  
  if (values.tablet) {
    styles.push(`${media.up.tablet} { ${values.tablet} }`);
  }
  
  if (values.desktop) {
    styles.push(`${media.up.desktop} { ${values.desktop} }`);
  }
  
  if (values.largeDesktop) {
    styles.push(`${media.up.largeDesktop} { ${values.largeDesktop} }`);
  }
  
  return styles.join(' ');
};

// Touch/swipe detection utilities
export const isTouchDevice = (): boolean => {
  return typeof window !== 'undefined' && (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    // @ts-ignore
    navigator.msMaxTouchPoints > 0
  );
};

// Viewport utilities
export const getViewportSize = () => {
  if (typeof window === 'undefined') {
    return { width: 1024, height: 768 };
  }
  
  return {
    width: window.innerWidth,
    height: window.innerHeight
  };
};

export const getCurrentBreakpoint = (): BreakpointKey => {
  const { width } = getViewportSize();
  
  if (width >= breakpoints.largeDesktop) return 'largeDesktop';
  if (width >= breakpoints.desktop) return 'desktop';
  if (width >= breakpoints.tablet) return 'tablet';
  return 'mobile';
};

// Responsive image utilities
export const getResponsiveImageSizes = (aspectRatio: number = 16/9) => {
  return {
    mobile: {
      width: Math.min(breakpoints.mobile - 32, 288), // Account for padding
      height: Math.round((breakpoints.mobile - 32) / aspectRatio)
    },
    tablet: {
      width: Math.min(breakpoints.tablet - 48, 720),
      height: Math.round((breakpoints.tablet - 48) / aspectRatio)
    },
    desktop: {
      width: Math.min(breakpoints.desktop - 64, 960),
      height: Math.round((breakpoints.desktop - 64) / aspectRatio)
    }
  };
};

// Performance utilities for mobile
export const shouldReduceMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const isLowEndDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  
  // @ts-ignore
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  
  if (connection) {
    return connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
  }
  
  // Fallback: check for low memory devices
  // @ts-ignore
  return navigator.deviceMemory && navigator.deviceMemory < 4;
};