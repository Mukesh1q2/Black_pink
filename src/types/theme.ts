export interface ColorPalette {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
  surface?: string;
  border?: string;
  hover?: string;
}

export interface Typography {
  headingFont: string;
  bodyFont: string;
  accentFont?: string;
  sizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
  };
  weights: {
    light: number;
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
}

export interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
}

export interface Animations {
  hover: AnimationConfig;
  theme: AnimationConfig;
  logo: AnimationConfig;
  chatbot: AnimationConfig;
  page: AnimationConfig;
}

export interface Theme {
  id: string;
  name: string;
  colors: ColorPalette;
  typography: Typography;
  animations: Animations;
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
    largeDesktop: string;
  };
}

export type ThemeType = 'cosmic-matte-black' | 'blush-pink' | 'velvet-noir';

export interface ThemeOption {
  id: string;
  name: string;
  colors: ColorPalette;
  preview: string;
}

export type AnimationType = 'fade' | 'slide' | 'scale' | 'rotate' | 'morph';