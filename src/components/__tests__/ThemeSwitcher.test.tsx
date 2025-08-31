import React from 'react';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { render } from '../../utils/testUtils';
import ThemeSwitcher from '../ThemeSwitcher';

// Mock the themes
jest.mock('../../themes', () => ({
  themes: {
    'cosmic-matte-black': {
      id: 'cosmic-matte-black',
      name: 'Cosmic Matte Black',
      colors: { primary: '#000000' },
    },
    'blush-pink': {
      id: 'blush-pink',
      name: 'Blush Pink',
      colors: { primary: '#ff69b4' },
    },
    'velvet-noir': {
      id: 'velvet-noir',
      name: 'Velvet Noir',
      colors: { primary: '#2d1b2e' },
    },
  },
}));

describe('ThemeSwitcher', () => {
  const initialState = {
    theme: {
      currentTheme: 'cosmic-matte-black',
      availableThemes: ['cosmic-matte-black', 'blush-pink', 'velvet-noir'],
      isTransitioning: false,
    },
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('renders theme switcher with current theme', () => {
    render(<ThemeSwitcher />, { initialState });
    
    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(screen.getByText(/cosmic matte black/i)).toBeInTheDocument();
  });

  it('opens theme options when clicked', async () => {
    render(<ThemeSwitcher />, { initialState });
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText(/blush pink/i)).toBeInTheDocument();
      expect(screen.getByText(/velvet noir/i)).toBeInTheDocument();
    });
  });

  it('changes theme when option is selected', async () => {
    render(<ThemeSwitcher />, { initialState });
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    await waitFor(() => {
      const blushPinkOption = screen.getByText(/blush pink/i);
      fireEvent.click(blushPinkOption);
    });
    
    // Theme change should be reflected in the button text
    await waitFor(() => {
      expect(screen.getByText(/blush pink/i)).toBeInTheDocument();
    });
  });

  it('persists theme selection to localStorage', async () => {
    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
    
    render(<ThemeSwitcher />, { initialState });
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    await waitFor(() => {
      const velvetNoirOption = screen.getByText(/velvet noir/i);
      fireEvent.click(velvetNoirOption);
    });
    
    expect(setItemSpy).toHaveBeenCalledWith('thrift-store-theme', 'velvet-noir');
  });

  it('shows transition state', () => {
    const transitionState = {
      ...initialState,
      theme: {
        ...initialState.theme,
        isTransitioning: true,
      },
    };
    
    render(<ThemeSwitcher />, { initialState: transitionState });
    
    // Should show some loading or transition indicator
    expect(screen.getByRole('button')).toHaveAttribute('disabled');
  });

  it('handles keyboard navigation', async () => {
    render(<ThemeSwitcher />, { initialState });
    
    const button = screen.getByRole('button');
    
    // Open with Enter key
    fireEvent.keyDown(button, { key: 'Enter' });
    
    await waitFor(() => {
      expect(screen.getByText(/blush pink/i)).toBeInTheDocument();
    });
    
    // Navigate with arrow keys
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    fireEvent.keyDown(document.activeElement!, { key: 'Enter' });
    
    await waitFor(() => {
      expect(screen.getByText(/blush pink/i)).toBeInTheDocument();
    });
  });
});