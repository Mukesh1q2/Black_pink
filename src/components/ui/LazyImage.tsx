import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useResponsive';

interface LazyImageProps {
  src: string;
  alt: string;
  webpSrc?: string;
  placeholder?: string;
  width?: number;
  height?: number;
  aspectRatio?: number;
  className?: string;
  onLoad?: () => void;
  onError?: () => void;
  priority?: boolean;
  sizes?: string;
  srcSet?: string;
}

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const ImageContainer = styled.div<{ $aspectRatio?: number }>`
  position: relative;
  width: 100%;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface || theme.colors.secondary};
  
  ${({ $aspectRatio }) => $aspectRatio && `
    aspect-ratio: ${$aspectRatio};
  `}
`;

const PlaceholderDiv = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.surface || theme.colors.secondary} 0%,
    ${({ theme }) => theme.colors.border || theme.colors.accent}20 50%,
    ${({ theme }) => theme.colors.surface || theme.colors.secondary} 100%
  );
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.5;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;

const Image = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`;

const ErrorPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.colors.surface || theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.6;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  flex-direction: column;
  gap: 0.5rem;
  
  &::before {
    content: '🖼️';
    font-size: 2rem;
  }
`;

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  webpSrc,
  placeholder,
  width,
  height,
  aspectRatio,
  className,
  onLoad,
  onError,
  priority = false,
  sizes,
  srcSet
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [setRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px'
  });

  // Start loading when image enters viewport or is priority
  useEffect(() => {
    if (priority || isIntersecting) {
      setShouldLoad(true);
    }
  }, [priority, isIntersecting]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  // Generate responsive srcSet if not provided
  const generateSrcSet = () => {
    if (srcSet) return srcSet;
    
    const baseSrc = src.split('.').slice(0, -1).join('.');
    const extension = src.split('.').pop();
    
    return `
      ${baseSrc}_400w.${extension} 400w,
      ${baseSrc}_800w.${extension} 800w,
      ${baseSrc}_1200w.${extension} 1200w
    `;
  };

  // Generate sizes attribute if not provided
  const generateSizes = () => {
    if (sizes) return sizes;
    
    return `
      (max-width: 768px) 100vw,
      (max-width: 1024px) 50vw,
      33vw
    `;
  };

  const calculatedAspectRatio = aspectRatio || (width && height ? width / height : undefined);

  return (
    <ImageContainer
      ref={setRef}
      $aspectRatio={calculatedAspectRatio}
      className={className}
    >
      {!shouldLoad && (
        <PlaceholderDiv>
          {placeholder || 'Loading...'}
        </PlaceholderDiv>
      )}
      
      {shouldLoad && !hasError && (
        <>
          {!isLoaded && (
            <PlaceholderDiv>
              Loading...
            </PlaceholderDiv>
          )}
          
          {webpSrc ? (
            <picture>
              <source srcSet={webpSrc} type="image/webp" />
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                srcSet={generateSrcSet()}
                sizes={generateSizes()}
                onLoad={handleLoad}
                onError={handleError}
                loading={priority ? 'eager' : 'lazy'}
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </picture>
          ) : (
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              srcSet={generateSrcSet()}
              sizes={generateSizes()}
              onLoad={handleLoad}
              onError={handleError}
              loading={priority ? 'eager' : 'lazy'}
              initial={{ opacity: 0 }}
              animate={{ opacity: isLoaded ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </>
      )}
      
      {hasError && (
        <ErrorPlaceholder>
          Image unavailable
        </ErrorPlaceholder>
      )}
    </ImageContainer>
  );
};

export default LazyImage;