import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion } from 'framer-motion';

// Keyframes for various animations
const glowPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px var(--color-accent)20;
  }
  50% {
    box-shadow: 0 0 20px var(--color-accent)60, 0 0 30px var(--color-accent)40;
  }
`;

const shimmerLoading = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const floatAnimation = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
`;

const pulseScale = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const rippleEffect = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
`;

// Styled components for different animation effects

export const GlowContainer = styled(motion.div)<{ 
  $intensity?: 'subtle' | 'medium' | 'strong';
  $color?: string;
}>`
  position: relative;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  &:hover {
    ${({ $intensity = 'medium', $color }) => {
      const color = $color || 'var(--color-accent)';
      switch ($intensity) {
        case 'subtle':
          return css`
            box-shadow: 0 0 10px ${color}30;
          `;
        case 'medium':
          return css`
            box-shadow: 0 0 15px ${color}40, 0 0 25px ${color}20;
          `;
        case 'strong':
          return css`
            box-shadow: 0 0 20px ${color}60, 0 0 35px ${color}40, 0 0 50px ${color}20;
          `;
        default:
          return css`
            box-shadow: 0 0 15px ${color}40, 0 0 25px ${color}20;
          `;
      }
    }}
  }
`;

export const HoverLiftCard = styled(motion.div)<{
  $liftHeight?: number;
  $scale?: number;
}>`
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  cursor: pointer;
  
  &:hover {
    transform: translateY(-${({ $liftHeight = 8 })}px) scale(${({ $scale = 1.02 }});
    box-shadow: 0 ${({ $liftHeight = 8 }) => $liftHeight * 2}px ${({ $liftHeight = 8 }) => $liftHeight * 4}px var(--color-primary)20;
  }
  
  &:active {
    transform: translateY(-${({ $liftHeight = 8 }) => $liftHeight / 2}px) scale(${({ $scale = 1.02 }) => $scale - 0.01});
  }
`;

export const SkeletonLoader = styled.div<{
  $width?: string;
  $height?: string;
  $borderRadius?: string;
}>`
  width: ${({ $width = '100%' }) => $width};
  height: ${({ $height = '20px' }) => $height};
  border-radius: ${({ $borderRadius = '4px' }) => $borderRadius};
  background: linear-gradient(
    90deg,
    var(--color-surface, var(--color-secondary)) 0%,
    var(--color-border, var(--color-secondary)) 50%,
    var(--color-surface, var(--color-secondary)) 100%
  );
  background-size: 200px 100%;
  animation: ${shimmerLoading} 1.5s infinite;
`;

export const FloatingElement = styled(motion.div)<{
  $duration?: number;
  $delay?: number;
}>`
  animation: ${floatAnimation} ${({ $duration = 3 })}s infinite ease-in-out;
  animation-delay: ${({ $delay = 0 })}s;
`;

export const PulsingElement = styled(motion.div)<{
  $duration?: number;
  $delay?: number;
}>`
  animation: ${pulseScale} ${({ $duration = 2 })}s infinite ease-in-out;
  animation-delay: ${({ $delay = 0 })}s;
`;

export const GlowingBorder = styled.div<{
  $animated?: boolean;
  $color?: string;
}>`
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, 
      ${({ $color = 'var(--color-accent)' }) => $color}, 
      transparent, 
      ${({ $color = 'var(--color-accent)' }) => $color}
    );
    border-radius: inherit;
    z-index: -1;
    opacity: 0;
    transition: opacity var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  }
  
  &:hover::before {
    opacity: 0.6;
    ${({ $animated }) => $animated && css`
      animation: ${glowPulse} 2s infinite;
    `}
  }
`;

export const RippleButton = styled(motion.button)`
  position: relative;
  overflow: hidden;
  border: none;
  background: var(--color-accent);
  color: var(--color-background);
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-family: var(--font-body);
  font-weight: var(--weight-medium, 500);
  cursor: pointer;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px var(--color-accent)40;
  }
  
  &:active {
    transform: translateY(0);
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
    animation: ${rippleEffect} 0.6s ease-out;
  }
`;

// Animation variants for Framer Motion
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const fadeInScale = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 }
};

export const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 50 }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

// Loading skeleton components
export const SkeletonCard = styled.div`
  background: var(--color-surface, var(--color-secondary));
  border-radius: 16px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SkeletonImage = styled(SkeletonLoader)`
  width: 100%;
  height: 200px;
  border-radius: 12px;
`;

export const SkeletonText = styled(SkeletonLoader)<{ $lines?: number }>`
  height: 16px;
  margin-bottom: 0.5rem;
  
  ${({ $lines = 1 }) => $lines > 1 && css`
    &::after {
      content: '';
      display: block;
      width: 60%;
      height: 16px;
      margin-top: 0.5rem;
      background: inherit;
      border-radius: inherit;
      animation: inherit;
    }
  `}
`;

export const SkeletonButton = styled(SkeletonLoader)`
  width: 120px;
  height: 40px;
  border-radius: 8px;
`;

// Micro-interaction components
export const InteractiveIcon = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  &:hover {
    transform: scale(1.1);
    color: var(--color-accent);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

export const AnimatedCounter = styled(motion.span)`
  display: inline-block;
  font-variant-numeric: tabular-nums;
`;

// Page transition wrapper
export const PageTransition = styled(motion.div)`
  width: 100%;
  min-height: 100vh;
`;

// Utility function for creating custom animations
export const createCustomAnimation = (
  keyframeName: string,
  keyframes: string,
  duration: string = '1s',
  timing: string = 'ease-in-out',
  iterationCount: string = 'infinite'
) => css`
  animation: ${keyframeName} ${duration} ${timing} ${iterationCount};
  
  @keyframes ${keyframeName} {
    ${keyframes}
  }
`;