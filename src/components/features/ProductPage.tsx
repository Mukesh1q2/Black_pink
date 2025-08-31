import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { Product } from '../../types/product';
import { TryOnButton } from './VirtualTryOn';
import { useCart, useWishlist } from '../../store';

const cosmicGlow = keyframes`
  0% {
    box-shadow: 0 0 20px rgba(255, 105, 180, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(255, 105, 180, 0.6);
  }
  100% {
    box-shadow: 0 0 20px rgba(255, 105, 180, 0.3);
  }
`;

const ProductPageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1rem;
  }
`;

const ImageSection = styled.div`
  position: sticky;
  top: 2rem;
`;

const MainImage = styled.img`
  width: 100%;
  height: 600px;
  object-fit: cover;
  border-radius: 20px;
  border: 2px solid ${props => props.theme.colors.accent};
  animation: ${cosmicGlow} 3s infinite;
  
  @media (max-width: 768px) {
    height: 400px;
  }
`;

const ThumbnailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const Thumbnail = styled.img<{ $active: boolean }>`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
  cursor: pointer;
  border: 2px solid ${props => props.$active ? props.theme.colors.accent : 'transparent'};
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${props => props.theme.colors.accent};
    transform: scale(1.05);
  }
`;

const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const ProductHeader = styled.div``;

const ProductTitle = styled.h1`
  font-family: ${props => props.theme.typography.headingFont};
  font-size: 2.5rem;
  color: ${props => props.theme.colors.text};
  margin: 0 0 1rem 0;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ProductPrice = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.theme.colors.accent};
  margin-bottom: 1rem;
`;

const AvailabilityStatus = styled.div<{ $status: string }>`
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  ${({ $status }) => {
    switch ($status) {
      case 'available':
        return `
          background: rgba(34, 197, 94, 0.2);
          color: #22c55e;
          border: 1px solid #22c55e;
        `;
      case 'sold':
        return `
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
          border: 1px solid #ef4444;
        `;
      case 'reserved':
        return `
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
          border: 1px solid #f59e0b;
        `;
      default:
        return `
          background: rgba(156, 163, 175, 0.2);
          color: #9ca3af;
          border: 1px solid #9ca3af;
        `;
    }
  }}
`;

const ProductDescription = styled.div`
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.text};
  opacity: 0.9;
`;

const ProductTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Tag = styled.span`
  background: rgba(255, 105, 180, 0.1);
  color: ${props => props.theme.colors.accent};
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.875rem;
  border: 1px solid rgba(255, 105, 180, 0.3);
`;

const ActionSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;
  background: rgba(255, 105, 180, 0.05);
  border-radius: 20px;
  border: 1px solid rgba(255, 105, 180, 0.2);
`;

const TryOnSection = styled.div`
  text-align: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(255, 105, 180, 0.1) 0%, rgba(45, 27, 46, 0.1) 100%);
  border-radius: 15px;
  border: 2px solid rgba(255, 105, 180, 0.3);
  margin-bottom: 1rem;
`;

const TryOnTitle = styled.h3`
  font-family: ${props => props.theme.typography.headingFont};
  font-size: 1.5rem;
  color: ${props => props.theme.colors.text};
  margin: 0 0 0.5rem 0;
`;

const TryOnSubtitle = styled.p`
  color: ${props => props.theme.colors.text};
  opacity: 0.8;
  margin: 0 0 1.5rem 0;
  font-style: italic;
`;

const ActionButton = styled(motion.button)<{ $variant: 'primary' | 'secondary' }>`
  padding: 1rem 2rem;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.$variant === 'primary' ? `
    background: linear-gradient(135deg, ${props.theme.colors.accent} 0%, #ff1493 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(255, 105, 180, 0.4);
    }
  ` : `
    background: transparent;
    color: ${props.theme.colors.text};
    border: 2px solid ${props.theme.colors.accent};
    
    &:hover {
      background: ${props.theme.colors.accent};
      color: white;
    }
  `}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

interface ProductPageProps {
  product: Product;
}

const ProductPage: React.FC<ProductPageProps> = ({ product }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { addItem } = useCart();
  const { toggleWishlistItem, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    if (product.availability === 'available') {
      addItem(product);
    }
  };

  const handleToggleWishlist = () => {
    toggleWishlistItem(product.id, product.title);
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const selectedImage = product.images[selectedImageIndex] || product.images[0];
  const inWishlist = isInWishlist(product.id);

  return (
    <ProductPageContainer>
      <ImageSection>
        <MainImage 
          src={selectedImage.url} 
          alt={selectedImage.altText}
        />
        
        {product.images.length > 1 && (
          <ThumbnailGrid>
            {product.images.map((image, index) => (
              <Thumbnail
                key={index}
                src={image.url}
                alt={image.altText}
                $active={index === selectedImageIndex}
                onClick={() => setSelectedImageIndex(index)}
              />
            ))}
          </ThumbnailGrid>
        )}
      </ImageSection>

      <ProductDetails>
        <ProductHeader>
          <ProductTitle>{product.title}</ProductTitle>
          <ProductPrice>{formatPrice(product.price)}</ProductPrice>
          <AvailabilityStatus $status={product.availability}>
            {product.availability}
          </AvailabilityStatus>
        </ProductHeader>

        <ProductDescription>
          {product.description}
        </ProductDescription>

        {product.tags && product.tags.length > 0 && (
          <ProductTags>
            {product.tags.map((tag, index) => (
              <Tag key={index}>#{tag}</Tag>
            ))}
          </ProductTags>
        )}

        <ActionSection>
          <TryOnSection>
            <TryOnTitle>✨ Try On With Nyra ✨</TryOnTitle>
            <TryOnSubtitle>
              See how this piece looks on you with our cosmic virtual changing room
            </TryOnSubtitle>
            <TryOnButton product={product} variant="full" />
          </TryOnSection>

          <ActionRow>
            <ActionButton
              $variant="primary"
              onClick={handleAddToCart}
              disabled={product.availability !== 'available'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {product.availability === 'available' ? 'Add to Cart' : 'Unavailable'}
            </ActionButton>
            
            <ActionButton
              $variant="secondary"
              onClick={handleToggleWishlist}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {inWishlist ? '💖 In Wishlist' : '♡ Add to Wishlist'}
            </ActionButton>
          </ActionRow>
        </ActionSection>
      </ProductDetails>
    </ProductPageContainer>
  );
};

export default ProductPage;