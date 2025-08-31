import { createGlobalStyle } from 'styled-components';
import { Theme } from '../types/theme';

export const GlobalStyles = createGlobalStyle<{ theme: Theme }>`
  /* Import Google Fonts */
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&display=swap');

  /* CSS Custom Properties for smooth theme transitions */
  :root {
    /* Theme transition for all color properties */
    --transition-theme: background-color var(--duration-theme, 0.5s) var(--easing-theme, cubic-bezier(0.4, 0, 0.2, 1)),
                       color var(--duration-theme, 0.5s) var(--easing-theme, cubic-bezier(0.4, 0, 0.2, 1)),
                       border-color var(--duration-theme, 0.5s) var(--easing-theme, cubic-bezier(0.4, 0, 0.2, 1)),
                       box-shadow var(--duration-theme, 0.5s) var(--easing-theme, cubic-bezier(0.4, 0, 0.2, 1));
    --transition-hover: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
    
    /* Ensure smooth theme transitions for custom properties */
    transition: var(--transition-theme);
  }

  /* Reset and base styles */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    font-family: var(--font-body, ${({ theme }) => theme.typography.bodyFont});
    background-color: var(--color-background, ${({ theme }) => theme.colors.background});
    color: var(--color-text, ${({ theme }) => theme.colors.text});
    line-height: 1.6;
    transition: var(--transition-theme);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading, ${({ theme }) => theme.typography.headingFont});
    font-weight: ${({ theme }) => theme.typography.weights.semibold};
    line-height: 1.2;
    color: var(--color-text, ${({ theme }) => theme.colors.text});
    transition: var(--transition-theme);
  }

  h1 {
    font-size: var(--font-size-3xl, ${({ theme }) => theme.typography.sizes['3xl']});
    font-weight: ${({ theme }) => theme.typography.weights.bold};
  }

  h2 {
    font-size: var(--font-size-2xl, ${({ theme }) => theme.typography.sizes['2xl']});
  }

  h3 {
    font-size: var(--font-size-xl, ${({ theme }) => theme.typography.sizes.xl});
  }

  h4 {
    font-size: var(--font-size-lg, ${({ theme }) => theme.typography.sizes.lg});
  }

  h5, h6 {
    font-size: var(--font-size-base, ${({ theme }) => theme.typography.sizes.base});
  }

  p {
    font-size: var(--font-size-base, ${({ theme }) => theme.typography.sizes.base});
    margin-bottom: 1rem;
  }

  /* Links */
  a {
    color: var(--color-accent, ${({ theme }) => theme.colors.accent});
    text-decoration: none;
    transition: var(--transition-hover);

    &:hover {
      opacity: 0.8;
      transform: translateY(-1px);
    }
  }

  /* Buttons */
  button {
    font-family: var(--font-body, ${({ theme }) => theme.typography.bodyFont});
    border: none;
    cursor: pointer;
    transition: var(--transition-hover);
    
    &:focus {
      outline: 2px solid var(--color-accent, ${({ theme }) => theme.colors.accent});
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  /* Form elements */
  input, textarea, select {
    font-family: var(--font-body, ${({ theme }) => theme.typography.bodyFont});
    background-color: var(--color-surface, ${({ theme }) => theme.colors.surface || theme.colors.secondary});
    color: var(--color-text, ${({ theme }) => theme.colors.text});
    border: 1px solid var(--color-border, ${({ theme }) => theme.colors.border || theme.colors.secondary});
    transition: var(--transition-theme);

    &:focus {
      outline: none;
      border-color: var(--color-accent, ${({ theme }) => theme.colors.accent});
      box-shadow: 0 0 0 2px var(--color-accent, ${({ theme }) => theme.colors.accent})33;
    }
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-surface, ${({ theme }) => theme.colors.surface || theme.colors.secondary});
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-accent, ${({ theme }) => theme.colors.accent});
    border-radius: 4px;
    
    &:hover {
      background: var(--color-hover, ${({ theme }) => theme.colors.hover || theme.colors.primary});
    }
  }

  /* Selection */
  ::selection {
    background-color: var(--color-accent, ${({ theme }) => theme.colors.accent});
    color: var(--color-background, ${({ theme }) => theme.colors.background});
  }

  /* Utility classes */
  .theme-transition {
    transition: var(--transition-theme);
  }

  .hover-lift {
    transition: var(--transition-hover);
    
    &:hover {
      transform: translateY(-2px);
    }
  }

  .glow-effect {
    transition: var(--transition-hover);
    
    &:hover {
      box-shadow: 0 0 20px var(--color-accent, ${({ theme }) => theme.colors.accent})40;
    }
  }

  /* Responsive typography */
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    html {
      font-size: 14px;
    }
    
    h1 {
      font-size: ${({ theme }) => theme.typography.sizes['2xl']};
    }
    
    h2 {
      font-size: ${({ theme }) => theme.typography.sizes.xl};
    }
    
    h3 {
      font-size: ${({ theme }) => theme.typography.sizes.lg};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    html {
      font-size: 13px;
    }
    
    h1 {
      font-size: ${({ theme }) => theme.typography.sizes.xl};
    }
    
    h2 {
      font-size: ${({ theme }) => theme.typography.sizes.lg};
    }
    
    h3 {
      font-size: ${({ theme }) => theme.typography.sizes.base};
    }
    
    /* Mobile-specific adjustments */
    body {
      line-height: 1.5;
    }
    
    p {
      margin-bottom: 0.75rem;
    }
  }

  /* Touch-friendly interactive elements */
  @media (hover: none) and (pointer: coarse) {
    button, a, [role="button"] {
      min-height: 44px;
      min-width: 44px;
    }
    
    /* Increase tap targets for mobile */
    input, textarea, select {
      min-height: 44px;
      padding: 0.75rem;
    }
  }

  /* Responsive spacing utilities */
  .responsive-padding {
    padding: 1rem;
    
    @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
      padding: 1.5rem;
    }
    
    @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
      padding: 2rem;
    }
  }

  .responsive-margin {
    margin: 1rem 0;
    
    @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
      margin: 1.5rem 0;
    }
    
    @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
      margin: 2rem 0;
    }
  }

  /* Mobile-first container */
  .container {
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    padding: 0 1rem;
    
    @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
      max-width: 768px;
      padding: 0 1.5rem;
    }
    
    @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
      max-width: 1024px;
      padding: 0 2rem;
    }
    
    @media (min-width: ${({ theme }) => theme.breakpoints.largeDesktop}) {
      max-width: 1200px;
    }
  }

  /* Reduced motion support */
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* High contrast mode support */
  @media (prefers-contrast: high) {
    button, input, textarea, select {
      border-width: 2px;
    }
  }
`;