import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FooterProps, QuickLink } from '../../types/components';
import type { SocialLink as SocialLinkType } from '../../types/components';

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.surface || theme.colors.background};
  border-top: 1px solid ${({ theme }) => theme.colors.border || theme.colors.accent};
  padding: 3rem 2rem 2rem;
  margin-top: 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2rem 1rem 1.5rem;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SectionTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.headingFont};
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 1rem 0;
`;

const MissionStatement = styled.p`
  font-family: ${({ theme }) => theme.typography.accentFont || theme.typography.headingFont};
  font-size: ${({ theme }) => theme.typography.sizes.xl};
  font-style: italic;
  color: ${({ theme }) => theme.colors.accent};
  margin: 0;
  line-height: 1.4;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.lg};
  }
`;

const SocialLinksContainer = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

const SocialLinkStyled = styled(motion.a)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  text-decoration: none;
  font-size: 1.5rem;
  transition: all ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const QuickLinksContainer = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const QuickLinkItem = styled(motion.a)`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-weight: ${({ theme }) => theme.typography.weights.normal};
  transition: color ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  cursor: pointer;
  
  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const SubscriptionForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const EmailInput = styled.input`
  padding: 0.75rem 1rem;
  border: 2px solid ${({ theme }) => theme.colors.border || theme.colors.primary};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-family: ${({ theme }) => theme.typography.bodyFont};
  transition: border-color ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.text}80;
  }
`;

const SubscribeButton = styled(motion.button)`
  padding: 0.75rem 1.5rem;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  border: none;
  border-radius: 8px;
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  font-family: ${({ theme }) => theme.typography.bodyFont};
  cursor: pointer;
  transition: all ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent};
    transform: translateY(-1px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const FormMessage = styled.div<{ type: 'error' | 'success' }>`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ type, theme }) => type === 'error' ? '#ef4444' : theme.colors.accent};
  margin-top: 0.5rem;
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border || theme.colors.primary}40;
  color: ${({ theme }) => theme.colors.text}80;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;

// Social media icons mapping
const socialIcons: Record<string, string> = {
  instagram: '📷',
  facebook: '📘',
  twitter: '🐦',
  pinterest: '📌',
  tiktok: '🎵'
};

const Footer: React.FC<FooterProps> = ({
  socialLinks,
  onSubscribe,
  quickLinks
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Please enter your email address' });
      return;
    }
    
    if (!validateEmail(email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      if (onSubscribe) {
        await onSubscribe(email);
        setMessage({ type: 'success', text: 'Thank you for subscribing!' });
        setEmail('');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickLinkClick = (href: string, external?: boolean) => {
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      // Smooth scroll to section
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <SectionTitle>Our Mission</SectionTitle>
          <MissionStatement>
            "Ethically sourced, lovingly curated"
          </MissionStatement>
          <SocialLinksContainer>
            {socialLinks.map((link, index) => (
              <SocialLinkStyled
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {socialIcons[link.platform] || '🔗'}
              </SocialLinkStyled>
            ))}
          </SocialLinksContainer>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Quick Links</SectionTitle>
          <QuickLinksContainer>
            {quickLinks.map((link, index) => (
              <QuickLinkItem
                key={link.href}
                onClick={() => handleQuickLinkClick(link.href, link.external)}
                whileHover={{ x: 5 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.label}
              </QuickLinkItem>
            ))}
          </QuickLinksContainer>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Stay Updated</SectionTitle>
          <SubscriptionForm onSubmit={handleSubscribe}>
            <EmailInput
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
            <SubscribeButton
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </SubscribeButton>
            {message && (
              <FormMessage type={message.type}>
                {message.text}
              </FormMessage>
            )}
          </SubscriptionForm>
        </FooterSection>
      </FooterContent>
      
      <Copyright>
        © {new Date().getFullYear()} Black & Pink Thrift Store. All rights reserved.
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;