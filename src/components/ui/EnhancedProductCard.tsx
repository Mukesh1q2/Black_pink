import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { LazyImage } from './LazyImage';
import { GlowContainer, HoverLiftCard, InteractiveIcon } from './AnimationEffects';

interface EnhancedProductCardProps {
  product: Product;
  onBuyNow?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  className?: string;
  priority?: boolean;
}

const CardContainer = styled(HoverLiftCard)`
  position: relative;
  background: var(--color-surface, var(--color-secondary));
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  scroll-snap-align: start;
  
  &:hover {
    border-color: var(--color-accent);
  }
  
  &:focus-within {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent)30;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
  background: var(--color-background);
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 250px;
  }
`;

const ImageOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 40%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.5rem;
  opacity: 0;
  transition: opacity var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
`;

const QuickActions = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  opacity: 0;
  transform: translateX(20px);
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  ${CardContainer}:hover & {
    opacity: 1;
    transform: translateX(0);
  }
`;

const QuickActionButton = styled(motion.button)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--color-background)90;
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  &:hover {
    background: var(--color-accent);
    color: var(--color-background);
    transform: scale(1.1);
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px var(--color-accent)50;
  }
`;

const AvailabilityBadge = styled(motion.div)<{ $status: string }>`
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: var(--size-xs, 0.75rem);
  font-weight: var(--weight-medium, 500);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 2;
  backdrop-filter: blur(10px);
  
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
          background: var(--color-surface, var(--color-secondary))90;
          color: var(--color-text);
        `;
    }
  }}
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
  
  ${CardContainer}:hover & {
    color: var(--color-accent);
  }
`;

const ProductPrice = styled(motion.div)`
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

const ProductTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const ProductTag = styled.span`
  padding: 0.25rem 0.5rem;
  background: var(--color-accent)20;
  color: var(--color-accent);
  border-radius: 12px;
  font-size: var(--size-xs, 0.75rem);
  font-weight: var(--weight-medium, 500);
`;

const ProductActions = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: auto;
`;

const ActionButton = styled(GlowContainer).attrs({ as: motion.button })<{ 
  $variant: 'primary' | 'secondary' 
}>`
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
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }
  
  &:active::before {
    width: 300px;
    height: 300px;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0.5rem 0.75rem;
    font-size: var(--size-xs, 0.75rem);
  }
`;

const WishlistIcon = styled(InteractiveIcon)<{ $isWishlisted?: boolean }>`
  color: ${({ $isWishlisted }) => 
    $isWishlisted ? 'var(--color-accent)' : 'var(--color-text)'};
  font-size: 1.2rem;
  
  &:hover {
    color: var(--color-accent);
  }
`;

export const EnhancedProductCard: React.FC<EnhancedProductCardProps> = ({
  product,
  onBuyNow,
  onAddToWishlist,
  onQuickView,
  className,
  priority = false
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];

  const handleBuyNow = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (product.availability === 'available' && onBuyNow) {
      onBuyNow(product);
    }
  };

  const handleAddToWishlist = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsWishlisted(!isWishlisted);
    if (onAddToWishlist) {
      onAddToWishlist(product);
    }
  };

  const handleQuickView = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <CardContainer
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -8 }}
      role="article"
      aria-label={`Product: ${product.title}`}
    >
      <ImageContainer>
        <AvailabilityBadge
          $status={product.availability}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {product.availability}
        </AvailabilityBadge>

        <QuickActions>
          <QuickActionButton
            onClick={handleQuickView}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Quick view"
          >
            👁️
          </QuickActionButton>
          <QuickActionButton
            onClick={handleAddToWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Add to wishlist"
          >
            <WishlistIcon $isWishlisted={isWishlisted}>
              {isWishlisted ? '♥' : '♡'}
            </WishlistIcon>
          </QuickActionButton>
        </QuickActions>

        <LazyImage
          src={primaryImage.url}
          alt={primaryImage.altText}
          aspectRatio={4/3}
          priority={priority}
          onLoad={() => setImageLoaded(true)}
        />

        <ImageOverlay
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ProductActions>
            <ActionButton
              $variant="primary"
              $intensity="medium"
              onClick={handleBuyNow}
              disabled={product.availability !== 'available'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Buy ${product.title}`}
            >
              {product.availability === 'available' ? 'Buy Now' : 'Unavailable'}
            </ActionButton>
          </ProductActions>
        </ImageOverlay>
      </ImageContainer>

      <ProductInfo>
        <ProductTitle>{product.title}</ProductTitle>
        
        <ProductPrice
          initial={{ opacity: 0 }}
          animate={{ opacity: imageLoaded ? 1 : 0 }}
          transition={{ delay: 0.1 }}
        >
          {formatPrice(product.price)}
        </ProductPrice>
        
        <ProductDescription>{product.description}</ProductDescription>
        
        {product.tags && product.tags.length > 0 && (
          <ProductTags>
            {product.tags.slice(0, 3).map((tag, index) => (
              <ProductTag key={tag}>
                {tag}
              </ProductTag>
            ))}
          </ProductTags>
        )}

        <ProductActions>
          <ActionButton
            $variant="primary"
            $intensity="subtle"
            onClick={handleBuyNow}
            disabled={product.availability !== 'available'}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Buy ${product.title}`}
          >
            {product.availability === 'available' ? 'Buy Now' : 'Unavailable'}
          </ActionButton>
          <ActionButton
            $variant="secondary"
            $intensity="subtle"
            onClick={handleAddToWishlist}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Add ${product.title} to wishlist`}
          >
            ♡ Wishlist
          </ActionButton>
        </ProductActions>
      </ProductInfo>
    </CardContainer>
  );
};

export default EnhancedProductCard;