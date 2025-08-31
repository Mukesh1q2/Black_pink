import React from 'react';
import styled from 'styled-components';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ThemeSwitcher } from './ThemeSwitcher';
import { AnimatedLogo } from './ui/AnimatedLogo';

const DemoContainer = styled.div`
  min-height: 100vh;
  background: var(--color-background);
  color: var(--color-text);
  transition: all var(--duration-theme, 0.5s) var(--easing-theme, ease);
  padding: 2rem;
  position: relative;
`;

const DemoContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const DemoTitle = styled.h1`
  font-family: var(--font-heading);
  font-size: var(--size-3xl, 3rem);
  font-weight: var(--weight-bold, 700);
  color: var(--color-text);
  margin-bottom: 1rem;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const DemoSubtitle = styled.p`
  font-family: var(--font-body);
  font-size: var(--size-lg, 1.125rem);
  color: var(--color-text);
  opacity: 0.8;
  margin-bottom: 3rem;
  transition: color var(--duration-theme, 0.5s) var(--easing-theme, ease);
`;

const LogoContainer = styled.div`
  margin: 3rem 0;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`;

const FeatureCard = styled.div`
  background: var(--color-surface, var(--color-secondary));
  border: 2px solid var(--color-border, var(--color-secondary));
  border-radius: 12px;
  padding: 2rem;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 32px var(--color-accent)20;
    border-color: var(--color-accent);
  }
`;

const FeatureTitle = styled.h3`
  font-family: var(--font-heading);
  font-size: var(--size-xl, 1.5rem);
  font-weight: var(--weight-semibold, 600);
  color: var(--color-text);
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  font-family: var(--font-body);
  font-size: var(--size-base, 1rem);
  color: var(--color-text);
  opacity: 0.8;
  line-height: 1.6;
  margin: 0;
`;

const ColorPalette = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
  flex-wrap: wrap;
`;

const ColorSwatch = styled.div<{ color: string; label: string }>`
  width: 80px;
  height: 80px;
  border-radius: 12px;
  background-color: ${({ color }) => color};
  border: 3px solid var(--color-border, var(--color-secondary));
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 0.5rem;
  transition: all var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  position: relative;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 8px 24px ${({ color }) => color}40;
  }
  
  &::after {
    content: '${({ label }) => label}';
    position: absolute;
    bottom: -1.5rem;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--color-text);
    white-space: nowrap;
  }
`;

const InstructionText = styled.div`
  background: var(--color-surface, var(--color-secondary));
  border: 2px solid var(--color-accent);
  border-radius: 12px;
  padding: 1.5rem;
  margin: 2rem 0;
  font-family: var(--font-body);
  font-size: var(--size-base, 1rem);
  color: var(--color-text);
  line-height: 1.6;
`;

export const ThemeSwitcherDemo: React.FC = () => {
  return (
    <ThemeProvider>
      <DemoContainer>
        <ThemeSwitcher />
        
        <DemoContent>
          <DemoTitle>Theme Switcher Demo</DemoTitle>
          <DemoSubtitle>
            Experience the power of dynamic theming with smooth transitions
          </DemoSubtitle>
          
          <InstructionText>
            <strong>Try it out!</strong> Click the theme switcher in the top-right corner to switch between 
            "Cosmic Matte Black," "Blush Pink," and "Velvet Noir" themes. 
            Hover over theme options to see live previews!
          </InstructionText>
          
          <LogoContainer>
            <AnimatedLogo size="large" />
          </LogoContainer>
          
          <ColorPalette>
            <ColorSwatch color="var(--color-primary)" label="Primary" />
            <ColorSwatch color="var(--color-secondary)" label="Secondary" />
            <ColorSwatch color="var(--color-accent)" label="Accent" />
            <ColorSwatch color="var(--color-background)" label="Background" />
            <ColorSwatch color="var(--color-text)" label="Text" />
          </ColorPalette>
          
          <FeatureGrid>
            <FeatureCard>
              <FeatureTitle>Smooth Transitions</FeatureTitle>
              <FeatureDescription>
                CSS custom properties enable seamless color transitions between themes 
                with configurable duration and easing functions.
              </FeatureDescription>
            </FeatureCard>
            
            <FeatureCard>
              <FeatureTitle>Live Preview</FeatureTitle>
              <FeatureDescription>
                Hover over theme options to see a real-time preview before committing 
                to the change. Perfect for exploring different moods.
              </FeatureDescription>
            </FeatureCard>
            
            <FeatureCard>
              <FeatureTitle>Persistent Storage</FeatureTitle>
              <FeatureDescription>
                Your theme preference is automatically saved to localStorage and 
                restored when you return to the site.
              </FeatureDescription>
            </FeatureCard>
            
            <FeatureCard>
              <FeatureTitle>Accessibility First</FeatureTitle>
              <FeatureDescription>
                Full keyboard navigation support, proper ARIA attributes, and 
                screen reader compatibility ensure everyone can use the theme switcher.
              </FeatureDescription>
            </FeatureCard>
            
            <FeatureCard>
              <FeatureTitle>Usage Analytics</FeatureTitle>
              <FeatureDescription>
                Track theme usage patterns and preferences to understand user behavior 
                and optimize the experience over time.
              </FeatureDescription>
            </FeatureCard>
            
            <FeatureCard>
              <FeatureTitle>Brand Consistency</FeatureTitle>
              <FeatureDescription>
                Each theme maintains the brand's core identity while offering distinct 
                moods: mysterious black, romantic pink, and luxurious noir.
              </FeatureDescription>
            </FeatureCard>
          </FeatureGrid>
        </DemoContent>
      </DemoContainer>
    </ThemeProvider>
  );
};

export default ThemeSwitcherDemo;