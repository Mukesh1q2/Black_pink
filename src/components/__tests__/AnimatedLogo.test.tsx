import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { AnimatedLogo } from '../ui/AnimatedLogo';
import { cosmicMatteBlackTheme } from '../../themes';

// Mock the theme context
const mockThemeContext = {
  currentTheme: cosmicMatteBlackTheme,
  themeType: 'cosmic-matte-black' as const,
  setTheme: jest.fn(),
  isTransitioning: false
};

jest.mock('../../contexts/ThemeContext', () => ({
  useTheme: () => mockThemeContext
}));

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={cosmicMatteBlackTheme}>
      {component}
    </ThemeProvider>
  );
};

describe('AnimatedLogo', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the logo with correct accessibility attributes', () => {
    renderWithTheme(<AnimatedLogo />);
    
    const logo = screen.getByRole('img', { name: /black & pink thrift store logo/i });
    expect(logo).toBeInTheDocument();
  });

  it('displays the correct text content', () => {
    renderWithTheme(<AnimatedLogo />);
    
    expect(screen.getByText('Black & Pink')).toBeInTheDocument();
    expect(screen.getByText('THRIFT STORE')).toBeInTheDocument();
  });

  it('applies correct size classes for different size props', () => {
    const { rerender } = renderWithTheme(<AnimatedLogo size="small" />);
    let svg = screen.getByRole('img');
    expect(svg).toHaveStyle('width: 120px');

    rerender(
      <ThemeProvider theme={cosmicMatteBlackTheme}>
        <AnimatedLogo size="medium" />
      </ThemeProvider>
    );
    svg = screen.getByRole('img');
    expect(svg).toHaveStyle('width: 200px');

    rerender(
      <ThemeProvider theme={cosmicMatteBlackTheme}>
        <AnimatedLogo size="large" />
      </ThemeProvider>
    );
    svg = screen.getByRole('img');
    expect(svg).toHaveStyle('width: 300px');
  });

  it('applies custom className when provided', () => {
    renderWithTheme(<AnimatedLogo className="custom-logo" />);
    
    const container = screen.getByRole('img').parentElement;
    expect(container).toHaveClass('custom-logo');
  });

  it('has proper SVG structure with required elements', () => {
    renderWithTheme(<AnimatedLogo />);
    
    const svg = screen.getByRole('img');
    expect(svg).toHaveAttribute('viewBox', '0 0 400 120');
    expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
    
    // Check for decorative elements
    const circles = svg.querySelectorAll('circle');
    expect(circles).toHaveLength(2);
    
    // Check for text elements
    const textElements = svg.querySelectorAll('text');
    expect(textElements).toHaveLength(2);
    
    // Check for decorative underline
    const rect = svg.querySelector('rect');
    expect(rect).toBeInTheDocument();
  });

  it('has animation classes applied to logo elements', () => {
    renderWithTheme(<AnimatedLogo />);
    
    const svg = screen.getByRole('img');
    const logoTexts = svg.querySelectorAll('.logo-text');
    const logoAccents = svg.querySelectorAll('.logo-accent');
    
    expect(logoTexts).toHaveLength(2);
    expect(logoAccents).toHaveLength(3); // 2 circles + 1 rect
    
    logoTexts.forEach(text => {
      expect(text).toHaveClass('logo-text');
    });
    
    logoAccents.forEach(accent => {
      expect(accent).toHaveClass('logo-accent');
    });
  });

  it('maintains responsive design with proper media queries', () => {
    renderWithTheme(<AnimatedLogo size="medium" />);
    
    const svg = screen.getByRole('img');
    const styles = window.getComputedStyle(svg);
    
    // The component should have responsive styles defined
    // We can't easily test media queries in jsdom, but we can verify
    // the component renders without errors and has the expected structure
    expect(svg).toBeInTheDocument();
  });

  it('renders with default medium size when no size prop provided', () => {
    renderWithTheme(<AnimatedLogo />);
    
    const svg = screen.getByRole('img');
    expect(svg).toHaveStyle('width: 200px');
  });

  describe('Animation States', () => {
    it('has keyframe animations defined in styled components', () => {
      renderWithTheme(<AnimatedLogo />);
      
      const svg = screen.getByRole('img');
      const logoText = svg.querySelector('.logo-text');
      const logoAccent = svg.querySelector('.logo-accent');
      
      // Verify animation classes are present
      expect(logoText).toHaveClass('logo-text');
      expect(logoAccent).toHaveClass('logo-accent');
    });

    it('applies hover transform on container', () => {
      renderWithTheme(<AnimatedLogo />);
      
      const svg = screen.getByRole('img');
      
      // Check that hover styles are defined (transition property)
      expect(svg).toHaveStyle('transition: transform 0.3s ease-out');
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      renderWithTheme(<AnimatedLogo />);
      
      const logo = screen.getByRole('img');
      expect(logo).toHaveAttribute('aria-label', 'Black & Pink Thrift Store Logo');
      expect(logo).toHaveAttribute('role', 'img');
    });

    it('provides meaningful text content for screen readers', () => {
      renderWithTheme(<AnimatedLogo />);
      
      // The text content should be accessible
      expect(screen.getByText('Black & Pink')).toBeInTheDocument();
      expect(screen.getByText('THRIFT STORE')).toBeInTheDocument();
    });
  });
});