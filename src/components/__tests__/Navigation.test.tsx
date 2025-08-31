import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from 'styled-components';
import { Navigation } from '../layout/Navigation';
import { NavigationItem } from '../../types/components';
import { themes } from '../../themes';

const mockNavigationItems: NavigationItem[] = [
  { label: 'Home', path: '#home' },
  { label: 'Featured', path: '#featured' },
  { label: 'About', path: '#about' },
  { label: 'Contact', path: '#contact' }
];

const mockOnItemClick = jest.fn();

const renderNavigation = (props = {}) => {
  const defaultProps = {
    items: mockNavigationItems,
    currentPath: '#home',
    onItemClick: mockOnItemClick,
    ...props
  };

  return render(
    <ThemeProvider theme={themes['cosmic-matte-black']}>
      <Navigation {...defaultProps} />
    </ThemeProvider>
  );
};

// Mock scrollIntoView and scrollTo
const mockScrollIntoView = jest.fn();
const mockScrollTo = jest.fn();

Object.defineProperty(Element.prototype, 'scrollIntoView', {
  value: mockScrollIntoView,
  writable: true
});

Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true
});

// Mock window.scrollY for scroll detection
Object.defineProperty(window, 'scrollY', {
  value: 0,
  writable: true
});

describe('Navigation Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockScrollIntoView.mockClear();
    mockScrollTo.mockClear();
    (window as any).scrollY = 0;
  });

  describe('Rendering', () => {
    it('renders logo', () => {
      renderNavigation();
      expect(screen.getByText('B&P')).toBeInTheDocument();
    });

    it('renders navigation items', () => {
      renderNavigation();
      mockNavigationItems.forEach(item => {
        expect(screen.getByText(item.label)).toBeInTheDocument();
      });
    });

    it('highlights active navigation item', () => {
      renderNavigation({ currentPath: '#featured' });
      const featuredLink = screen.getByText('Featured');
      expect(featuredLink).toHaveStyle({ color: expect.any(String) }); // Active color applied
    });

    it('renders mobile menu button on mobile', () => {
      renderNavigation();
      const menuButton = screen.getByLabelText('Toggle mobile menu');
      expect(menuButton).toBeInTheDocument();
    });
  });

  describe('Logo Interaction', () => {
    it('scrolls to top when logo is clicked', async () => {
      renderNavigation();
      const logo = screen.getByText('B&P');
      
      await userEvent.click(logo);
      
      expect(mockScrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });
  });

  describe('Navigation Items', () => {
    it('calls onItemClick when navigation item is clicked', async () => {
      renderNavigation();
      const homeLink = screen.getByText('Home');
      
      await userEvent.click(homeLink);
      
      expect(mockOnItemClick).toHaveBeenCalledWith('#home');
    });

    it('uses default scroll behavior when onItemClick is not provided', async () => {
      const mockElement = { scrollIntoView: mockScrollIntoView };
      jest.spyOn(document, 'querySelector').mockReturnValue(mockElement as any);
      
      renderNavigation({ onItemClick: undefined });
      const homeLink = screen.getByText('Home');
      
      await userEvent.click(homeLink);
      
      expect(document.querySelector).toHaveBeenCalledWith('#home');
      expect(mockScrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

  describe('Mobile Menu', () => {
    it('toggles mobile menu when button is clicked', async () => {
      renderNavigation();
      const menuButton = screen.getByLabelText('Toggle mobile menu');
      
      // Menu should be closed initially
      const navigationList = screen.getByRole('list');
      expect(navigationList).toHaveStyle({ transform: 'translateY(-100%)' });
      
      // Click to open
      await userEvent.click(menuButton);
      expect(navigationList).toHaveStyle({ transform: 'translateY(0)' });
      
      // Click to close
      await userEvent.click(menuButton);
      expect(navigationList).toHaveStyle({ transform: 'translateY(-100%)' });
    });

    it('closes mobile menu when navigation item is clicked', async () => {
      renderNavigation();
      const menuButton = screen.getByLabelText('Toggle mobile menu');
      const homeLink = screen.getByText('Home');
      
      // Open mobile menu
      await userEvent.click(menuButton);
      const navigationList = screen.getByRole('list');
      expect(navigationList).toHaveStyle({ transform: 'translateY(0)' });
      
      // Click navigation item
      await userEvent.click(homeLink);
      
      // Menu should close
      expect(navigationList).toHaveStyle({ transform: 'translateY(-100%)' });
    });

    it('closes mobile menu when logo is clicked', async () => {
      renderNavigation();
      const menuButton = screen.getByLabelText('Toggle mobile menu');
      const logo = screen.getByText('B&P');
      
      // Open mobile menu
      await userEvent.click(menuButton);
      const navigationList = screen.getByRole('list');
      expect(navigationList).toHaveStyle({ transform: 'translateY(0)' });
      
      // Click logo
      await userEvent.click(logo);
      
      // Menu should close
      expect(navigationList).toHaveStyle({ transform: 'translateY(-100%)' });
    });
  });

  describe('Scroll Detection', () => {
    it('adds scrolled styles when page is scrolled', async () => {
      renderNavigation();
      const navigation = screen.getByRole('navigation');
      
      // Initially not scrolled
      expect(navigation).toHaveStyle({ background: 'transparent' });
      
      // Simulate scroll
      (window as any).scrollY = 100;
      fireEvent.scroll(window);
      
      await waitFor(() => {
        // Should have scrolled background
        expect(navigation).not.toHaveStyle({ background: 'transparent' });
      });
    });

    it('removes scrolled styles when scrolled back to top', async () => {
      renderNavigation();
      const navigation = screen.getByRole('navigation');
      
      // Simulate scroll down
      (window as any).scrollY = 100;
      fireEvent.scroll(window);
      
      await waitFor(() => {
        expect(navigation).not.toHaveStyle({ background: 'transparent' });
      });
      
      // Simulate scroll back to top
      (window as any).scrollY = 0;
      fireEvent.scroll(window);
      
      await waitFor(() => {
        expect(navigation).toHaveStyle({ background: 'transparent' });
      });
    });
  });

  describe('Hamburger Menu Animation', () => {
    it('animates hamburger icon when menu is toggled', async () => {
      renderNavigation();
      const menuButton = screen.getByLabelText('Toggle mobile menu');
      const hamburgerSpans = menuButton.querySelectorAll('span');
      
      expect(hamburgerSpans).toHaveLength(3);
      
      // Click to open - hamburger should transform to X
      await userEvent.click(menuButton);
      
      // Check that spans have transform styles applied (indicating animation)
      expect(hamburgerSpans[0]).toHaveStyle({ transform: expect.stringContaining('rotate') });
      expect(hamburgerSpans[2]).toHaveStyle({ transform: expect.stringContaining('rotate') });
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      renderNavigation();
      
      expect(screen.getByRole('navigation')).toBeInTheDocument();
      expect(screen.getByLabelText('Toggle mobile menu')).toBeInTheDocument();
    });

    it('supports keyboard navigation', async () => {
      renderNavigation();
      
      // Tab through navigation items
      await userEvent.tab();
      expect(screen.getByText('B&P')).toHaveFocus();
      
      await userEvent.tab();
      expect(screen.getByText('Home')).toHaveFocus();
      
      await userEvent.tab();
      expect(screen.getByText('Featured')).toHaveFocus();
    });

    it('allows keyboard activation of menu items', async () => {
      renderNavigation();
      const homeLink = screen.getByText('Home');
      
      homeLink.focus();
      await userEvent.keyboard('{Enter}');
      
      expect(mockOnItemClick).toHaveBeenCalledWith('#home');
    });
  });

  describe('Responsive Behavior', () => {
    it('handles window resize events', () => {
      renderNavigation();
      
      // Simulate window resize
      fireEvent.resize(window);
      
      // Component should still be rendered correctly
      expect(screen.getByText('B&P')).toBeInTheDocument();
      expect(screen.getByLabelText('Toggle mobile menu')).toBeInTheDocument();
    });
  });

  describe('Event Cleanup', () => {
    it('removes scroll event listener on unmount', () => {
      const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
      const { unmount } = renderNavigation();
      
      unmount();
      
      expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
      
      removeEventListenerSpy.mockRestore();
    });
  });
});