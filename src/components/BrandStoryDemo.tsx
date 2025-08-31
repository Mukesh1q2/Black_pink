import React from 'react';
import styled from 'styled-components';
import { BrandStory } from './layout/BrandStory';

const DemoContainer = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  padding: 2rem 0;
`;

const DemoHeader = styled.div`
  text-align: center;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const DemoTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.sizes['3xl']};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
`;

const DemoDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  color: ${({ theme }) => theme.colors.text};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 2rem 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  max-width: 800px;
  margin: 2rem auto;
`;

const FeatureItem = styled.li`
  background: ${({ theme }) => theme.colors.surface || theme.colors.secondary}20;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.accent}30;
  text-align: center;
  
  &::before {
    content: '✨';
    display: block;
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }
`;

export const BrandStoryDemo: React.FC = () => {
  return (
    <DemoContainer>
      <DemoHeader>
        <DemoTitle>Brand Story Component Demo</DemoTitle>
        <DemoDescription>
          A storytelling component that showcases the brand's values, mission, and ethical approach 
          with smooth scroll animations and responsive design.
        </DemoDescription>
        
        <FeatureList>
          <FeatureItem>Warm storytelling tone</FeatureItem>
          <FeatureItem>Woman-run messaging</FeatureItem>
          <FeatureItem>Ethical curation focus</FeatureItem>
          <FeatureItem>Scroll animations</FeatureItem>
          <FeatureItem>Responsive typography</FeatureItem>
          <FeatureItem>Theme integration</FeatureItem>
        </FeatureList>
      </DemoHeader>

      <BrandStory />
    </DemoContainer>
  );
};

export default BrandStoryDemo;