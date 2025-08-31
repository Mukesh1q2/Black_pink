import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from 'styled-components';
import { Footer } from '../layout/Footer';
import { SocialLink, QuickLink } from '../../types/components';
import { themes } from '../../themes';

const mockSocialLinks: SocialLink[] = [
  {
    platform: 'instagram',
    url: 'https://instagram.com/test',
    icon: '📷'
  },
  {
    platform: 'facebook',
    url: 'https://facebook.com/test',
    icon: '📘'
  }
];

const mockQuickLinks: QuickLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact', external: true }
];

const mockOnSubscribe = jest.fn();

const renderFooter = (props = {}) => {
  const defaultProps = {
    socialLinks: mockSocialLinks,
    quickLinks: mockQuickLinks,
    onSubscribe: mockOnSubscribe,
    ...props
  };

  return render(
    <ThemeProvider theme={themes['cosmic-matte-black']}>
      <Footer {...defaultProps} />
    </ThemeProvider>
  );
};

// Mock scrollIntoView
const mockScrollIntoView = jest.fn();
Object.defineProperty(Element.prototype, 'scrollIntoView', {
  value: mockScrollIntoView,
  writable: true
});

describe('Footer Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockScrollIntoView.mockClear();
  });

  describe('Rendering', () => {
    it('renders the mission statement correctly', () => {
      renderFooter();
      expect(screen.getByText('"Ethically sourced, lovingly curated"')).toBeInTheDocument();
    });

    it('renders social media links', () => {
      renderFooter();
      const instagramLink = screen.getByRole('link', { name: /📷/i });
      const facebookLink = screen.getByRole('link', { name: /📘/i });
      
      expect(instagramLink).toBeInTheDocument();
      expect(instagramLink).toHaveAttribute('href', 'https://instagram.com/test');
      expect(facebookLink).toBeInTheDocument();
      expect(facebookLink).toHaveAttribute('href', 'https://facebook.com/test');
    });

    it('renders quick navigation links', () => {
      renderFooter();
      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
    });

    it('renders subscription form', () => {
      renderFooter();
      expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /subscribe/i })).toBeInTheDocument();
    });

    it('renders copyright notice', () => {
      renderFooter();
      const currentYear = new Date().getFullYear();
      expect(screen.getByText(new RegExp(`© ${currentYear} Black & Pink Thrift Store`))).toBeInTheDocument();
    });
  });

  describe('Social Media Links', () => {
    it('opens social media links in new tab', () => {
      renderFooter();
      const instagramLink = screen.getByRole('link', { name: /📷/i });
      
      expect(instagramLink).toHaveAttribute('target', '_blank');
      expect(instagramLink).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  describe('Quick Navigation', () => {
    it('scrolls to internal links smoothly', async () => {
      // Mock querySelector to return an element
      const mockElement = { scrollIntoView: mockScrollIntoView };
      jest.spyOn(document, 'querySelector').mockReturnValue(mockElement as any);

      renderFooter();
      const homeLink = screen.getByText('Home');
      
      await userEvent.click(homeLink);
      
      expect(mockScrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start'
      });
    });

    it('opens external links in new window', () => {
      const mockWindowOpen = jest.spyOn(window, 'open').mockImplementation();
      
      renderFooter();
      const contactLink = screen.getByText('Contact');
      
      fireEvent.click(contactLink);
      
      expect(mockWindowOpen).toHaveBeenCalledWith('#contact', '_blank', 'noopener,noreferrer');
      
      mockWindowOpen.mockRestore();
    });
  });

  describe('Subscription Form', () => {
    it('validates empty email', async () => {
      renderFooter();
      const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
      
      await userEvent.click(subscribeButton);
      
      expect(screen.getByText('Please enter your email address')).toBeInTheDocument();
      expect(mockOnSubscribe).not.toHaveBeenCalled();
    });

    it('validates invalid email format', async () => {
      renderFooter();
      const emailInput = screen.getByPlaceholderText('Enter your email');
      const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
      
      await userEvent.type(emailInput, 'invalid-email');
      await userEvent.click(subscribeButton);
      
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
      expect(mockOnSubscribe).not.toHaveBeenCalled();
    });

    it('submits valid email successfully', async () => {
      mockOnSubscribe.mockResolvedValue(undefined);
      
      renderFooter();
      const emailInput = screen.getByPlaceholderText('Enter your email');
      const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
      
      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.click(subscribeButton);
      
      expect(mockOnSubscribe).toHaveBeenCalledWith('test@example.com');
      
      await waitFor(() => {
        expect(screen.getByText('Thank you for subscribing!')).toBeInTheDocument();
      });
      
      // Email input should be cleared
      expect(emailInput).toHaveValue('');
    });

    it('handles subscription error', async () => {
      mockOnSubscribe.mockRejectedValue(new Error('Subscription failed'));
      
      renderFooter();
      const emailInput = screen.getByPlaceholderText('Enter your email');
      const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
      
      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.click(subscribeButton);
      
      await waitFor(() => {
        expect(screen.getByText('Something went wrong. Please try again.')).toBeInTheDocument();
      });
    });

    it('disables form during submission', async () => {
      let resolveSubscription: () => void;
      const subscriptionPromise = new Promise<void>((resolve) => {
        resolveSubscription = resolve;
      });
      mockOnSubscribe.mockReturnValue(subscriptionPromise);
      
      renderFooter();
      const emailInput = screen.getByPlaceholderText('Enter your email');
      const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
      
      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.click(subscribeButton);
      
      // Form should be disabled during submission
      expect(subscribeButton).toBeDisabled();
      expect(emailInput).toBeDisabled();
      expect(screen.getByText('Subscribing...')).toBeInTheDocument();
      
      // Resolve the promise
      resolveSubscription!();
      
      await waitFor(() => {
        expect(subscribeButton).not.toBeDisabled();
        expect(emailInput).not.toBeDisabled();
      });
    });
  });

  describe('Email Validation', () => {
    const validEmails = [
      'test@example.com',
      'user.name@domain.co.uk',
      'user+tag@example.org'
    ];

    const invalidEmails = [
      'invalid-email',
      '@example.com',
      'test@',
      'test.example.com',
      ''
    ];

    validEmails.forEach(email => {
      it(`accepts valid email: ${email}`, async () => {
        mockOnSubscribe.mockResolvedValue(undefined);
        
        renderFooter();
        const emailInput = screen.getByPlaceholderText('Enter your email');
        const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
        
        await userEvent.type(emailInput, email);
        await userEvent.click(subscribeButton);
        
        expect(mockOnSubscribe).toHaveBeenCalledWith(email);
      });
    });

    invalidEmails.forEach(email => {
      it(`rejects invalid email: ${email || 'empty'}`, async () => {
        renderFooter();
        const emailInput = screen.getByPlaceholderText('Enter your email');
        const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
        
        if (email) {
          await userEvent.type(emailInput, email);
        }
        await userEvent.click(subscribeButton);
        
        expect(mockOnSubscribe).not.toHaveBeenCalled();
        expect(screen.getByText(/Please enter/)).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels and roles', () => {
      renderFooter();
      
      // Check for proper semantic structure
      expect(screen.getByRole('contentinfo')).toBeInTheDocument(); // footer role
      expect(screen.getByRole('form')).toBeInTheDocument(); // subscription form
      expect(screen.getByRole('navigation')).toBeInTheDocument(); // quick links nav
    });

    it('supports keyboard navigation', async () => {
      renderFooter();
      const emailInput = screen.getByPlaceholderText('Enter your email');
      
      // Tab to email input
      await userEvent.tab();
      expect(emailInput).toHaveFocus();
      
      // Tab to subscribe button
      await userEvent.tab();
      expect(screen.getByRole('button', { name: /subscribe/i })).toHaveFocus();
    });
  });
});