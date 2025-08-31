import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useTheme } from '../../contexts/ThemeContext';

interface AnimatedLogoProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

// Keyframes for the black-to-pink morphing animation
const colorMorph = keyframes`
  0% {
    fill: #000000;
    filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.3));
  }
  50% {
    fill: #ff69b4;
    filter: drop-shadow(0 0 20px rgba(255, 105, 180, 0.5));
  }
  100% {
    fill: #000000;
    filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.3));
  }
`;

const logoGlow = keyframes`
  0%, 100% {
    filter: drop-shadow(0 0 10px rgba(255, 105, 180, 0.2));
  }
  50% {
    filter: drop-shadow(0 0 30px rgba(255, 105, 180, 0.8));
  }
`;

const StyledSVG = styled.svg<{ $size: string }>`
  width: ${({ $size }) => {
    switch ($size) {
      case 'small': return '120px';
      case 'medium': return '200px';
      case 'large': return '300px';
      default: return '200px';
    }
  }};
  height: auto;
  transition: transform 0.3s ease-out;
  
  &:hover {
    transform: scale(1.05);
  }

  .logo-text {
    animation: ${colorMorph} 2s infinite alternate ease-in-out;
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    text-anchor: middle;
  }

  .logo-accent {
    animation: ${logoGlow} 3s infinite ease-in-out;
    fill: ${({ theme }) => theme.colors.accent};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: ${({ $size }) => {
      switch ($size) {
        case 'small': return '80px';
        case 'medium': return '150px';
        case 'large': return '200px';
        default: return '150px';
      }
    }};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: ${({ $size }) => {
      switch ($size) {
        case 'small': return '60px';
        case 'medium': return '120px';
        case 'large': return '160px';
        default: return '120px';
      }
    }};
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ 
  size = 'medium', 
  className 
}) => {
  const { currentTheme } = useTheme();

  return (
    <LogoContainer className={className}>
      <StyledSVG
        $size={size}
        viewBox="0 0 400 120"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Black & Pink Thrift Store Logo"
      >
        {/* Background decorative elements */}
        <defs>
          <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff69b4" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#ffb6c1" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ff69b4" stopOpacity="0.3" />
          </linearGradient>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Decorative accent elements */}
        <circle 
          cx="50" 
          cy="60" 
          r="8" 
          className="logo-accent"
          opacity="0.6"
        />
        <circle 
          cx="350" 
          cy="60" 
          r="8" 
          className="logo-accent"
          opacity="0.6"
        />

        {/* Main logo text */}
        <text 
          x="200" 
          y="45" 
          className="logo-text"
          fontSize="28"
          fontWeight="700"
        >
          Black & Pink
        </text>
        
        <text 
          x="200" 
          y="75" 
          className="logo-text"
          fontSize="16"
          fontWeight="400"
          opacity="0.8"
        >
          THRIFT STORE
        </text>

        {/* Decorative underline */}
        <rect 
          x="120" 
          y="85" 
          width="160" 
          height="2" 
          fill="url(#pinkGradient)"
          className="logo-accent"
        />
      </StyledSVG>
    </LogoContainer>
  );
};

export default AnimatedLogo;