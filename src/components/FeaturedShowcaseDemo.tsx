import React, { useState } from 'react';
import styled from 'styled-components';
import { ThemeProvider } from '../contexts/ThemeContext';
import { FeaturedShowcase } from './features/FeaturedShowcase';
import { ThemeSwitcher } from './ThemeSwitcher';
import { getFeaturedProducts, getSpotlightPieces, getNewArrivals } from '../data/mockProducts';
import { Product } from '../types/product';

const DemoContainer = styled.div`
  min-height: 100vh;
  background: var(--color-background);
  color: var(--color-text);
  transition: all var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const DemoHeader = styled.div`
  padding: 2rem;
  text-align: center;
  background: var(--color-surface, var(--color-secondary));
  border-bottom: 2px solid var(--color-border, var(--color-secondary));
`;

const DemoTitle = styled.h1`
  font-family: var(--font-heading);
  font-size: var(--size-3xl, 3rem);
  font-weight: var(--weight-bold, 700);
  color: var(--color-text);
  margin: 0 0 1rem 0;
`;

const DemoSubtitle = styled.p`
  font-family: var(--font-body);
  font-size: var(--size-lg, 1.125rem);
  color: var(--color-text);
  opacity: 0.8;
  margin: 0;
  font-style: italic;
`;

const DemoControls = styled.div`
  padding: 2rem;
  background: var(--color-surface, var(--color-secondary));
  border-bottom: 1px solid var(--color-border, var(--color-secondary));
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  align-items: center;
`;

const ControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
`;

const ControlLabel = styled.label`
  font-family: var(--font-body);
  font-size: var(--size-sm, 0.875rem);
  font-weight: var(--weight-medium, 500);
  color: var(--color-text);
`;

const ControlSelect = styled.select`
  padding: 0.5rem 1rem;
  border: 2px solid var(--color-border, var(--color-secondary));
  border-radius: 8px;
  background: var(--color-background);
  color: var(--color-text);
  font-family: var(--font-body);
  font-size: var(--size-sm, 0.875rem);
  cursor: pointer;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  &:hover {
    border-color: var(--color-accent);
  }
  
  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent)30;
  }
`;

const NotificationBar = styled.div<{ $show: boolean }>`
  position: fixed;
  top: ${({ $show }) => $show ? '20px' : '-100px'};
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-accent);
  color: var(--color-background);
  padding: 1rem 2rem;
  border-radius: 8px;
  font-family: var(--font-body);
  font-size: var(--size-sm, 0.875rem);
  font-weight: var(--weight-medium, 500);
  z-index: 1000;
  transition: top var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  box-shadow: 0 4px 12px var(--color-primary)40;
`;

const ShowcaseSection = styled.div`
  margin-bottom: 2rem;
`;

const StatsContainer = styled.div`
  padding: 2rem;
  background: var(--color-surface, var(--color-secondary));
  margin: 2rem;
  border-radius: 12px;
  border: 2px solid var(--color-border, var(--color-secondary));
`;

const StatsTitle = styled.h3`
  font-family: var(--font-heading);
  font-size: var(--size-xl, 1.5rem);
  font-weight: var(--weight-semibold, 600);
  color: var(--color-text);
  margin: 0 0 1rem 0;
  text-align: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const StatItem = styled.div`
  text-align: center;
  padding: 1rem;
  background: var(--color-background);
  border-radius: 8px;
  border: 1px solid var(--color-border, var(--color-secondary));
`;

const StatValue = styled.div`
  font-family: var(--font-heading);
  font-size: var(--size-2xl, 2.25rem);
  font-weight: var(--weight-bold, 700);
  color: var(--color-accent);
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-family: var(--font-body);
  font-size: var(--size-sm, 0.875rem);
  color: var(--color-text);
  opacity: 0.8;
`;

export const FeaturedShowcaseDemo: React.FC = () => {
  const [layout, setLayout] = useState<'grid' | 'carousel'>('grid');
  const [category, setCategory] = useState<'new-arrivals' | 'spotlight'>('new-arrivals');
  const [notification, setNotification] = useState<string>('');
  const [showNotification, setShowNotification] = useState(false);

  // Get products based on category
  const getProducts = () => {
    switch (category) {
      case 'new-arrivals':
        return getNewArrivals(8);
      case 'spotlight':
        return getSpotlightPieces(6);
      default:
        return getFeaturedProducts(6);
    }
  };

  const products = getProducts();

  const showNotificationMessage = (message: string) => {
    setNotification(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  const handleBuyNow = (product: Product) => {
    showNotificationMessage(`Added "${product.title}" to cart! 🛒`);
    console.log('Buy Now clicked:', product);
  };

  const handleAddToWishlist = (product: Product) => {
    showNotificationMessage(`Added "${product.title}" to wishlist! ♡`);
    console.log('Add to Wishlist clicked:', product);
  };

  const stats = {
    totalProducts: products.length,
    availableProducts: products.filter(p => p.availability === 'available').length,
    averagePrice: products.reduce((sum, p) => sum + p.price, 0) / products.length,
    categories: new Set(products.map(p => p.category)).size
  };

  return (
    <ThemeProvider>
      <DemoContainer>
        <ThemeSwitcher />
        
        <NotificationBar $show={showNotification}>
          {notification}
        </NotificationBar>
        
        <DemoHeader>
          <DemoTitle>Featured Showcase Demo</DemoTitle>
          <DemoSubtitle>
            Interactive product showcase with hover effects and smooth animations
          </DemoSubtitle>
        </DemoHeader>

        <DemoControls>
          <ControlGroup>
            <ControlLabel htmlFor="layout-select">Layout</ControlLabel>
            <ControlSelect
              id="layout-select"
              value={layout}
              onChange={(e) => setLayout(e.target.value as 'grid' | 'carousel')}
            >
              <option value="grid">Grid Layout</option>
              <option value="carousel">Carousel Layout</option>
            </ControlSelect>
          </ControlGroup>

          <ControlGroup>
            <ControlLabel htmlFor="category-select">Category</ControlLabel>
            <ControlSelect
              id="category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as 'new-arrivals' | 'spotlight')}
            >
              <option value="new-arrivals">New Arrivals</option>
              <option value="spotlight">Spotlight Pieces</option>
            </ControlSelect>
          </ControlGroup>
        </DemoControls>

        <ShowcaseSection>
          <FeaturedShowcase
            items={products}
            layout={layout}
            category={category}
            onBuyNow={handleBuyNow}
            onAddToWishlist={handleAddToWishlist}
          />
        </ShowcaseSection>

        <StatsContainer>
          <StatsTitle>Showcase Statistics</StatsTitle>
          <StatsGrid>
            <StatItem>
              <StatValue>{stats.totalProducts}</StatValue>
              <StatLabel>Total Products</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>{stats.availableProducts}</StatValue>
              <StatLabel>Available Items</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>${Math.round(stats.averagePrice)}</StatValue>
              <StatLabel>Average Price</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>{stats.categories}</StatValue>
              <StatLabel>Categories</StatLabel>
            </StatItem>
          </StatsGrid>
        </StatsContainer>
      </DemoContainer>
    </ThemeProvider>
  );
};

export default FeaturedShowcaseDemo;