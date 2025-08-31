import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { themeOptions } from '../themes';
import { ThemePreview } from './ThemePreview';
import { ThemeType, ThemeOption } from '../types';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

// Styled Components
const SwitcherContainer = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  font-family: var(--font-body);
`;

const SwitcherToggle = styled.button<{ isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--color-surface);
  color: var(--color-text);
  border: 2px solid var(--color-border);
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: var(--transition-hover);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px var(--color-primary)20;
  min-width: 180px;
  justify-content: space-between;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px var(--color-accent)30;
    border-color: var(--color-accent);
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent)30;
  }

  .arrow {
    transition: transform var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
    transform: ${({ isOpen }) => isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
  }
`;

const SwitcherDropdown = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: 12px;
  box-shadow: 0 8px 32px var(--color-primary)25;
  backdrop-filter: blur(20px);
  overflow: hidden;
  transition: var(--transition-theme);
  min-width: 280px;
  
  ${({ isOpen }) => isOpen ? css`
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
    animation: ${fadeIn} 0.3s ease-out;
  ` : css`
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
  `}
`;

const SwitcherHeader = styled.div`
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(135deg, var(--color-primary)10, var(--color-accent)10);
`;

const SwitcherTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
  text-align: center;
`;

const ThemeOptionContainer = styled.div`
  padding: 0.5rem;
`;

const ThemeOption = styled.button<{ 
  isActive: boolean; 
  isHovered: boolean;
  colors: { primary: string; secondary: string; accent: string; background: string; text: string };
}>`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background: ${({ isActive, isHovered, colors }) => 
    isActive ? `linear-gradient(135deg, ${colors.primary}20, ${colors.accent}20)` :
    isHovered ? `linear-gradient(135deg, ${colors.primary}10, ${colors.accent}10)` :
    'transparent'};
  color: var(--color-text);
  border: 2px solid ${({ isActive, colors }) => 
    isActive ? colors.accent : 'transparent'};
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: var(--transition-hover);
  position: relative;
  overflow: hidden;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    transform: translateX(4px);
    border-color: ${({ colors }) => colors.accent};
  }

  &:focus {
    outline: none;
    border-color: ${({ colors }) => colors.accent};
    box-shadow: 0 0 0 2px ${({ colors }) => colors.accent}30;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  ${({ isActive }) => isActive && css`
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -200px;
      width: 200px;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        var(--color-accent)30,
        transparent
      );
      animation: ${shimmer} 2s infinite;
    }
  `}
`;

const ColorPreview = styled.div<{ colors: { primary: string; secondary: string; accent: string } }>`
  display: flex;
  gap: 2px;
  align-items: center;
`;

const ColorSwatch = styled.div<{ color: string }>`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: ${({ color }) => color};
  border: 2px solid var(--color-border);
  transition: var(--transition-hover);
  
  ${ThemeOption}:hover & {
    transform: scale(1.1);
  }
`;

const ThemeInfo = styled.div`
  flex: 1;
`;

const ThemeName = styled.div`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const ThemeDescription = styled.div`
  font-size: 0.75rem;
  opacity: 0.7;
  line-height: 1.3;
`;

const ActiveIndicator = styled.div<{ isActive: boolean }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${({ isActive }) => 
    isActive ? 'var(--color-accent)' : 'transparent'};
  border: 2px solid var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-hover);
  
  &::after {
    content: '✓';
    color: var(--color-background);
    font-size: 0.75rem;
    font-weight: bold;
    opacity: ${({ isActive }) => isActive ? 1 : 0};
    transition: opacity var(--duration-hover, 0.3s) var(--easing-hover, ease-out);
  }

  ${({ isActive }) => isActive && css`
    animation: ${pulse} 2s infinite;
  `}
`;

const LoadingOverlay = styled.div<{ isVisible: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--color-surface)90;
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text);
  transition: var(--transition-theme);
  opacity: ${({ isVisible }) => isVisible ? 1 : 0};
  visibility: ${({ isVisible }) => isVisible ? 'visible' : 'hidden'};
`;

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ className }) => {
  const { themeType, setTheme, isTransitioning, currentTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredTheme, setHoveredTheme] = useState<string | null>(null);
  const [previewTheme, setPreviewTheme] = useState<ThemeOption | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        toggleRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !toggleRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleThemeChange = (newTheme: ThemeType) => {
    if (!isTransitioning && newTheme !== themeType) {
      setTheme(newTheme);
      setIsOpen(false);
      setPreviewTheme(null);
    }
  };

  const handleThemeHover = (theme: ThemeOption) => {
    setHoveredTheme(theme.id);
    setPreviewTheme(theme);
    
    // Clear any existing timeout
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
    }
    
    // Show preview after 1 second of hovering
    const timeout = setTimeout(() => {
      if (theme.id !== themeType) {
        setShowPreview(true);
      }
    }, 1000);
    
    setHoverTimeout(timeout);
  };

  const handleThemeLeave = () => {
    setHoveredTheme(null);
    
    // Clear hover timeout
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    
    // Hide preview after a short delay
    setTimeout(() => {
      setPreviewTheme(null);
      setShowPreview(false);
    }, 200);
  };

  const handlePreviewClose = () => {
    setShowPreview(false);
    setPreviewTheme(null);
  };

  const currentThemeOption = themeOptions.find(option => option.id === themeType);

  return (
    <SwitcherContainer className={className}>
      <SwitcherToggle
        ref={toggleRef}
        isOpen={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Theme switcher"
      >
        <div>
          <ColorPreview colors={currentThemeOption?.colors || currentTheme.colors}>
            <ColorSwatch color={currentTheme.colors.primary} />
            <ColorSwatch color={currentTheme.colors.accent} />
          </ColorPreview>
        </div>
        <span>{currentThemeOption?.name || 'Theme'}</span>
        <span className="arrow">▼</span>
      </SwitcherToggle>

      <SwitcherDropdown ref={dropdownRef} isOpen={isOpen} role="listbox">
        <SwitcherHeader>
          <SwitcherTitle>
            {isTransitioning ? 'Switching Theme...' : 'Choose Your Style'}
          </SwitcherTitle>
        </SwitcherHeader>

        <ThemeOptionContainer>
          {themeOptions.map((theme) => (
            <ThemeOption
              key={theme.id}
              isActive={themeType === theme.id}
              isHovered={hoveredTheme === theme.id}
              colors={theme.colors}
              onClick={() => handleThemeChange(theme.id as ThemeType)}
              onMouseEnter={() => handleThemeHover(theme)}
              onMouseLeave={handleThemeLeave}
              disabled={isTransitioning}
              role="option"
              aria-selected={themeType === theme.id}
              title={theme.preview}
            >
              <ColorPreview colors={theme.colors}>
                <ColorSwatch color={theme.colors.primary} />
                <ColorSwatch color={theme.colors.secondary} />
                <ColorSwatch color={theme.colors.accent} />
              </ColorPreview>
              
              <ThemeInfo>
                <ThemeName>{theme.name}</ThemeName>
                <ThemeDescription>{theme.preview}</ThemeDescription>
              </ThemeInfo>
              
              <ActiveIndicator isActive={themeType === theme.id} />
            </ThemeOption>
          ))}
        </ThemeOptionContainer>

        <LoadingOverlay isVisible={isTransitioning}>
          Applying theme...
        </LoadingOverlay>
      </SwitcherDropdown>

      <ThemePreview
        theme={previewTheme}
        isVisible={showPreview}
        onClose={handlePreviewClose}
      />
    </SwitcherContainer>
  );
};