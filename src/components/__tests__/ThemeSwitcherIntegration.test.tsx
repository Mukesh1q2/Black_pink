import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ThemeSwitcher } from '../ThemeSwitcher';
import * as themeStorage from '../utils/themeStorage';

// Mock theme storage
jest.mock('../utils/themeStorage', () => ({
  saveTheme: jest.fn(),
  loadTheme: jest.fn(() => null),
  updateThemeUsage: jest.fn(),
  addToThemeHistory: jest.fn()
}));

// Mock ThemePreview component
jest.mock('../ThemePreview', () => ({
  ThemePreview: ({ theme, isVisible }: any) => 
    isVisible && theme ? (
      <div data-testid="theme-preview" data-theme={theme.id}>
        {theme.name} Preview
      </div>
    ) : null
}));

describe('ThemeSwitcher Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('integrates with ThemeProvider and changes themes', async () => {
    render(
      <ThemeProvider defaultTheme="cosmic-matte-black">
        <ThemeSwitcher />
      </ThemeProvider>
    );

    // Initially shows cosmic matte black theme
    expect(screen.getByText('Cosmic Matte Black')).toBeInTheDocument();

    // Open theme switcher
    const toggle = screen.getByRole('button', { name: /theme switcher/i });
    fireEvent.click(toggle);

    // Select blush pink theme
    const blushPinkOption = screen.getByRole('option', { name: /blush pink/i });
    fireEvent.click(blushPinkOption);

    // Verify theme storage functions are called
    expect(themeStorage.saveTheme).toHaveBeenCalledWith('blush-pink');
    expect(themeStorage.addToThemeHistory).toHaveBeenCalled();

    // Wait for theme transition
    await waitFor(() => {
      expect(screen.getByText('Blush Pink')).toBeInTheDocument();
    });
  });

  it('persists theme selection across component remounts', () => {
    // Mock loadTheme to return a saved theme
    (themeStorage.loadTheme as jest.Mock).mockReturnValue('velvet-noir');

    const { unmount } = render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );

    expect(screen.getByText('Velvet Noir')).toBeInTheDocument();

    unmount();

    // Remount component
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );

    // Should still show the persisted theme
    expect(screen.getByText('Velvet Noir')).toBeInTheDocument();
  });

  it('handles theme transitions with loading states', async () => {
    render(
      <ThemeProvider defaultTheme="cosmic-matte-black">
        <ThemeSwitcher />
      </ThemeProvider>
    );

    const toggle = screen.getByRole('button', { name: /theme switcher/i });
    fireEvent.click(toggle);

    const velvetNoirOption = screen.getByRole('option', { name: /velvet noir/i });
    fireEvent.click(velvetNoirOption);

    // During transition, should show loading state
    expect(screen.getByText('Switching Theme...')).toBeInTheDocument();
    expect(screen.getByText('Applying theme...')).toBeInTheDocument();

    // Wait for transition to complete
    await waitFor(() => {
      expect(screen.queryByText('Switching Theme...')).not.toBeInTheDocument();
    }, { timeout: 1000 });
  });

  it('applies CSS custom properties for smooth transitions', async () => {
    render(
      <ThemeProvider defaultTheme="cosmic-matte-black">
        <ThemeSwitcher />
      </ThemeProvider>
    );

    // Check that CSS custom properties are set
    const root = document.documentElement;
    expect(root.style.getPropertyValue('--color-primary')).toBeTruthy();
    expect(root.style.getPropertyValue('--color-accent')).toBeTruthy();

    // Change theme
    const toggle = screen.getByRole('button', { name: /theme switcher/i });
    fireEvent.click(toggle);

    const blushPinkOption = screen.getByRole('option', { name: /blush pink/i });
    fireEvent.click(blushPinkOption);

    // Wait for theme change
    await waitFor(() => {
      expect(screen.getByText('Blush Pink')).toBeInTheDocument();
    });

    // CSS properties should be updated
    expect(root.style.getPropertyValue('--color-primary')).toBe('#ff69b4');
  });

  it('shows theme preview on hover', async () => {
    render(
      <ThemeProvider defaultTheme="cosmic-matte-black">
        <ThemeSwitcher />
      </ThemeProvider>
    );

    const toggle = screen.getByRole('button', { name: /theme switcher/i });
    fireEvent.click(toggle);

    const blushPinkOption = screen.getByRole('option', { name: /blush pink/i });
    fireEvent.mouseEnter(blushPinkOption);

    // Wait for hover delay
    await waitFor(() => {
      expect(screen.getByTestId('theme-preview')).toBeInTheDocument();
    }, { timeout: 1500 });

    expect(screen.getByTestId('theme-preview')).toHaveAttribute('data-theme', 'blush-pink');
  });

  it('handles multiple rapid theme changes gracefully', async () => {
    render(
      <ThemeProvider defaultTheme="cosmic-matte-black">
        <ThemeSwitcher />
      </ThemeProvider>
    );

    const toggle = screen.getByRole('button', { name: /theme switcher/i });
    
    // Rapidly change themes
    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole('option', { name: /blush pink/i }));
    
    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole('option', { name: /velvet noir/i }));
    
    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole('option', { name: /cosmic matte black/i }));

    // Should handle rapid changes without errors
    await waitFor(() => {
      expect(screen.getByText('Cosmic Matte Black')).toBeInTheDocument();
    });

    // Storage functions should be called for each change
    expect(themeStorage.saveTheme).toHaveBeenCalledTimes(3);
  });
});