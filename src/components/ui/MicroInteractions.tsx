import * as React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import type { Theme } from '../../types/theme';

// Extend styled-components DefaultTheme
declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}

// Animation keyframes
const glowPulse = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(255, 105, 180, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 105, 180, 0.6), 0 0 30px rgba(255, 105, 180, 0.4);
  }
  100% {
    box-shadow: 0 0 5px rgba(255, 105, 180, 0.3);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const pulseAnimation = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
`;

// CSS mixins
const hoverLiftStyles = css`
  transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
`;

const glowEffectStyles = css`
  &:hover {
    animation: ${glowPulse} 2s infinite;
  }
`;

// Styled components
export const HoverLiftCard = styled(motion.div)`
  ${hoverLiftStyles}
  cursor: pointer;
  border-radius: 8px;
  background: ${props => props.theme.colors.background};
  border: 1px solid ${props => props.theme.colors.secondary};
`;

export const GlowButton = styled(motion.button)`
  ${glowEffectStyles}
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.text};
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease-out;

  &:hover {
    transform: scale(1.05);
  }
`;

export const SkeletonLoader = styled.div<{ height?: string; width?: string }>`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: 4px;
  height: ${props => props.height || '20px'};
  width: ${props => props.width || '100%'};
`;

export const RippleButton = styled(motion.button)`
  position: relative;
  overflow: hidden;
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.text};
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;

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
`;

export const PulseIndicator = styled(motion.div)`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.theme.colors.accent};
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: ${props => props.theme.colors.accent};
    animation: ${pulseAnimation} 2s infinite;
  }
`;

// Animation variants
export const pageTransitionVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
};

export const staggerContainerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerItemVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

// Component interfaces
interface FloatingElementProps {
  children: React.ReactNode;
  intensity?: number;
  duration?: number;
}

interface MagneticHoverProps {
  children: React.ReactNode;
  strength?: number;
}

// Floating animation component
export const FloatingElement: React.FC<FloatingElementProps> = ({
  children,
  intensity = 10,
  duration = 3,
}) => {
  const y = useMotionValue(0);
  const yRange = React.useMemo(() => [-intensity, intensity], [intensity]);
  const animateY = useTransform(y, yRange, yRange);

  React.useEffect(() => {
    const controls = setInterval(() => {
      y.set(y.get() === yRange[0] ? yRange[1] : yRange[0]);
    }, duration * 1000);

    return () => clearInterval(controls);
  }, [y, yRange, duration]);

  return (
    <motion.div
      style={{ y: animateY }}
      transition={{
        duration: duration,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    >
      {children}
    </motion.div>
  );
};

// Magnetic hover effect component
export const MagneticHover: React.FC<MagneticHoverProps> = ({
  children,
  strength = 0.3,
}) => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    setMousePosition({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 20,
      }}
    >
      {children}
    </motion.div>
  );
};

// Loading dots animation
export const LoadingDots: React.FC = () => {
  const dotVariants = {
    initial: { y: 0 },
    animate: { y: -10 },
  };

  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          variants={dotVariants}
          initial="initial"
          animate="animate"
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: index * 0.2,
          }}
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'currentColor',
          }}
        />
      ))}
    </div>
  );
};

// Utility functions
export const smoothScrollTo = (elementId: string, offset: number = 0) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
};

// Custom hook for intersection observer animations
export const useInViewAnimation = (threshold: number = 0.1) => {
  const controls = useAnimation();
  const [ref, setRef] = React.useState<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('animate');
        }
      },
      { threshold }
    );

    observer.observe(ref);

    return () => {
      if (ref) observer.unobserve(ref);
    };
  }, [ref, controls, threshold]);

  return [setRef, controls] as const;
};

// Default export with all components and utilities
const MicroInteractions = {
  HoverLiftCard,
  GlowButton,
  SkeletonLoader,
  FloatingElement,
  MagneticHover,
  RippleButton,
  PulseIndicator,
  LoadingDots,
  pageTransitionVariants,
  staggerContainerVariants,
  staggerItemVariants,
  smoothScrollTo,
  useInViewAnimation,
};

export default MicroInteractions;