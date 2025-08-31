import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';

interface ChatbotAvatarProps {
  isOpen: boolean;
  onClick: () => void;
  position: 'bottom-right' | 'bottom-left';
  personality: 'angel' | 'devil' | 'neutral';
  autoTransform?: boolean;
}

// Animation keyframes for personality transformation
const angelGlow = keyframes`
  0% { box-shadow: 0 0 20px rgba(255, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(255, 255, 255, 0.6); }
  100% { box-shadow: 0 0 20px rgba(255, 255, 255, 0.3); }
`;

const devilGlow = keyframes`
  0% { box-shadow: 0 0 20px rgba(255, 105, 180, 0.3); }
  50% { box-shadow: 0 0 30px rgba(255, 105, 180, 0.6); }
  100% { box-shadow: 0 0 20px rgba(255, 105, 180, 0.3); }
`;

const transformAnimation = keyframes`
  0% { transform: scale(1) rotate(0deg); }
  25% { transform: scale(1.1) rotate(5deg); }
  50% { transform: scale(1.2) rotate(0deg); }
  75% { transform: scale(1.1) rotate(-5deg); }
  100% { transform: scale(1) rotate(0deg); }
`;

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// Styled components
const AvatarContainer = styled.div<{
  position: 'bottom-right' | 'bottom-left';
  isOpen: boolean;
}>`
  position: fixed;
  ${props => props.position === 'bottom-right' ? 'right: 20px;' : 'left: 20px;'}
  bottom: 20px;
  z-index: 1000;
  cursor: pointer;
  transition: all 0.3s ease-out;
  animation: ${floatAnimation} 3s ease-in-out infinite;
  
  &:hover {
    transform: translateY(-5px) scale(1.05);
  }

  ${props => props.isOpen && css`
    transform: scale(0.9);
  `}

  @media (max-width: 768px) {
    ${props => props.position === 'bottom-right' ? 'right: 15px;' : 'left: 15px;'}
    bottom: 15px;
  }
`;

const Avatar = styled.div<{
  personality: 'angel' | 'devil' | 'neutral';
  isTransforming: boolean;
}>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  transition: all 0.8s ease-in-out;
  position: relative;
  overflow: hidden;
  
  ${props => {
    switch (props.personality) {
      case 'angel':
        return css`
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          color: #ffd700;
          animation: ${angelGlow} 2s ease-in-out infinite;
          border: 2px solid rgba(255, 215, 0, 0.3);
        `;
      case 'devil':
        return css`
          background: linear-gradient(135deg, #ff1744 0%, #d50000 100%);
          color: #ffffff;
          animation: ${devilGlow} 2s ease-in-out infinite;
          border: 2px solid rgba(255, 105, 180, 0.3);
        `;
      default:
        return css`
          background: linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%);
          color: #ffffff;
          border: 2px solid rgba(108, 92, 231, 0.3);
        `;
    }
  }}

  ${props => props.isTransforming && css`
    animation: ${transformAnimation} 0.8s ease-in-out;
  `}

  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    border-radius: 50%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    z-index: -1;
  }

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 24px;
  }
`;

const PersonalityIndicator = styled.div<{
  personality: 'angel' | 'devil' | 'neutral';
}>`
  position: absolute;
  top: -8px;
  right: -8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  border: 2px solid white;
  
  ${props => {
    switch (props.personality) {
      case 'angel':
        return css`
          background: #ffd700;
          color: white;
        `;
      case 'devil':
        return css`
          background: #ff1744;
          color: white;
        `;
      default:
        return css`
          background: #6c5ce7;
          color: white;
        `;
    }
  }}

  @media (max-width: 768px) {
    width: 16px;
    height: 16px;
    font-size: 10px;
    top: -6px;
    right: -6px;
  }
`;

const ChatbotAvatar: React.FC<ChatbotAvatarProps> = ({
  isOpen,
  onClick,
  position,
  personality,
  autoTransform = true
}) => {
  const [currentPersonality, setCurrentPersonality] = useState<'angel' | 'devil' | 'neutral'>(personality);
  const [isTransforming, setIsTransforming] = useState(false);

  // Auto-transform between angel and devil every 2 seconds
  useEffect(() => {
    if (!autoTransform || personality !== 'neutral') return;

    const interval = setInterval(() => {
      setIsTransforming(true);
      
      setTimeout(() => {
        setCurrentPersonality(prev => prev === 'angel' ? 'devil' : 'angel');
        setIsTransforming(false);
      }, 400); // Half of the animation duration
    }, 2000);

    return () => clearInterval(interval);
  }, [autoTransform, personality]);

  // Update personality when prop changes
  useEffect(() => {
    if (personality !== 'neutral') {
      setCurrentPersonality(personality);
    }
  }, [personality]);

  const getAvatarEmoji = () => {
    switch (currentPersonality) {
      case 'angel':
        return '😇';
      case 'devil':
        return '😈';
      default:
        return '💬';
    }
  };

  const getPersonalityIndicator = () => {
    switch (currentPersonality) {
      case 'angel':
        return '👼';
      case 'devil':
        return '👹';
      default:
        return '💭';
    }
  };

  return (
    <AvatarContainer
      position={position}
      isOpen={isOpen}
      onClick={onClick}
      role="button"
      aria-label="Open Nyra chatbot"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <Avatar
        personality={currentPersonality}
        isTransforming={isTransforming}
      >
        {getAvatarEmoji()}
      </Avatar>
      <PersonalityIndicator personality={currentPersonality}>
        {getPersonalityIndicator()}
      </PersonalityIndicator>
    </AvatarContainer>
  );
};

export default ChatbotAvatar;