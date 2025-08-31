import React from 'react';
import styled from 'styled-components';
import { HeroSection } from './layout/HeroSection';
import { ThemeProvider } from '../contexts/ThemeContext';

const DemoContainer = styled.div`
  width: 100%;
  min-height: 100vh;
`;

export const HeroDemo: React.FC = () => {
  return (
    <ThemeProvider>
      <DemoContainer>
        <HeroSection />
      </DemoContainer>
    </ThemeProvider>
  );
};

export default HeroDemo;