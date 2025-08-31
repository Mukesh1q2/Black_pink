# Theme System

This directory contains the complete theme system for the Black & Pink Thrift Store application.

## Overview

The theme system provides three distinct visual themes that users can switch between:

1. **Cosmic Matte Black** - Bold, mysterious theme with deep blacks and hot pink accents
2. **Blush Pink** - Soft, romantic theme with warm pinks and elegant contrasts  
3. **Velvet Noir** - Luxurious, sophisticated theme with rich purples and gold accents

## Architecture

### Theme Configuration (`index.ts`)
- Complete theme objects with colors, typography, animations, and breakpoints
- Theme registry for easy access
- Helper functions for theme management

### Theme Provider (`../contexts/ThemeContext.tsx`)
- React Context for theme state management
- localStorage persistence for user preferences
- CSS custom properties for smooth transitions
- Styled Components theme provider integration

### Global Styles (`../styles/GlobalStyles.ts`)
- CSS custom properties for theme transitions
- Base typography and component styles
- Responsive design utilities
- Accessibility features (reduced motion, high contrast)

### Theme Utilities (`../utils/themeUtils.ts`)
- Helper functions for theme operations
- Color contrast calculations
- Responsive font sizing
- Theme-aware styling utilities

## Usage

### Basic Theme Usage
```typescript
import { useTheme } from '../contexts/ThemeContext';

const MyComponent = () => {
  const { currentTheme, themeType, setTheme } = useTheme();
  
  return (
    <div style={{ color: currentTheme.colors.text }}>
      Current theme: {themeType}
    </div>
  );
};
```

### Styled Components Integration
```typescript
import styled from 'styled-components';

const ThemedButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text};
  transition: all ${({ theme }) => theme.animations.hover.duration}s;
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
  }
`;
```

### CSS Custom Properties
```css
.my-element {
  background-color: var(--color-primary);
  color: var(--color-text);
  transition: var(--transition-theme);
}
```

## Theme Structure

Each theme contains:

### Colors
- `primary` - Main brand color
- `secondary` - Secondary brand color
- `background` - Page background
- `text` - Primary text color
- `accent` - Accent/highlight color
- `surface` - Card/surface backgrounds
- `border` - Border colors
- `hover` - Hover state colors

### Typography
- Font families (heading, body, accent)
- Font sizes (xs, sm, base, lg, xl, 2xl, 3xl)
- Font weights (light, normal, medium, semibold, bold)

### Animations
- Hover transitions (0.3s ease-out)
- Theme transitions (0.5s cubic-bezier)
- Logo animations (2s ease-in-out)
- Chatbot transforms (0.8s ease-in-out)
- Page transitions (0.4s ease-in-out)

### Breakpoints
- Mobile: 320px
- Tablet: 768px
- Desktop: 1024px
- Large Desktop: 1440px

## Features

### ✅ Smooth Transitions
All theme changes use CSS custom properties for smooth color transitions without layout shifts.

### ✅ Persistence
User theme preferences are automatically saved to localStorage and restored on page load.

### ✅ Accessibility
- Respects `prefers-reduced-motion` for users who prefer minimal animations
- Supports `prefers-contrast` for high contrast mode
- Proper focus indicators and keyboard navigation

### ✅ Performance
- CSS custom properties enable hardware-accelerated transitions
- No JavaScript-based style calculations during transitions
- Minimal re-renders when switching themes

### ✅ Type Safety
Full TypeScript support with comprehensive type definitions for all theme properties.

## Requirements Satisfied

This implementation satisfies requirements **5.1, 5.2, 5.3, 5.4**:

- **5.1**: ✅ Three theme options (Cosmic Matte Black, Blush Pink, Velvet Noir)
- **5.2**: ✅ Immediate UI updates with smooth color transitions
- **5.3**: ✅ Soft fade transitions between black and pink colors
- **5.4**: ✅ All functionality maintained while updating visual appearance

## Testing

The theme system can be tested by:
1. Using the ThemeSwitcher component in the top-right corner
2. Verifying smooth transitions between themes
3. Checking localStorage persistence (refresh page to confirm)
4. Testing with different accessibility preferences