import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useResponsive, useSwipeGesture } from '../../hooks/useResponsive';
import { media } from '../../utils/responsive';

interface ResponsiveCarouselProps {
  children: React.ReactNode[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  infinite?: boolean;
  itemsPerView?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
    largeDesktop?: number;
  };
  gap?: string;
  className?: string;
}

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 12px;
`;

const CarouselTrack = styled(motion.div)<{ $gap: string }>`
  display: flex;
  gap: ${({ $gap }) => $gap};
  width: 100%;
`;

const CarouselItem = styled.div<{ $itemsPerView: number; $gap: string }>`
  flex: 0 0 calc((100% - (${({ $itemsPerView, $gap }) => $itemsPerView - 1} * ${({ $gap }) => $gap})) / ${({ $itemsPerView }) => $itemsPerView});
  min-width: 0;
  
  ${media.mobile} {
    flex: 0 0 calc(100% - 2rem);
  }
`;

const CarouselControls = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0 1rem;
  pointer-events: none;
  
  ${media.mobile} {
    display: none;
  }
`;

const CarouselButton = styled(motion.button)<{ $direction: 'prev' | 'next' }>`
  pointer-events: all;
  background: ${({ theme }) => theme.colors.surface || theme.colors.background};
  border: 2px solid ${({ theme }) => theme.colors.border || theme.colors.accent};
  color: ${({ theme }) => theme.colors.text};
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.2rem;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.background};
    transform: scale(1.1);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.accent}40;
  }
`;

const CarouselDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
  
  ${media.mobile} {
    margin-top: 1rem;
  }
`;

const CarouselDot = styled(motion.button)<{ $isActive: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${({ theme, $isActive }) => 
    $isActive ? theme.colors.accent : theme.colors.border || theme.colors.secondary};
  cursor: pointer;
  transition: all ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    transform: scale(1.2);
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.accent}40;
  }
  
  ${media.mobile} {
    width: 10px;
    height: 10px;
  }
`;

const TouchIndicator = styled.div`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  background: ${({ theme }) => theme.colors.surface || theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  opacity: 0.7;
  display: none;
  
  ${media.mobile} {
    display: block;
  }
`;

export const ResponsiveCarousel: React.FC<ResponsiveCarouselProps> = ({
  children,
  autoPlay = false,
  autoPlayInterval = 5000,
  showDots = true,
  showArrows = true,
  infinite = true,
  itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 3,
    largeDesktop: 4
  },
  gap = '1rem',
  className
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const { isMobile, isTablet, isDesktop, isLargeDesktop, isTouchDevice } = useResponsive();
  const autoPlayRef = useRef<NodeJS.Timeout>();

  // Determine items per view based on current breakpoint
  const getCurrentItemsPerView = () => {
    if (isLargeDesktop) return itemsPerView.largeDesktop || 4;
    if (isDesktop) return itemsPerView.desktop || 3;
    if (isTablet) return itemsPerView.tablet || 2;
    return itemsPerView.mobile || 1;
  };

  const itemsPerViewCurrent = getCurrentItemsPerView();
  const totalSlides = Math.ceil(children.length / itemsPerViewCurrent);
  const maxIndex = infinite ? children.length : totalSlides - 1;

  // Auto-play functionality
  useEffect(() => {
    if (autoPlay && !isDragging) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex(prev => {
          if (infinite) {
            return (prev + 1) % children.length;
          }
          return prev < maxIndex ? prev + 1 : 0;
        });
      }, autoPlayInterval);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, autoPlayInterval, isDragging, infinite, children.length, maxIndex]);

  // Navigation functions
  const goToSlide = (index: number) => {
    if (infinite) {
      setCurrentIndex(index);
    } else {
      setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
    }
  };

  const goToPrevious = () => {
    if (infinite) {
      setCurrentIndex(prev => (prev - 1 + children.length) % children.length);
    } else {
      setCurrentIndex(prev => Math.max(0, prev - 1));
    }
  };

  const goToNext = () => {
    if (infinite) {
      setCurrentIndex(prev => (prev + 1) % children.length);
    } else {
      setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
    }
  };

  // Touch/swipe gesture handlers
  const swipeHandlers = useSwipeGesture(goToNext, goToPrevious, 50);

  // Drag handlers for desktop
  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = (event: any, info: PanInfo) => {
    setIsDragging(false);
    
    const threshold = 50;
    if (info.offset.x > threshold) {
      goToPrevious();
    } else if (info.offset.x < -threshold) {
      goToNext();
    }
  };

  // Calculate transform value
  const getTransformValue = () => {
    if (infinite) {
      return `translateX(-${(currentIndex * (100 / itemsPerViewCurrent))}%)`;
    }
    return `translateX(-${(currentIndex * 100)}%)`;
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <CarouselContainer className={className}>
      <motion.div
        {...(isTouchDevice ? swipeHandlers : {})}
        drag={!isTouchDevice ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <CarouselTrack
          $gap={gap}
          animate={{
            transform: getTransformValue()
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30
          }}
        >
          {children.map((child, index) => (
            <CarouselItem
              key={index}
              $itemsPerView={itemsPerViewCurrent}
              $gap={gap}
            >
              {child}
            </CarouselItem>
          ))}
        </CarouselTrack>
      </motion.div>

      {showArrows && !isMobile && (
        <CarouselControls>
          <CarouselButton
            $direction="prev"
            onClick={goToPrevious}
            disabled={!infinite && currentIndex === 0}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous slide"
          >
            ←
          </CarouselButton>
          <CarouselButton
            $direction="next"
            onClick={goToNext}
            disabled={!infinite && currentIndex === maxIndex}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next slide"
          >
            →
          </CarouselButton>
        </CarouselControls>
      )}

      {showDots && (
        <CarouselDots>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <CarouselDot
              key={index}
              $isActive={Math.floor(currentIndex / itemsPerViewCurrent) === index}
              onClick={() => goToSlide(index * itemsPerViewCurrent)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </CarouselDots>
      )}

      {isTouchDevice && (
        <TouchIndicator>
          Swipe to navigate
        </TouchIndicator>
      )}
    </CarouselContainer>
  );
};

export default ResponsiveCarousel;