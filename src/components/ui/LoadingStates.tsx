import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

// Keyframes for loading animations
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
    opacity: 0.4;
  }
`;

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
`;

const wave = keyframes`
  0%, 60%, 100% {
    transform: initial;
  }
  30% {
    transform: translateY(-15px);
  }
`;

// Base skeleton component
const SkeletonBase = styled.div<{
  $width?: string;
  $height?: string;
  $borderRadius?: string;
  $animation?: 'shimmer' | 'pulse';
}>`
  width: ${({ $width = '100%' }) => $width};
  height: ${({ $height = '20px' }) => $height};
  border-radius: ${({ $borderRadius = '4px' }) => $borderRadius};
  
  ${({ $animation = 'shimmer' }) => {
    if ($animation === 'shimmer') {
      return `
        background: linear-gradient(
          90deg,
          var(--color-surface, var(--color-secondary)) 0%,
          var(--color-border, var(--color-secondary)) 50%,
          var(--color-surface, var(--color-secondary)) 100%
        );
        background-size: 200px 100%;
        animation: ${shimmer} 1.5s infinite;
      `;
    } else {
      return `
        background: var(--color-surface, var(--color-secondary));
        animation: ${pulse} 2s infinite;
      `;
    }
  }}
`;

// Product card skeleton
export const ProductCardSkeleton = styled.div`
  background: var(--color-surface, var(--color-secondary));
  border-radius: 16px;
  overflow: hidden;
  padding: 0;
  border: 2px solid var(--color-border, var(--color-secondary));
`;

export const ProductImageSkeleton = styled(SkeletonBase)`
  width: 100%;
  height: 300px;
  border-radius: 0;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 250px;
  }
`;

export const ProductInfoSkeleton = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ProductTitleSkeleton = styled(SkeletonBase)`
  height: 24px;
  width: 80%;
`;

export const ProductPriceSkeleton = styled(SkeletonBase)`
  height: 28px;
  width: 60%;
`;

export const ProductDescriptionSkeleton = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ProductDescriptionLine = styled(SkeletonBase)<{ $width?: string }>`
  height: 16px;
  width: ${({ $width = '100%' }) => $width};
`;

export const ProductButtonsSkeleton = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
`;

export const ProductButtonSkeleton = styled(SkeletonBase)`
  height: 40px;
  flex: 1;
  border-radius: 8px;
`;

// Complete product card skeleton component
export const ProductCardSkeletonComplete: React.FC = () => (
  <ProductCardSkeleton>
    <ProductImageSkeleton />
    <ProductInfoSkeleton>
      <ProductTitleSkeleton />
      <ProductPriceSkeleton />
      <ProductDescriptionSkeleton>
        <ProductDescriptionLine />
        <ProductDescriptionLine $width="75%" />
      </ProductDescriptionSkeleton>
      <ProductButtonsSkeleton>
        <ProductButtonSkeleton />
        <ProductButtonSkeleton />
      </ProductButtonsSkeleton>
    </ProductInfoSkeleton>
  </ProductCardSkeleton>
);

// Text skeletons
export const TextSkeleton = styled(SkeletonBase)<{ $lines?: number }>`
  ${({ $lines = 1 }) => $lines > 1 && `
    &::after {
      content: '';
      display: block;
      width: 60%;
      height: inherit;
      margin-top: 0.5rem;
      background: inherit;
      border-radius: inherit;
      animation: inherit;
    }
  `}
`;

// Spinner components
export const Spinner = styled.div<{ $size?: string; $color?: string }>`
  width: ${({ $size = '40px' }) => $size};
  height: ${({ $size = '40px' }) => $size};
  border: 3px solid var(--color-border, var(--color-secondary));
  border-top: 3px solid ${({ $color = 'var(--color-accent)' }) => $color};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

export const DotsLoader = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const Dot = styled.div<{ $delay?: number }>`
  width: 8px;
  height: 8px;
  background: var(--color-accent);
  border-radius: 50%;
  animation: ${bounce} 1.4s infinite ease-in-out both;
  animation-delay: ${({ $delay = 0 }) => $delay}s;
`;

export const DotsLoaderComplete: React.FC = () => (
  <DotsLoader>
    <Dot $delay={-0.32} />
    <Dot $delay={-0.16} />
    <Dot />
  </DotsLoader>
);

// Wave loader
export const WaveLoader = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;
`;

export const WaveBar = styled.div<{ $delay?: number }>`
  width: 4px;
  height: 20px;
  background: var(--color-accent);
  border-radius: 2px;
  animation: ${wave} 1.2s infinite ease-in-out;
  animation-delay: ${({ $delay = 0 }) => $delay}s;
`;

export const WaveLoaderComplete: React.FC = () => (
  <WaveLoader>
    <WaveBar $delay={0} />
    <WaveBar $delay={0.1} />
    <WaveBar $delay={0.2} />
    <WaveBar $delay={0.3} />
    <WaveBar $delay={0.4} />
  </WaveLoader>
);

// Loading overlay
export const LoadingOverlay = styled(motion.div)<{ $blur?: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--color-background)90;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  
  ${({ $blur }) => $blur && `
    backdrop-filter: blur(4px);
  `}
`;

export const LoadingContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  background: var(--color-surface, var(--color-secondary));
  border-radius: 16px;
  border: 2px solid var(--color-border, var(--color-secondary));
  box-shadow: 0 10px 30px var(--color-primary)20;
`;

export const LoadingText = styled.p`
  font-family: var(--font-body);
  font-size: var(--size-base, 1rem);
  color: var(--color-text);
  margin: 0;
  text-align: center;
`;

// Complete loading overlay component
interface LoadingOverlayCompleteProps {
  isVisible: boolean;
  text?: string;
  type?: 'spinner' | 'dots' | 'wave';
  blur?: boolean;
}

export const LoadingOverlayComplete: React.FC<LoadingOverlayCompleteProps> = ({
  isVisible,
  text = 'Loading...',
  type = 'spinner',
  blur = true
}) => {
  const renderLoader = () => {
    switch (type) {
      case 'dots':
        return <DotsLoaderComplete />;
      case 'wave':
        return <WaveLoaderComplete />;
      default:
        return <Spinner />;
    }
  };

  return (
    <LoadingOverlay
      $blur={blur}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      exit={{ opacity: 0 }}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <LoadingContent>
        {renderLoader()}
        <LoadingText>{text}</LoadingText>
      </LoadingContent>
    </LoadingOverlay>
  );
};

// Grid skeleton for multiple items
export const SkeletonGrid = styled.div<{ $columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns = 3 }) => $columns}, 1fr);
  gap: 1.5rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

interface SkeletonGridCompleteProps {
  count?: number;
  columns?: number;
}

export const SkeletonGridComplete: React.FC<SkeletonGridCompleteProps> = ({
  count = 6,
  columns = 3
}) => (
  <SkeletonGrid $columns={columns}>
    {Array.from({ length: count }, (_, index) => (
      <ProductCardSkeletonComplete key={index} />
    ))}
  </SkeletonGrid>
);

// Inline loading states
export const InlineLoader = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--size-sm, 0.875rem);
  color: var(--color-text);
  opacity: 0.8;
`;

export const InlineSpinner = styled(Spinner)`
  width: 16px;
  height: 16px;
  border-width: 2px;
`;

interface InlineLoaderCompleteProps {
  text?: string;
}

export const InlineLoaderComplete: React.FC<InlineLoaderCompleteProps> = ({
  text = 'Loading...'
}) => (
  <InlineLoader>
    <InlineSpinner />
    {text}
  </InlineLoader>
);