import React from 'react';
import styled from 'styled-components';
import { Footer, Navigation } from './layout';
import { SocialLink, QuickLink, NavigationItem } from '../types/components';

const DemoContainer = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
`;

const DemoContent = styled.div`
  padding: 6rem 2rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const DemoSection = styled.section`
  margin-bottom: 4rem;
  padding: 2rem 0;
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border || theme.colors.primary}40;
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.headingFont};
  font-size: ${({ theme }) => theme.typography.sizes['3xl']};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
`;

const SectionContent = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  line-height: 1.6;
`;

// Mock data for the footer
const mockSocialLinks: SocialLink[] = [
  {
    platform: 'instagram',
    url: 'https://instagram.com/blackpinkthrift',
    icon: '📷'
  },
  {
    platform: 'facebook',
    url: 'https://facebook.com/blackpinkthrift',
    icon: '📘'
  },
  {
    platform: 'twitter',
    url: 'https://twitter.com/blackpinkthrift',
    icon: '🐦'
  },
  {
    platform: 'pinterest',
    url: 'https://pinterest.com/blackpinkthrift',
    icon: '📌'
  }
];

const mockQuickLinks: QuickLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Featured', href: '#featured' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' }
];

const mockNavigationItems: NavigationItem[] = [
  { label: 'Home', path: '#home' },
  { label: 'Featured', path: '#featured' },
  { label: 'New Arrivals', path: '#new-arrivals' },
  { label: 'Our Story', path: '#story' },
  { label: 'Contact', path: '#contact' }
];

export const FooterDemo: React.FC = () => {
  const handleSubscribe = async (email: string) => {
    // Simulate API call
    console.log('Subscribing email:', email);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate success/error randomly
    if (Math.random() > 0.2) {
      console.log('Subscription successful!');
    } else {
      throw new Error('Subscription failed');
    }
  };

  const handleNavigationClick = (path: string) => {
    console.log('Navigating to:', path);
  };

  return (
    <DemoContainer>
      <Navigation 
        items={mockNavigationItems}
        currentPath="#home"
        onItemClick={handleNavigationClick}
      />
      
      <DemoContent>
        <DemoSection id="home">
          <div>
            <SectionTitle>Welcome to Black & Pink Thrift</SectionTitle>
            <SectionContent>
              Where devilish style meets angelic elegance
            </SectionContent>
          </div>
        </DemoSection>

        <DemoSection id="featured">
          <div>
            <SectionTitle>Featured Collection</SectionTitle>
            <SectionContent>
              Discover our curated selection of unique thrift finds
            </SectionContent>
          </div>
        </DemoSection>

        <DemoSection id="new-arrivals">
          <div>
            <SectionTitle>New Arrivals</SectionTitle>
            <SectionContent>
              Fresh finds added daily from our Instagram feed
            </SectionContent>
          </div>
        </DemoSection>

        <DemoSection id="story">
          <div>
            <SectionTitle>Our Story</SectionTitle>
            <SectionContent>
              Woman-run, ethically curated fashion with soul
            </SectionContent>
          </div>
        </DemoSection>

        <DemoSection id="contact">
          <div>
            <SectionTitle>Get in Touch</SectionTitle>
            <SectionContent>
              Connect with us through social media or subscribe for updates
            </SectionContent>
          </div>
        </DemoSection>
      </DemoContent>

      <Footer
        socialLinks={mockSocialLinks}
        quickLinks={mockQuickLinks}
        onSubscribe={handleSubscribe}
      />
    </DemoContainer>
  );
};