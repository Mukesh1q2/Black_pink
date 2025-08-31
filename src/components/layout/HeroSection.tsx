import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { AnimatedLogo } from '../ui/AnimatedLogo';
import { useTheme } from '../../contexts/ThemeContext';

interface HeroSectionProps {
  tagline?: string;
  className?: string;
}

// Typewriter effect keyframes
const typewriter = keyframes`
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
`;

const blink = keyframes`
  from, to {
    border-color: transparent;
  }
  50% {
    border-color: currentColor;
  }
`;

// Parallax background animations
const float1 = keyframes`
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
`;

const float2 = keyframes`
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-15px) rotate(-3deg);
  }
`;

const float3 = keyframes`
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-25px) rotate(2deg);
  }
`;

const HeroContainer = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.background};
  overflow: hidden;
  padding: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: 80vh;
    padding: 1.5rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    min-height: 70vh;
    padding: 1rem;
  }
`;

const BackgroundElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
`;

const FloatingElement = styled.div<{ $variant: number }>`
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  opacity: 0.1;
  animation: ${({ $variant }) => {
    switch ($variant) {
      case 1: return float1;
      case 2: return float2;
      case 3: return float3;
      default: return float1;
    }
  }} 6s ease-in-out infinite;
  
  &:nth-child(1) {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }
  
  &:nth-child(2) {
    top: 60%;
    right: 15%;
    animation-delay: 2s;
  }
  
  &:nth-child(3) {
    bottom: 30%;
    left: 20%;
    animation-delay: 4s;
  }
  
  &:nth-child(4) {
    top: 40%;
    right: 30%;
    animation-delay: 1s;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 40px;
    height: 40px;
  }
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 800px;
  width: 100%;
`;

const LogoContainer = styled.div`
  margin-bottom: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-bottom: 2rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 1.5rem;
  }
`;

const TaglineContainer = styled.div`
  position: relative;
  margin-bottom: 2rem;
`;

const TaglineText = styled.h1<{ $isTyping: boolean }>`
  font-family: ${({ theme }) => theme.typography.headingFont};
  font-size: ${({ theme }) => theme.typography.sizes['2xl']};
  font-weight: ${({ theme }) => theme.typography.weights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  border-right: 3px solid ${({ theme }) => theme.colors.accent};
  
  ${({ $isTyping }) => $isTyping && `
    animation: ${typewriter} 3s steps(40, end) forwards,
               ${blink} 1s step-end infinite;
  `}
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.xl};
    white-space: normal;
    border-right: none;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.sizes.lg};
  }
`;

const SubtaglineText = styled.p`
  font-family: ${({ theme }) => theme.typography.bodyFont};
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.normal};
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
  margin: 1rem 0 0 0;
  font-style: italic;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.base};
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.sizes.sm};
  }
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.6;
  cursor: pointer;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    bottom: 1rem;
  }
`;

const ScrollText = styled.span`
  font-family: ${({ theme }) => theme.typography.bodyFont};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ScrollArrow = styled.div`
  width: 24px;
  height: 24px;
  border: 2px solid currentColor;
  border-top: none;
  border-left: none;
  transform: rotate(45deg);
`;

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  tagline = "Where devilish style meets angelic elegance",
  className 
}) => {
  const [isTyping, setIsTyping] = useState(false);
  const { currentTheme } = useTheme();

  useEffect(() => {
    // Start typewriter effect after component mounts
    const timer = setTimeout(() => {
      setIsTyping(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleScrollClick = () => {
    // Scroll to next section (assuming there's content below)
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <HeroContainer className={className}>
      <BackgroundElements>
        <FloatingElement $variant={1} />
        <FloatingElement $variant={2} />
        <FloatingElement $variant={3} />
        <FloatingElement $variant={1} />
      </BackgroundElements>
      
      <ContentContainer>
        <LogoContainer>
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <AnimatedLogo size="large" />
          </motion.div>
        </LogoContainer>
        
        <TaglineContainer>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <TaglineText $isTyping={isTyping}>
              {tagline}
            </TaglineText>
            <SubtaglineText>
              Ethically sourced, lovingly curated
            </SubtaglineText>
          </motion.div>
        </TaglineContainer>
      </ContentContainer>
      
      <ScrollIndicator
        onClick={handleScrollClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 0.5, delay: 2 }}
        whileHover={{ opacity: 1 }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <ScrollText>Explore</ScrollText>
        <ScrollArrow />
      </ScrollIndicator>
    </HeroContainer>
  );
};

export default HeroSection;