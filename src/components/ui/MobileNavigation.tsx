import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { NavigationItem } from '../../types/components';
import { media } from '../../utils/responsive';

interface MobileNavigationProps {
  items: NavigationItem[];
  currentPath?: string;
  onItemClick?: (path: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  logo?: React.ReactNode;
}

const MobileNavContainer = styled.nav`
  display: none;
  
  ${media.mobile} {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: ${({ theme }) => theme.colors.background}95;
    backdrop-filter: blur(10px);
    border-bottom: 1px solid ${({ theme }) => theme.colors.border || theme.colors.accent}40;
    padding: 1rem;
  }
`;

const MobileNavHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MobileNavLogo = styled.div`
  font-family: ${({ theme }) => theme.typography.headingFont};
  font-size: ${({ theme }) => theme.typography.sizes.xl};
  font-weight: ${({ theme }) => theme.typography.weights.bold};
  color: ${({ theme }) => theme.colors.text};
`;

const MobileMenuButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const HamburgerIcon = styled.div<{ $isOpen: boolean }>`
  width: 24px;
  height: 20px;
  position: relative;
  transform: rotate(0deg);
  transition: 0.3s ease-in-out;
  cursor: pointer;
  
  span {
    display: block;
    position: absolute;
    height: 3px;
    width: 100%;
    background: ${({ theme }) => theme.colors.text};
    border-radius: 3px;
    opacity: 1;
    left: 0;
    transform: rotate(0deg);
    transition: 0.25s ease-in-out;
    
    &:nth-child(1) {
      top: ${({ $isOpen }) => $isOpen ? '9px' : '0px'};
      transform: ${({ $isOpen }) => $isOpen ? 'rotate(135deg)' : 'rotate(0deg)'};
    }
    
    &:nth-child(2) {
      top: 9px;
      opacity: ${({ $isOpen }) => $isOpen ? '0' : '1'};
      left: ${({ $isOpen }) => $isOpen ? '-60px' : '0'};
    }
    
    &:nth-child(3) {
      top: ${({ $isOpen }) => $isOpen ? '9px' : '18px'};
      transform: ${({ $isOpen }) => $isOpen ? 'rotate(-135deg)' : 'rotate(0deg)'};
    }
  }
`;

const MobileNavMenu = styled(motion.div)`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border || theme.colors.accent}40;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-height: calc(100vh - 80px);
  overflow-y: auto;
`;

const MobileNavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 1rem 0;
`;

const MobileNavItem = styled(motion.li)<{ $isActive: boolean }>`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border || theme.colors.secondary}40;
  
  &:last-child {
    border-bottom: none;
  }
`;

const MobileNavLink = styled.a<{ $isActive: boolean }>`
  display: block;
  padding: 1rem 1.5rem;
  color: ${({ theme, $isActive }) => $isActive ? theme.colors.accent : theme.colors.text};
  text-decoration: none;
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme, $isActive }) => 
    $isActive ? theme.typography.weights.semibold : theme.typography.weights.normal
  };
  font-family: ${({ theme }) => theme.typography.bodyFont};
  cursor: pointer;
  transition: all ${({ theme }) => theme.animations.hover.duration}ms ${({ theme }) => theme.animations.hover.easing};
  position: relative;
  
  &:hover {
    background: ${({ theme }) => theme.colors.surface || theme.colors.secondary}40;
    color: ${({ theme }) => theme.colors.accent};
  }
  
  &:active {
    background: ${({ theme }) => theme.colors.surface || theme.colors.secondary}60;
  }
  
  ${({ $isActive, theme }) => $isActive && `
    background: ${theme.colors.accent}10;
    
    &::after {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: ${theme.colors.accent};
    }
  `}
`;

const MobileNavOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  backdrop-filter: blur(2px);
`;

const MobileNavFooter = styled.div`
  padding: 1rem 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border || theme.colors.secondary}40;
  background: ${({ theme }) => theme.colors.surface || theme.colors.secondary}20;
`;

const MobileNavFooterText = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.7;
  text-align: center;
  font-style: italic;
`;

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  items,
  currentPath,
  onItemClick,
  isOpen,
  onToggle,
  logo
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Prevent body scroll when menu is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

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
    
    // Close menu after click
    onToggle();
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (isOpen) {
      onToggle();
    }
  };

  if (!mounted) return null;

  return (
    <>
      <MobileNavContainer>
        <MobileNavHeader>
          <MobileNavLogo onClick={handleLogoClick}>
            {logo || 'B&P'}
          </MobileNavLogo>
          
          <MobileMenuButton
            onClick={onToggle}
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
          >
            <HamburgerIcon $isOpen={isOpen}>
              <span></span>
              <span></span>
              <span></span>
            </HamburgerIcon>
          </MobileMenuButton>
        </MobileNavHeader>

        <AnimatePresence>
          {isOpen && (
            <MobileNavMenu
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <MobileNavList>
                {items.map((item, index) => (
                  <MobileNavItem
                    key={item.path}
                    $isActive={currentPath === item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <MobileNavLink
                      $isActive={currentPath === item.path}
                      onClick={() => handleItemClick(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleItemClick(item);
                        }
                      }}
                    >
                      {item.label}
                    </MobileNavLink>
                  </MobileNavItem>
                ))}
              </MobileNavList>
              
              <MobileNavFooter>
                <MobileNavFooterText>
                  Ethically sourced, lovingly curated
                </MobileNavFooterText>
              </MobileNavFooter>
            </MobileNavMenu>
          )}
        </AnimatePresence>
      </MobileNavContainer>

      <AnimatePresence>
        {isOpen && (
          <MobileNavOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onToggle}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNavigation;