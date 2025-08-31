import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

interface BrandStoryProps {
  className?: string;
}

const BrandStoryContainer = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 3rem 1.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 2rem 1rem;
  }
`;

const StoryContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const TextSection = styled.div`
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);

  &.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
`;

const MainHeadline = styled.h2`
  font-size: ${({ theme }) => theme.typography.sizes['3xl']};
  font-weight: ${({ theme }) => theme.typography.weights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
  font-style: italic;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -0.5rem;
    left: 0;
    width: 60px;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.accent},
      ${({ theme }) => theme.colors.primary}
    );
    border-radius: 2px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes['2xl']};
    text-align: center;

    &::after {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const SubHeadline = styled.h3`
  font-size: ${({ theme }) => theme.typography.sizes.xl};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 2rem;
  font-style: italic;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.lg};
  }
`;

const StoryText = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1.5rem;
  font-weight: ${({ theme }) => theme.typography.weights.normal};

  &.highlight {
    font-weight: ${({ theme }) => theme.typography.weights.medium};
    color: ${({ theme }) => theme.colors.accent};
    font-style: italic;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.base};
  }
`;

const MissionStatement = styled.div`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.surface || theme.colors.secondary}20,
    ${({ theme }) => theme.colors.accent}10
  );
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.accent}30;
  margin-top: 2rem;
  position: relative;
  backdrop-filter: blur(10px);

  &::before {
    content: '"';
    position: absolute;
    top: -10px;
    left: 20px;
    font-size: 4rem;
    color: ${({ theme }) => theme.colors.accent};
    font-family: ${({ theme }) => theme.typography.headingFont};
    line-height: 1;
  }
`;

const MissionText = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin: 0;
  font-style: italic;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.base};
  }
`;

const VisualSection = styled.div`
  position: relative;
  opacity: 0;
  transform: translateX(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;

  &.animate-in {
    opacity: 1;
    transform: translateX(0);
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 400px;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary}20,
    ${({ theme }) => theme.colors.accent}30,
    ${({ theme }) => theme.colors.secondary}20
  );
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
    animation: float 6s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 300px;
  }
`;

const PlaceholderText = styled.div`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  text-align: center;
  z-index: 1;
  position: relative;
`;

const HighlightBadge = styled.div`
  display: inline-block;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.background};
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin: 0 auto 1rem;
    display: block;
    width: fit-content;
  }
`;

export const BrandStory: React.FC<BrandStoryProps> = ({ className }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <BrandStoryContainer ref={sectionRef} className={className}>
      <StoryContent>
        <TextSection className={isVisible ? 'animate-in' : ''}>
          <HighlightBadge>Woman-run, ethically curated</HighlightBadge>
          <MainHeadline>Thrifted treasures with soul</MainHeadline>
          <SubHeadline>Stories behind each piece</SubHeadline>
          
          <StoryText>
            Every piece in our collection has lived a life before finding its way to you. 
            We believe that fashion should tell a story—not just of style, but of sustainability, 
            consciousness, and the beautiful journey of giving pre-loved items a second chance to shine.
          </StoryText>
          
          <StoryText>
            Founded by women who understand that true elegance comes from making thoughtful choices, 
            our boutique curates each item with care, ensuring that every piece meets our standards 
            for quality, style, and ethical sourcing.
          </StoryText>
          
          <StoryText className="highlight">
            We're not just selling clothes—we're sharing stories, preserving memories, 
            and creating a more sustainable future, one beautiful piece at a time.
          </StoryText>

          <MissionStatement>
            <MissionText>
              Ethically sourced, lovingly curated—where devilish style meets angelic elegance
            </MissionText>
          </MissionStatement>
        </TextSection>

        <VisualSection className={isVisible ? 'animate-in' : ''}>
          <ImagePlaceholder>
            <PlaceholderText>
              Curated Collection
              <br />
              Coming Soon
            </PlaceholderText>
          </ImagePlaceholder>
        </VisualSection>
      </StoryContent>
    </BrandStoryContainer>
  );
};

export default BrandStory;