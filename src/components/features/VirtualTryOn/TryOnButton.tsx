import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { Product } from '../../../types/product';
import TryOnModal from './TryOnModal';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const cosmicPulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 105, 180, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 105, 180, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 105, 180, 0);
  }
`;

const TryOnButtonContainer = styled(motion.button)`
  position: relative;
  background: linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #ff69b4 100%);
  background-size: 200px 100%;
  border: none;
  border-radius: 25px;
  padding: 12px 24px;
  color: white;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
  animation: ${cosmicPulse} 2s infinite;
  
  &:hover {
    transform: translateY(-2px);
    animation: ${shimmer} 2s infinite linear, ${cosmicPulse} 2s infinite;
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const ButtonText = styled.span`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const MagicIcon = styled.span`
  font-size: 16px;
  animation: ${keyframes`
    0% { transform: rotate(0deg); }
    25% { transform: rotate(-10deg); }
    75% { transform: rotate(10deg); }
    100% { transform: rotate(0deg); }
  `} 2s ease-in-out infinite;
`;

const CompactTryOnButton = styled(motion.button)`
  background: linear-gradient(135deg, rgba(255, 105, 180, 0.2) 0%, rgba(255, 20, 147, 0.2) 100%);
  border: 2px solid ${props => props.theme.colors.accent};
  border-radius: 20px;
  padding: 8px 16px;
  color: ${props => props.theme.colors.accent};
  font-weight: 600;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: ${props => props.theme.colors.accent};
    color: white;
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(255, 105, 180, 0.4);
  }
`;

interface TryOnButtonProps {
  product: Product;
  variant?: 'full' | 'compact';
  className?: string;
}

const TryOnButton: React.FC<TryOnButtonProps> = ({ 
  product, 
  variant = 'full',
  className 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  if (variant === 'compact') {
    return (
      <>
        <CompactTryOnButton
          className={className}
          onClick={handleClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Try on ${product.title} virtually`}
        >
          ✨ Try On
        </CompactTryOnButton>
        
        <TryOnModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          product={product}
        />
      </>
    );
  }

  return (
    <>
      <TryOnButtonContainer
        className={className}
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label={`Try on ${product.title} with Nyra`}
      >
        <ButtonText>
          <MagicIcon>✨</MagicIcon>
          Try On With Nyra
          <MagicIcon>✨</MagicIcon>
        </ButtonText>
      </TryOnButtonContainer>
      
      <TryOnModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        product={product}
      />
    </>
  );
};

export default TryOnButton;