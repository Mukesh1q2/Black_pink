import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { ThemeOption } from '../types';

const previewAnimation = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const PreviewContainer = styled.div<{ 
  isVisible: boolean;
  colors: { primary: string; secondary: string; background: string; text: string; accent: string };
}>`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 320px;
  height: 200px;
  background: ${({ colors }) => colors.background};
  border: 2px solid ${({ colors }) => colors.accent};
  border-radius: 16px;
  box-shadow: 0 20px 40px ${({ colors }) => colors.primary}40;
  z-index: 10000;
  overflow: hidden;
  transition: all 0.3s ease-out;
  opacity: ${({ isVisible }) => isVisible ? 1 : 0};
  visibility: ${({ isVisible }) => isVisible ? 'visible' : 'hidden'};
  animation: ${({ isVisible }) => isVisible ? previewAnimation : 'none'} 0.3s ease-out;
  backdrop-filter: blur(20px);
`;

const PreviewHeader = styled.div<{ colors: { primary: string; accent: string; text: string } }>`
  background: linear-gradient(135deg, ${({ colors }) => colors.primary}, ${({ colors }) => colors.accent});
  color: ${({ colors }) => colors.text === '#ffffff' ? '#ffffff' : colors.primary === '#ffffff' ? '#000000' : '#ffffff'};
  padding: 1rem;
  text-align: center;
  font-weight: 600;
  font-size: 0.875rem;
`;

const PreviewContent = styled.div<{ colors: { background: string; text: string; accent: string } }>`
  padding: 1rem;
  background: ${({ colors }) => colors.background};
  color: ${({ colors }) => colors.text};
  height: calc(100% - 60px);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const PreviewText = styled.p<{ colors: { text: string } }>`
  margin: 0;
  font-size: 0.75rem;
  line-height: 1.4;
  color: ${({ colors }) => colors.text};
  opacity: 0.9;
`;

const PreviewButton = styled.button<{ colors: { accent: string; background: string } }>`
  background: ${({ colors }) => colors.accent};
  color: ${({ colors }) => colors.background};
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  align-self: flex-start;

  &:hover {
    transform: translateY(-1px);
    opacity: 0.9;
  }
`;

const PreviewClose = styled.button<{ colors: { text: string } }>`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: transparent;
  border: none;
  color: ${({ colors }) => colors.text === '#ffffff' ? '#ffffff' : colors.primary === '#ffffff' ? '#000000' : '#ffffff'};
  font-size: 1.25rem;
  cursor: pointer;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

interface ThemePreviewProps {
  theme: ThemeOption | null;
  isVisible: boolean;
  onClose: () => void;
}

export const ThemePreview: React.FC<ThemePreviewProps> = ({ 
  theme, 
  isVisible, 
  onClose 
}) => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isVisible) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isVisible, onClose]);

  if (!shouldRender || !theme) return null;

  return (
    <PreviewContainer isVisible={isVisible} colors={theme.colors}>
      <PreviewClose colors={theme.colors} onClick={onClose}>
        ×
      </PreviewClose>
      
      <PreviewHeader colors={theme.colors}>
        {theme.name} Preview
      </PreviewHeader>
      
      <PreviewContent colors={theme.colors}>
        <PreviewText colors={theme.colors}>
          {theme.preview}
        </PreviewText>
        <PreviewText colors={theme.colors}>
          Experience the elegant color palette and sophisticated styling of this theme.
        </PreviewText>
        <PreviewButton colors={theme.colors}>
          Sample Button
        </PreviewButton>
      </PreviewContent>
    </PreviewContainer>
  );
};