import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { 
  focusManagement, 
  keyboardNavigation, 
  colorContrast,
  reducedMotion 
} from '../../utils/accessibility';

// Extend Jest matchers
expect.extend(toHaveNoViolations);

// Mock component for testing accessibility features
const AccessibleModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ 
  isOpen, 
  onClose 
}) => {
  const modalRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (isOpen && modalRef.current) {
      const cleanup = focusManagement.trapFocus(modalRef.current);
      return cleanup;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      data-testid="modal"
    >
      <h2 id="modal-title">Test Modal</h2>
      <button onClick={onClose}>Close</button>
      <button>Action Button</button>
    </div>
  );
};

const AccessibleList: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const items = ['Item 1', 'Item 2', 'Item 3'];
  const itemRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    keyboardNavigation.handleArrowKeys(
      event.nativeEvent,
      itemRefs.current.filter(Boolean) as HTMLElement[],
      selectedIndex,
      setSelectedIndex
    );
  };

  return (
    <div role="listbox" onKeyDown={handleKeyDown} data-testid="listbox">
      {items.map((item, index) => (
        <button
          key={item}
          ref={el => itemRefs.current[index] = el}
          role="option"
          aria-selected={index === selectedIndex}
          onClick={() => setSelectedIndex(index)}
          data-testid={`list-item-${index}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

describe('Accessibility Tests', () => {
  describe('Axe Accessibility Tests', () => {
    it('should not have accessibility violations in modal', async () => {
      const { container } = render(
        <AccessibleModal isOpen={true} onClose={() => {}} />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should not have accessibility violations in list', async () => {
      const { container } = render(<AccessibleList />);
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('Focus Management', () => {
    it('should trap focus within modal', () => {
      render(<AccessibleModal isOpen={true} onClose={() => {}} />);
      
      const modal = screen.getByTestId('modal');
      const buttons = modal.querySelectorAll('button');
      const firstButton = buttons[0] as HTMLElement;
      const lastButton = buttons[buttons.length - 1] as HTMLElement;

      // Focus should start on first button
      expect(document.activeElement).toBe(firstButton);

      // Tab from last button should cycle to first
      lastButton.focus();
      fireEvent.keyDown(lastButton, { key: 'Tab' });
      expect(document.activeElement).toBe(firstButton);

      // Shift+Tab from first button should cycle to last
      fireEvent.keyDown(firstButton, { key: 'Tab', shiftKey: true });
      expect(document.activeElement).toBe(lastButton);
    });

    it('should save and restore focus', () => {
      const TestComponent = () => {
        const [showModal, setShowModal] = React.useState(false);
        const restoreFocus = React.useRef<(() => void) | null>(null);

        const openModal = () => {
          restoreFocus.current = focusManagement.saveFocus();
          setShowModal(true);
        };

        const closeModal = () => {
          setShowModal(false);
          restoreFocus.current?.();
        };

        return (
          <>
            <button onClick={openModal} data-testid="open-button">
              Open Modal
            </button>
            <AccessibleModal isOpen={showModal} onClose={closeModal} />
          </>
        );
      };

      render(<TestComponent />);
      
      const openButton = screen.getByTestId('open-button');
      openButton.focus();
      
      // Open modal
      fireEvent.click(openButton);
      expect(screen.getByTestId('modal')).toBeInTheDocument();
      
      // Close modal
      const closeButton = screen.getByText('Close');
      fireEvent.click(closeButton);
      
      // Focus should be restored to open button
      expect(document.activeElement).toBe(openButton);
    });
  });

  describe('Keyboard Navigation', () => {
    it('should handle arrow key navigation', () => {
      render(<AccessibleList />);
      
      const listbox = screen.getByTestId('listbox');
      const firstItem = screen.getByTestId('list-item-0');
      const secondItem = screen.getByTestId('list-item-1');
      const thirdItem = screen.getByTestId('list-item-2');

      firstItem.focus();

      // Arrow down should move to next item
      fireEvent.keyDown(listbox, { key: 'ArrowDown' });
      expect(document.activeElement).toBe(secondItem);

      // Arrow up should move to previous item
      fireEvent.keyDown(listbox, { key: 'ArrowUp' });
      expect(document.activeElement).toBe(firstItem);

      // End key should move to last item
      fireEvent.keyDown(listbox, { key: 'End' });
      expect(document.activeElement).toBe(thirdItem);

      // Home key should move to first item
      fireEvent.keyDown(listbox, { key: 'Home' });
      expect(document.activeElement).toBe(firstItem);
    });

    it('should handle Enter and Space key activation', () => {
      const mockCallback = jest.fn();
      
      const TestButton: React.FC = () => {
        const handleKeyDown = (event: React.KeyboardEvent) => {
          keyboardNavigation.handleActivation(event.nativeEvent, mockCallback);
        };

        return (
          <button onKeyDown={handleKeyDown} data-testid="test-button">
            Test Button
          </button>
        );
      };

      render(<TestButton />);
      
      const button = screen.getByTestId('test-button');

      // Enter key should trigger callback
      fireEvent.keyDown(button, { key: 'Enter' });
      expect(mockCallback).toHaveBeenCalledTimes(1);

      // Space key should trigger callback
      fireEvent.keyDown(button, { key: ' ' });
      expect(mockCallback).toHaveBeenCalledTimes(2);

      // Other keys should not trigger callback
      fireEvent.keyDown(button, { key: 'a' });
      expect(mockCallback).toHaveBeenCalledTimes(2);
    });
  });

  describe('Color Contrast', () => {
    it('should calculate luminance correctly', () => {
      // Test with known values
      const whiteLuminance = colorContrast.getLuminance(255, 255, 255);
      const blackLuminance = colorContrast.getLuminance(0, 0, 0);
      
      expect(whiteLuminance).toBeCloseTo(1, 2);
      expect(blackLuminance).toBeCloseTo(0, 2);
    });

    it('should calculate contrast ratio correctly', () => {
      const white: [number, number, number] = [255, 255, 255];
      const black: [number, number, number] = [0, 0, 0];
      
      const ratio = colorContrast.getContrastRatio(white, black);
      expect(ratio).toBeCloseTo(21, 0); // Maximum contrast ratio
    });

    it('should check WCAG AA compliance', () => {
      const white: [number, number, number] = [255, 255, 255];
      const black: [number, number, number] = [0, 0, 0];
      const gray: [number, number, number] = [128, 128, 128];
      
      expect(colorContrast.meetsWCAGAA(black, white)).toBe(true);
      expect(colorContrast.meetsWCAGAA(gray, white)).toBe(false);
    });

    it('should check WCAG AAA compliance', () => {
      const white: [number, number, number] = [255, 255, 255];
      const black: [number, number, number] = [0, 0, 0];
      const darkGray: [number, number, number] = [64, 64, 64];
      
      expect(colorContrast.meetsWCAGAAA(black, white)).toBe(true);
      expect(colorContrast.meetsWCAGAAA(darkGray, white)).toBe(false);
    });
  });

  describe('Reduced Motion', () => {
    it('should detect reduced motion preference', () => {
      // Mock matchMedia
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        })),
      });

      expect(reducedMotion.prefersReducedMotion()).toBe(true);
    });

    it('should return appropriate animation duration', () => {
      // Mock reduced motion preference
      jest.spyOn(reducedMotion, 'prefersReducedMotion').mockReturnValue(true);
      
      expect(reducedMotion.getAnimationDuration(300)).toBe(0);
      
      // Mock normal motion preference
      jest.spyOn(reducedMotion, 'prefersReducedMotion').mockReturnValue(false);
      
      expect(reducedMotion.getAnimationDuration(300)).toBe(300);
    });
  });

  describe('ARIA Labels and Roles', () => {
    it('should have proper ARIA labels on interactive elements', () => {
      const TestComponent = () => (
        <div>
          <button aria-label="Close dialog" data-testid="close-button">
            ×
          </button>
          <input 
            type="text" 
            aria-label="Search products" 
            data-testid="search-input"
          />
          <div role="alert" data-testid="error-message">
            Error occurred
          </div>
        </div>
      );

      render(<TestComponent />);
      
      expect(screen.getByTestId('close-button')).toHaveAttribute('aria-label', 'Close dialog');
      expect(screen.getByTestId('search-input')).toHaveAttribute('aria-label', 'Search products');
      expect(screen.getByTestId('error-message')).toHaveAttribute('role', 'alert');
    });
  });
});