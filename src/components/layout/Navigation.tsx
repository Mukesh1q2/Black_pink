import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { NavigationProps, NavigationItem } from '../../types/components';
import { useResponsive } from '../../hooks/useResponsive';
import { media } from '../../utils/responsive';
import { MobileNavigation } from '../ui/MobileNavigation';

const NavigationContainer = styled.nav<{ isScrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${({ theme, isScrolled }) => 
    isScrolled 
      ? `${theme.colors.background}95` 
      : 'transparent'
  };
  backdrop-filter: ${({ isScrolled }) => isScrolled ? 'blur(10px)' : 'none'};
  border-bottom: ${({ theme, isScrolled }) => 
    isScrolled 
      ? `1px solid ${theme.colors.border || theme.colors.primary}40` 
      : 'none'
  };
  transition: all ${({ theme }) => theme.animations.theme.duration}ms ${({ theme }) => theme.animations.theme.easing};
  padding: 1rem 2rem;
  
  ${media.down.tablet} {
    display: none;
  }
  
  ${media.up.tablet} {
    display: block;
    padding: 0.75rem 1rem;
  }
  
  ${media.up.desktop} {
    padding: 1rem 2rem;
  }
`;

const NavigationContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(motion.div)`
  font-family: ${({ theme }) => theme.typography.headingFont};
  font-size: ${({ theme }) => theme.typography.sizes['2xl']};
  font-weight: ${({ theme }) => theme.typography.weights.bold};
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.sizes.xl};
  }
`;

const NavigationList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
  
  ${media.up.tablet} {
    gap: 1.5rem;
  }
  
  ${media.up.desktop} {
    gap: 2rem;
  }
`;

const NavigationListItem = styled(motion.li)<{ isActive: boolean }>`
  position: relative;
`;

const NavigationLink = styled.a<{ isActive: boolean }>`
  color: ${({ theme, isActive }) => isActive ? theme.colors.accent : theme.colors.text};
  text-decoration: none;
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-weight: ${({ theme, isActive }) => 
    isActive ? theme.typography.weights.semibold : theme.typography.weights.normal
  };
  font-family: ${({ theme }) => theme.typography.bodyFont};
  cursor: pointer;
  transition: color ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  position: relative;
  
  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: ${({ isActive }) => isActive ? '100%' : '0'};
    height: 2px;
    background: ${({ theme }) => theme.colors.accent};
    transition: width ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  }
  
  &:hover::after {
    width: 100%;
  }
`;



export const Navigation: React.FC<NavigationProps> = ({
  items,
  currentPath,
  onItemClick
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isMobile } = useResponsive();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleItemClick = (item: NavigationItem) => {
    if (onItemClick) {
      onItemClick(item.path);
    } else {
      // Default smooth scroll behavior
      const element = document.querySelector(item.path);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMobileToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Render mobile navigation for mobile devices
  if (isMobile) {
    return (
      <MobileNavigation
        items={items}
        currentPath={currentPath}
        onItemClick={onItemClick}
        isOpen={isMobileMenuOpen}
        onToggle={handleMobileToggle}
        logo="B&P"
      />
    );
  }

  // Render desktop navigation for larger screens
  return (
    <NavigationContainer isScrolled={isScrolled}>
      <NavigationContent>
        <Logo
          onClick={handleLogoClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          B&P
        </Logo>

        <NavigationList>
          <AnimatePresence>
            {items.map((item, index) => (
              <NavigationListItem
                key={item.path}
                isActive={currentPath === item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <NavigationLink
                  isActive={currentPath === item.path}
                  onClick={() => handleItemClick(item)}
                >
                  {item.label}
                </NavigationLink>
              </NavigationListItem>
            ))}
          </AnimatePresence>
        </NavigationList>
      </NavigationContent>
    </NavigationContainer>
  );
};