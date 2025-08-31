import React from 'react';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { render, mockProducts } from '../../utils/testUtils';
import FeaturedShowcase from '../features/FeaturedShowcase';

describe('FeaturedShowcase', () => {
  const initialState = {
    cart: {
      items: [],
      total: 0,
      itemCount: 0,
      isOpen: false,
      loading: false,
      error: null,
    },
    user: {
      wishlist: [],
      preferences: {},
      isAuthenticated: false,
      loading: false,
      error: null,
    },
    ui: {
      notifications: [],
      modals: {},
      isMobileMenuOpen: false,
      isLoading: false,
    },
  };

  it('renders featured products', () => {
    render(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    expect(screen.getByText('Vintage Leather Jacket')).toBeInTheDocument();
    expect(screen.getByText('Silk Scarf')).toBeInTheDocument();
    expect(screen.getByText('Vintage Dress')).toBeInTheDocument();
  });

  it('displays product prices correctly', () => {
    render(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    expect(screen.getByText('$89.99')).toBeInTheDocument();
    expect(screen.getByText('$25.99')).toBeInTheDocument();
    expect(screen.getByText('$65.00')).toBeInTheDocument();
  });

  it('shows hover effects on product cards', async () => {
    render(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    const productCard = screen.getByText('Vintage Leather Jacket').closest('[data-testid="product-card"]');
    
    if (productCard) {
      fireEvent.mouseEnter(productCard);
      
      await waitFor(() => {
        expect(screen.getByText('Buy Now')).toBeVisible();
        expect(screen.getByText('Add to Wishlist')).toBeVisible();
      });
    }
  });

  it('adds product to cart when Buy Now is clicked', async () => {
    render(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    const productCard = screen.getByText('Vintage Leather Jacket').closest('[data-testid="product-card"]');
    
    if (productCard) {
      fireEvent.mouseEnter(productCard);
      
      await waitFor(() => {
        const buyButton = screen.getByText('Buy Now');
        fireEvent.click(buyButton);
      });
      
      // Should show success notification
      await waitFor(() => {
        expect(screen.getByText(/added to cart/i)).toBeInTheDocument();
      });
    }
  });

  it('adds product to wishlist when wishlist button is clicked', async () => {
    render(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    const productCard = screen.getByText('Vintage Leather Jacket').closest('[data-testid="product-card"]');
    
    if (productCard) {
      fireEvent.mouseEnter(productCard);
      
      await waitFor(() => {
        const wishlistButton = screen.getByText('Add to Wishlist');
        fireEvent.click(wishlistButton);
      });
      
      // Should show success notification
      await waitFor(() => {
        expect(screen.getByText(/added to wishlist/i)).toBeInTheDocument();
      });
    }
  });

  it('switches between grid and carousel layouts', () => {
    const { rerender } = render(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    expect(screen.getByTestId('grid-layout')).toBeInTheDocument();
    
    rerender(
      <FeaturedShowcase 
        items={mockProducts} 
        layout="carousel" 
        category="new-arrivals" 
      />
    );
    
    expect(screen.getByTestId('carousel-layout')).toBeInTheDocument();
  });

  it('handles empty product list', () => {
    render(
      <FeaturedShowcase 
        items={[]} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState }
    );
    
    expect(screen.getByText(/no products available/i)).toBeInTheDocument();
  });

  it('shows loading state', () => {
    const loadingState = {
      ...initialState,
      ui: {
        ...initialState.ui,
        isLoading: true,
      },
    };
    
    render(
      <FeaturedShowcase 
        items={[]} 
        layout="grid" 
        category="new-arrivals" 
      />, 
      { initialState: loadingState }
    );
    
    expect(screen.getByTestId('skeleton-loader')).toBeInTheDocument();
  });
});