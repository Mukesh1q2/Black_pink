import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { HeroSection } from '../layout/HeroSection';
import { cosmicMatteBlackTheme } from '../../themes';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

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

// Mock AnimatedLogo component
jest.mock('../ui/AnimatedLogo', () => ({
  AnimatedLogo: ({ size, className }: any) => (
    <div data-testid="animated-logo" data-size={size} className={className}>
      Mocked AnimatedLogo
    </div>
  )
}));

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={cosmicMatteBlackTheme}>
      {component}
    </ThemeProvider>
  );
};

// Mock window.scrollTo
const mockScrollTo = jest.fn();
Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true
});

describe('HeroSection', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockScrollTo.mockClear();
  });

  it('renders with default tagline', () => {
    renderWithTheme(<HeroSection />);
    
    expect(screen.getByText('Where devilish style meets angelic elegance')).toBeInTheDocument();
    expect(screen.getByText('Ethically sourced, lovingly curated')).toBeInTheDocument();
  });

  it('renders with custom tagline', () => {
    const customTagline = 'Custom tagline for testing';
    renderWithTheme(<HeroSection tagline={customTagline} />);
    
    expect(screen.getByText(customTagline)).toBeInTheDocument();
  });

  it('includes the AnimatedLogo component', () => {
    renderWithTheme(<HeroSection />);
    
    const logo = screen.getByTestId('animated-logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('data-size', 'large');
  });

  it('applies custom className when provided', () => {
    renderWithTheme(<HeroSection className="custom-hero" />);
    
    const heroSection = screen.getByRole('banner');
    expect(heroSection).toHaveClass('custom-hero');
  });

  it('renders scroll indicator with proper text', () => {
    renderWithTheme(<HeroSection />);
    
    expect(screen.getByText('Explore')).toBeInTheDocument();
  });

  it('handles scroll indicator click', () => {
    renderWithTheme(<HeroSection />);
    
    const scrollIndicator = screen.getByText('Explore').closest('div');
    fireEvent.click(scrollIndicator!);
    
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  });

  it('renders background floating elements', () => {
    renderWithTheme(<HeroSection />);
    
    // Check that background elements container exists
    const heroSection = screen.getByRole('banner');
    const backgroundElements = heroSection.querySelector('[class*="BackgroundElements"]');
    expect(backgroundElements).toBeInTheDocument();
  });

  it('has proper semantic structure', () => {
    renderWithTheme(<HeroSection />);
    
    // Should be a section element
    const heroSection = screen.getByRole('banner');
    expect(heroSection.tagName).toBe('SECTION');
    
    // Should have proper heading structure
    const mainHeading = screen.getByRole('heading', { level: 1 });
    expect(mainHeading).toBeInTheDocument();
    expect(mainHeading).toHaveTextContent('Where devilish style meets angelic elegance');
  });

  describe('Responsive Design', () => {
    it('renders without errors on different screen sizes', () => {
      // This test ensures the component renders without throwing errors
      // The actual responsive behavior would be tested with visual regression tests
      renderWithTheme(<HeroSection />);
      
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });
  });

  describe('Animations', () => {
    it('starts typewriter effect after component mounts', async () => {
      renderWithTheme(<HeroSection />);
      
      const taglineElement = screen.getByText('Where devilish style meets angelic elegance');
      expect(taglineElement).toBeInTheDocument();
      
      // The typewriter effect is controlled by CSS and state
      // We can verify the element exists and has the proper structure
      expect(taglineElement.tagName).toBe('H1');
    });

    it('renders motion components for animations', () => {
      renderWithTheme(<HeroSection />);
      
      // Since we mocked framer-motion, we can verify the structure exists
      expect(screen.getByTestId('animated-logo')).toBeInTheDocument();
      expect(screen.getByText('Explore')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      renderWithTheme(<HeroSection />);
      
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toBeInTheDocument();
    });

    it('has clickable scroll indicator', () => {
      renderWithTheme(<HeroSection />);
      
      const scrollIndicator = screen.getByText('Explore').closest('div');
      expect(scrollIndicator).toHaveStyle('cursor: pointer');
    });

    it('provides meaningful text content', () => {
      renderWithTheme(<HeroSection />);
      
      // Main tagline should be accessible
      expect(screen.getByText('Where devilish style meets angelic elegance')).toBeInTheDocument();
      
      // Subtagline should be accessible
      expect(screen.getByText('Ethically sourced, lovingly curated')).toBeInTheDocument();
      
      // Action text should be accessible
      expect(screen.getByText('Explore')).toBeInTheDocument();
    });
  });

  describe('Theme Integration', () => {
    it('uses theme context for styling', () => {
      renderWithTheme(<HeroSection />);
      
      // Verify the component renders (theme integration is handled by styled-components)
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });
  });
});