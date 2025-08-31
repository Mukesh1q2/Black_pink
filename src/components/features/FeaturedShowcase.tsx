import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { useTheme } from '../../contexts/ThemeContext';
import { useResponsive } from '../../hooks/useResponsive';
import { ResponsiveCarousel } from '../ui/ResponsiveCarousel';
import { ResponsiveGrid } from '../ui/ResponsiveGrid';
import { ResponsiveContainer } from '../ui/ResponsiveContainer';
import { LazyImage } from '../ui/LazyImage';
import { media } from '../../utils/responsive';
import { TryOnButton } from './VirtualTryOn';

interface FeaturedShowcaseProps {
  items: Product[];
  layout?: 'carousel' | 'grid';
  category?: 'new-arrivals' | 'spotlight';
  title?: string;
  className?: string;
  onBuyNow?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

// Animation keyframes
const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
`;

// Styled Components
const ShowcaseContainer = styled.section`
  width: 100%;
  padding: 4rem 2rem;
  background: var(--color-background);
  transition: background-color var(--duration-theme, 0.5s) var(--easing-theme, ease);
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 3rem 1.5rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 2rem 1rem;
  }
`;

const ShowcaseHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 2rem;
  }
`;

const ShowcaseTitle = styled.h2`
  font-family: var(--font-heading);
  font-size: var(--size-3xl, 3rem);
  font-weight: var(--weight-bold, 700);
  color: var(--color-text);
  margin: 0 0 1rem 0;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: var(--size-2xl, 2.25rem);
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: var(--size-xl, 1.5rem);
  }
`;

const ShowcaseSubtitle = styled.p`
  font-family: var(--font-body);
  font-size: var(--size-lg, 1.125rem);
  color: var(--color-text);
  opacity: 0.8;
  margin: 0;
  font-style: italic;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: var(--size-base, 1rem);
  }
`;

const ProductGridContainer = styled.div`
  width: 100%;
`;

const ProductCard = styled(motion.div)`
  position: relative;
  background: var(--color-surface, var(--color-secondary));
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  border: 2px solid transparent;
  scroll-snap-align: start;
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px var(--color-primary)20;
    border-color: var(--color-accent);
  }
  
  &:focus-within {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent)30;
  }
`;

const ProductImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
  background: var(--color-background);
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 250px;
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  ${ProductCard}:hover & {
    transform: scale(1.1);
  }
`;

const ProductImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    var(--color-surface, var(--color-secondary)) 0%,
    var(--color-border, var(--color-secondary)) 50%,
    var(--color-surface, var(--color-secondary)) 100%
  );
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text);
  opacity: 0.5;
  font-size: var(--size-sm, 0.875rem);
`;

const ProductOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 50%,
    rgba(0, 0, 0, 0.8) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.5rem;
  opacity: 0;
  transition: opacity var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  ${ProductCard}:hover & {
    opacity: 1;
  }
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
  background: var(--color-surface, var(--color-secondary));
  transition: background-color var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const ProductTitle = styled.h3`
  font-family: var(--font-heading);
  font-size: var(--size-lg, 1.125rem);
  font-weight: var(--weight-semibold, 600);
  color: var(--color-text);
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const ProductPrice = styled.div`
  font-family: var(--font-body);
  font-size: var(--size-xl, 1.5rem);
  font-weight: var(--weight-bold, 700);
  color: var(--color-accent);
  margin-bottom: 1rem;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const ProductDescription = styled.p`
  font-family: var(--font-body);
  font-size: var(--size-sm, 0.875rem);
  color: var(--color-text);
  opacity: 0.8;
  margin: 0 0 1rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const ProductActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: auto;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const ActionButton = styled(motion.button)<{ $variant: 'primary' | 'secondary' }>`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 2px solid ${({ $variant }) => 
    $variant === 'primary' ? 'var(--color-accent)' : 'var(--color-border, var(--color-secondary))'};
  background: ${({ $variant }) => 
    $variant === 'primary' ? 'var(--color-accent)' : 'transparent'};
  color: ${({ $variant }) => 
    $variant === 'primary' ? 'var(--color-background)' : 'var(--color-text)'};
  border-radius: 8px;
  font-family: var(--font-body);
  font-size: var(--size-sm, 0.875rem);
  font-weight: var(--weight-medium, 500);
  cursor: pointer;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${({ $variant }) => 
      $variant === 'primary' ? 'var(--color-accent)40' : 'var(--color-primary)20'};
    ${({ $variant }) => $variant === 'secondary' && `
      background: var(--color-accent);
      color: var(--color-background);
    `}
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px var(--color-accent)30;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0.5rem 0.75rem;
    font-size: var(--size-xs, 0.75rem);
  }
`;

const AvailabilityBadge = styled.div<{ $status: string }>`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: var(--size-xs, 0.75rem);
  font-weight: var(--weight-medium, 500);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 2;
  
  ${({ $status }) => {
    switch ($status) {
      case 'available':
        return `
          background: rgba(34, 197, 94, 0.9);
          color: white;
        `;
      case 'sold':
        return `
          background: rgba(239, 68, 68, 0.9);
          color: white;
        `;
      case 'reserved':
        return `
          background: rgba(245, 158, 11, 0.9);
          color: white;
        `;
      default:
        return `
          background: var(--color-surface, var(--color-secondary));
          color: var(--color-text);
        `;
    }
  }}
`;

const LoadingState = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  color: var(--color-text);
  font-size: var(--size-lg, 1.125rem);
  animation: ${pulse} 2s infinite;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: var(--color-text);
  opacity: 0.6;
  
  h3 {
    font-family: var(--font-heading);
    font-size: var(--size-xl, 1.5rem);
    margin-bottom: 1rem;
  }
  
  p {
    font-family: var(--font-body);
    font-size: var(--size-base, 1rem);
  }
`;

export const FeaturedShowcase: React.FC<FeaturedShowcaseProps> = ({
  items,
  layout = 'grid',
  category = 'new-arrivals',
  title,
  className,
  onBuyNow,
  onAddToWishlist
}) => {
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());
  const { currentTheme } = useTheme();
  const { isMobile, isTablet } = useResponsive();

  const defaultTitles = {
    'new-arrivals': 'New Arrivals',
    'spotlight': 'Spotlight Pieces'
  };

  const defaultSubtitles = {
    'new-arrivals': 'Fresh finds with soul and story',
    'spotlight': 'Curated treasures that steal the show'
  };

  const displayTitle = title || defaultTitles[category];
  const displaySubtitle = defaultSubtitles[category];

  useEffect(() => {
    // Preload images
    items.forEach(item => {
      if (item.images.length > 0) {
        const primaryImage = item.images.find(img => img.isPrimary) || item.images[0];
        setLoadingImages(prev => new Set(prev).add(item.id));
        
        const img = new Image();
        img.onload = () => {
          setLoadingImages(prev => {
            const newSet = new Set(prev);
            newSet.delete(item.id);
            return newSet;
          });
        };
        img.onerror = () => {
          setLoadingImages(prev => {
            const newSet = new Set(prev);
            newSet.delete(item.id);
            return newSet;
          });
          setImageErrors(prev => new Set(prev).add(item.id));
        };
        img.src = primaryImage.url;
      }
    });
  }, [items]);

  const handleBuyNow = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation();
    if (product.availability === 'available' && onBuyNow) {
      onBuyNow(product);
    }
  };

  const handleAddToWishlist = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation();
    if (onAddToWishlist) {
      onAddToWishlist(product);
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <ShowcaseContainer className={className}>
        <EmptyState>
          <h3>No items available</h3>
          <p>Check back soon for new arrivals and spotlight pieces.</p>
        </EmptyState>
      </ShowcaseContainer>
    );
  }

  // Create product cards
  const productCards = items.map((product, index) => {
    const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];
    const isLoading = loadingImages.has(product.id);
    const hasError = imageErrors.has(product.id);

    return (
      <ProductCard
        key={product.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        whileHover={{ y: -8 }}
        role="article"
        aria-label={`Product: ${product.title}`}
      >
        <AvailabilityBadge $status={product.availability}>
          {product.availability}
        </AvailabilityBadge>

        <ProductImageContainer>
          <LazyImage
            src={primaryImage.url}
            alt={primaryImage.altText}
            aspectRatio={4/3}
            placeholder="Loading product..."
            onLoad={() => {
              setLoadingImages(prev => {
                const newSet = new Set(prev);
                newSet.delete(product.id);
                return newSet;
              });
            }}
            onError={() => {
              setLoadingImages(prev => {
                const newSet = new Set(prev);
                newSet.delete(product.id);
                return newSet;
              });
              setImageErrors(prev => new Set(prev).add(product.id));
            }}
          />

          <ProductOverlay
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ProductActions>
              <TryOnButton 
                product={product} 
                variant="compact"
                style={{ alignSelf: 'center', marginBottom: '0.5rem' }}
              />
              <ActionRow>
                <ActionButton
                  $variant="primary"
                  onClick={(e) => handleBuyNow(product, e)}
                  disabled={product.availability !== 'available'}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Buy ${product.title}`}
                >
                  {product.availability === 'available' ? 'Buy Now' : 'Unavailable'}
                </ActionButton>
                <ActionButton
                  $variant="secondary"
                  onClick={(e) => handleAddToWishlist(product, e)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Add ${product.title} to wishlist`}
                >
                  ♡ Wishlist
                </ActionButton>
              </ActionRow>
            </ProductActions>
          </ProductOverlay>
        </ProductImageContainer>

        <ProductInfo>
          <ProductTitle>{product.title}</ProductTitle>
          <ProductPrice>{formatPrice(product.price)}</ProductPrice>
          <ProductDescription>{product.description}</ProductDescription>
        </ProductInfo>
      </ProductCard>
    );
  });

  return (
    <ShowcaseContainer className={className}>
      <ResponsiveContainer>
        <ShowcaseHeader>
          <ShowcaseTitle>{displayTitle}</ShowcaseTitle>
          <ShowcaseSubtitle>{displaySubtitle}</ShowcaseSubtitle>
        </ShowcaseHeader>

        <ProductGridContainer>
          {layout === 'carousel' || isMobile ? (
            <ResponsiveCarousel
              autoPlay={true}
              autoPlayInterval={6000}
              showDots={true}
              showArrows={!isMobile}
              infinite={true}
              itemsPerView={{
                mobile: 1,
                tablet: 2,
                desktop: 3,
                largeDesktop: 4
              }}
              gap="1.5rem"
            >
              {productCards}
            </ResponsiveCarousel>
          ) : (
            <ResponsiveGrid
              columns={{
                mobile: 1,
                tablet: 2,
                desktop: 3,
                largeDesktop: 4
              }}
              gap="responsive"
              minItemWidth="280px"
            >
              <AnimatePresence>
                {productCards}
              </AnimatePresence>
            </ResponsiveGrid>
          )}
        </ProductGridContainer>
      </ResponsiveContainer>
    </ShowcaseContainer>
  );
};

export default FeaturedShowcase;