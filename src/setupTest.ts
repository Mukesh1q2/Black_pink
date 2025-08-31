// This file validates that all our core dependencies are properly configured
import { store } from './store';
import { GlobalStyles } from './styles';
import { Theme } from './types';

// Test that store is properly configured
console.log('Store configured:', !!store);

// Test that styled-components is working
console.log('GlobalStyles available:', !!GlobalStyles);

// Test that types are properly exported
const testTheme: Theme = {
  id: 'test',
  name: 'Test Theme',
  colors: {
    primary: '#000',
    secondary: '#fff',
    background: '#f0f0f0',
    text: '#333',
    accent: '#ff69b4',
  },
  typography: {
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
  },
  animations: {
    duration: 300,
    easing: 'ease-out',
  },
};

console.log('Theme type working:', !!testTheme);

export default true;