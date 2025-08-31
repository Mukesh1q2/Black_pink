import React, { Suspense, lazy, ComponentType } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useResponsive';

interface LazyComponentProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
  className?: string;
}

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

const LoadingContainer = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  background: ${({ theme }) => theme.colors.surface || theme.colors.background};
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.sizes.base};
  animation: ${pulse} 2s infinite;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid ${({ theme }) => theme.colors.border || theme.colors.secondary};
  border-top: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 1rem;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const DefaultFallback: React.FC = () => (
  <LoadingContainer
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    <LoadingSpinner />
    Loading...
  </LoadingContainer>
);

// Higher-order component for lazy loading components
export const withLazyLoading = <P extends object>(
  Component: ComponentType<P>,
  fallback?: React.ComponentType
) => {
  const LazyComponent = lazy(() => Promise.resolve({ default: Component }));
  
  return React.forwardRef<any, P>((props, ref) => (
    <Suspense fallback={fallback ? React.createElement(fallback) : <DefaultFallback />}>
      <LazyComponent {...props} ref={ref} />
    </Suspense>
  ));
};

// Component for lazy loading based on intersection
export const LazyComponent: React.FC<LazyComponentProps> = ({
  children,
  fallback,
  threshold = 0.1,
  rootMargin = '50px',
  className
}) => {
  const [setRef, isIntersecting] = useIntersectionObserver({
    threshold,
    rootMargin
  });

  return (
    <div ref={setRef} className={className}>
      {isIntersecting ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      ) : (
        fallback || <DefaultFallback />
      )}
    </div>
  );
};

// Hook for creating lazy-loaded components
export const useLazyComponent = (
  importFunc: () => Promise<{ default: ComponentType<any> }>,
  fallback?: React.ComponentType
) => {
  const LazyComponent = lazy(importFunc);
  
  return React.forwardRef<any, any>((props, ref) => (
    <Suspense fallback={fallback ? React.createElement(fallback) : <DefaultFallback />}>
      <LazyComponent {...props} ref={ref} />
    </Suspense>
  ));
};

export default LazyComponent;