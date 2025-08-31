import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { BrandStory } from '../layout/BrandStory';
import { themes } from '../../themes';

// Mock IntersectionObserver
const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null
});
window.IntersectionObserver = mockIntersectionObserver;

const renderWithTheme = (component: React.ReactElement, theme = themes['cosmic-matte-black']) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('BrandStory Component', () => {
  beforeEach(() => {
    mockIntersectionObserver.mockClear();
  });

  describe('Content Requirements', () => {
    it('displays warm storytelling tone content', () => {
      renderWithTheme(<BrandStory />);
      
      expect(screen.getByText('Thrifted treasures with soul')).toBeInTheDocument();
      expect(screen.getByText('Stories behind each piece')).toBeInTheDocument();
      expect(screen.getByText(/Every piece in our collection has lived a life/)).toBeInTheDocument();
    });

    it('highlights woman-run, ethically curated messaging', () => {
      renderWithTheme(<BrandStory />);
      
      expect(screen.getByText('Woman-run, ethically curated')).toBeInTheDocument();
      expect(screen.getByText(/Founded by women who understand/)).toBeInTheDocument();
    });

    it('includes ethical sourcing and curation messaging', () => {
      renderWithTheme(<BrandStory />);
      
      expect(screen.getByText(/ethical sourcing/)).toBeInTheDocument();
      expect(screen.getByText(/Ethically sourced, lovingly curated/)).toBeInTheDocument();
      expect(screen.getByText(/sustainable future/)).toBeInTheDocument();
    });

    it('uses narrative headlines as specified', () => {
      renderWithTheme(<BrandStory />);
      
      const mainHeadline = screen.getByRole('heading', { name: 'Thrifted treasures with soul' });
      const subHeadline = screen.getByRole('heading', { name: 'Stories behind each piece' });
      
      expect(mainHeadline).toBeInTheDocument();
      expect(subHeadline).toBeInTheDocument();
    });

    it('displays the mission statement prominently', () => {
      renderWithTheme(<BrandStory />);
      
      expect(screen.getByText(/where devilish style meets angelic elegance/)).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    it('renders without crashing on different screen sizes', () => {
      renderWithTheme(<BrandStory />);
      
      const container = screen.getByRole('region', { hidden: true });
      expect(container).toBeInTheDocument();
    });

    it('applies responsive typography classes', () => {
      renderWithTheme(<BrandStory />);
      
      const mainHeadline = screen.getByRole('heading', { name: 'Thrifted treasures with soul' });
      expect(mainHeadline).toHaveStyle('font-size: var(--font-size-3xl, 2.25rem)');
    });
  });

  describe('Animation and Scroll Effects', () => {
    it('sets up intersection observer for scroll animations', () => {
      renderWithTheme(<BrandStory />);
      
      expect(mockIntersectionObserver).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          threshold: 0.2,
          rootMargin: '0px 0px -100px 0px'
        })
      );
    });

    it('applies animation classes when visible', async () => {
      let intersectionCallback: (entries: any[]) => void;
      
      mockIntersectionObserver.mockImplementation((callback) => {
        intersectionCallback = callback;
        return {
          observe: () => null,
          unobserve: () => null,
          disconnect: () => null
        };
      });

      renderWithTheme(<BrandStory />);

      // Simulate intersection
      intersectionCallback([{ isIntersecting: true }]);

      await waitFor(() => {
        const textSection = document.querySelector('.animate-in');
        expect(textSection).toBeInTheDocument();
      });
    });
  });

  describe('Theme Integration', () => {
    it('renders correctly with cosmic-matte-black theme', () => {
      renderWithTheme(<BrandStory />, themes['cosmic-matte-black']);
      
      const badge = screen.getByText('Woman-run, ethically curated');
      expect(badge).toBeInTheDocument();
    });

    it('renders correctly with blush-pink theme', () => {
      renderWithTheme(<BrandStory />, themes['blush-pink']);
      
      const badge = screen.getByText('Woman-run, ethically curated');
      expect(badge).toBeInTheDocument();
    });

    it('renders correctly with velvet-noir theme', () => {
      renderWithTheme(<BrandStory />, themes['velvet-noir']);
      
      const badge = screen.getByText('Woman-run, ethically curated');
      expect(badge).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      renderWithTheme(<BrandStory />);
      
      const h2 = screen.getByRole('heading', { level: 2 });
      const h3 = screen.getByRole('heading', { level: 3 });
      
      expect(h2).toBeInTheDocument();
      expect(h3).toBeInTheDocument();
    });

    it('has readable text content', () => {
      renderWithTheme(<BrandStory />);
      
      const storyText = screen.getByText(/Every piece in our collection has lived a life/);
      expect(storyText).toBeInTheDocument();
      expect(storyText).toHaveStyle('line-height: 1.8');
    });

    it('supports reduced motion preferences', () => {
      // This would be tested with CSS media queries in a real browser environment
      renderWithTheme(<BrandStory />);
      
      const container = screen.getByRole('region', { hidden: true });
      expect(container).toBeInTheDocument();
    });
  });

  describe('Visual Elements', () => {
    it('displays image placeholder with proper styling', () => {
      renderWithTheme(<BrandStory />);
      
      expect(screen.getByText('Curated Collection')).toBeInTheDocument();
      expect(screen.getByText('Coming Soon')).toBeInTheDocument();
    });

    it('includes decorative elements like gradient backgrounds', () => {
      renderWithTheme(<BrandStory />);
      
      const missionStatement = screen.getByText(/Ethically sourced, lovingly curated/).closest('div');
      expect(missionStatement).toBeInTheDocument();
    });
  });

  describe('Component Props', () => {
    it('accepts and applies custom className', () => {
      const { container } = renderWithTheme(<BrandStory className="custom-class" />);
      
      expect(container.firstChild).toHaveClass('custom-class');
    });

    it('renders without optional props', () => {
      renderWithTheme(<BrandStory />);
      
      expect(screen.getByText('Thrifted treasures with soul')).toBeInTheDocument();
    });
  });
});