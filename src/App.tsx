import React from 'react';
import { ThemeProvider } from 'styled-components';
import { StoreProvider, useAppSelector } from './store';
import { selectCurrentTheme } from './store/selectors';
import { themes } from './themes';
import { GlobalStyles } from './styles/GlobalStyles';

// Test component that uses the store and theme
const TestContent: React.FC = () => {
  const currentTheme = useAppSelector(selectCurrentTheme);
  const theme = themes[currentTheme];

  return (
    <div style={{ 
      padding: '20px', 
      textAlign: 'center',
      fontFamily: theme.typography.bodyFont,
      backgroundColor: theme.colors.background,
      color: theme.colors.text,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <h1 style={{ 
        color: theme.colors.primary, 
        marginBottom: '20px',
        fontFamily: theme.typography.headingFont
      }}>
        🛍️ Black & Pink Thrift Store
      </h1>
      <p style={{ fontSize: '18px', marginBottom: '10px' }}>
        App with Theme System is working!
      </p>
      <p style={{ fontSize: '16px', marginBottom: '20px' }}>
        Current theme: <strong>{theme.name}</strong>
      </p>
      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        backgroundColor: theme.colors.surface || theme.colors.secondary, 
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <p>✅ React is working</p>
        <p>✅ Redux Store is connected</p>
        <p>✅ Theme System is working</p>
        <p>✅ Styled Components is working</p>
      </div>
    </div>
  );
};

// App content with theme provider
const AppContent: React.FC = () => {
  const currentTheme = useAppSelector(selectCurrentTheme);
  const theme = themes[currentTheme];
  if (!theme) {
    console.error('AppContent: Theme is undefined for key:', currentTheme);
    return (
      <div style={{ color: 'red', padding: '2rem', textAlign: 'center' }}>
        <h2>Theme Error</h2>
        <pre>{`Theme is undefined for key: ${currentTheme}`}</pre>
      </div>
    );
  }

  // Set CSS custom properties for the current theme
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;
      // ...existing code...
      root.style.setProperty('--color-primary', theme.colors.primary);
      root.style.setProperty('--color-secondary', theme.colors.secondary);
      root.style.setProperty('--color-background', theme.colors.background);
      root.style.setProperty('--color-text', theme.colors.text);
      root.style.setProperty('--color-accent', theme.colors.accent);
      root.style.setProperty('--color-surface', theme.colors.surface || theme.colors.secondary);
      root.style.setProperty('--color-border', theme.colors.border || theme.colors.secondary);
      root.style.setProperty('--color-hover', theme.colors.hover || theme.colors.primary);
      // ...existing code...
      root.style.setProperty('--font-heading', theme.typography.headingFont);
      root.style.setProperty('--font-body', theme.typography.bodyFont);
      root.style.setProperty('--font-accent', theme.typography.accentFont || theme.typography.headingFont);
      // ...existing code...
      root.style.setProperty('--duration-hover', `${theme.animations.hover.duration}s`);
      root.style.setProperty('--duration-theme', `${theme.animations.theme.duration}s`);
      root.style.setProperty('--duration-logo', `${theme.animations.logo.duration}s`);
      root.style.setProperty('--duration-chatbot', `${theme.animations.chatbot.duration}s`);
      root.style.setProperty('--duration-page', `${theme.animations.page.duration}s`);
      // ...existing code...
      root.style.setProperty('--easing-hover', theme.animations.hover.easing);
      root.style.setProperty('--easing-theme', theme.animations.theme.easing);
      root.style.setProperty('--easing-logo', theme.animations.logo.easing);
      root.style.setProperty('--easing-chatbot', theme.animations.chatbot.easing);
      root.style.setProperty('--easing-page', theme.animations.page.easing);
    }
  }, [theme]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles theme={theme} />
      <TestContent />
    </ThemeProvider>
  );
};

// Simple error boundary
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: any }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  componentDidCatch(error: any, info: any) {
    console.error('ErrorBoundary caught:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: 'red', padding: '2rem', textAlign: 'center' }}>
          <h2>Something went wrong.</h2>
          <pre>{this.state.error?.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </ErrorBoundary>
  );
};

export default App;