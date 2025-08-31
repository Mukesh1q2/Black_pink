import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { ChatMessage } from '../../../types/user';

interface ChatWindowProps {
  isOpen: boolean;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onClose: () => void;
  personality: 'angel' | 'devil' | 'neutral';
  position: 'bottom-right' | 'bottom-left';
  isTyping?: boolean;
}

// Animation keyframes
const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const slideDown = keyframes`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
`;

const typingDots = keyframes`
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-10px);
  }
`;

const messageSlideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

// Styled components
const ChatContainer = styled.div<{
  isOpen: boolean;
  position: 'bottom-right' | 'bottom-left';
}>`
  position: fixed;
  ${props => props.position === 'bottom-right' ? 'right: 20px;' : 'left: 20px;'}
  bottom: 90px;
  width: 350px;
  height: 500px;
  background: ${props => props.theme.colors.surface};
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  z-index: 999;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.border};
  
  animation: ${props => props.isOpen ? slideUp : slideDown} 0.3s ease-out;
  
  ${props => !props.isOpen && css`
    pointer-events: none;
    opacity: 0;
  `}

  @media (max-width: 768px) {
    width: calc(100vw - 40px);
    height: 400px;
    ${props => props.position === 'bottom-right' ? 'right: 20px;' : 'left: 20px;'}
  }
`;

const ChatHeader = styled.div<{
  personality: 'angel' | 'devil' | 'neutral';
}>`
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  
  ${props => {
    switch (props.personality) {
      case 'angel':
        return css`
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          color: #333;
        `;
      case 'devil':
        return css`
          background: linear-gradient(135deg, #ff1744 0%, #d50000 100%);
          color: white;
        `;
      default:
        return css`
          background: ${props.theme.colors.primary};
          color: ${props.theme.colors.text};
        `;
    }
  }}
`;

const ChatTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const NyraAvatar = styled.div<{
  personality: 'angel' | 'devil' | 'neutral';
}>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  
  ${props => {
    switch (props.personality) {
      case 'angel':
        return css`
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
        `;
      case 'devil':
        return css`
          background: linear-gradient(135deg, #000000 0%, #333333 100%);
        `;
      default:
        return css`
          background: linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%);
        `;
    }
  }}
`;

const ChatTitleText = styled.div`
  h4 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
  }
  
  p {
    margin: 0;
    font-size: 0.75rem;
    opacity: 0.8;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  font-size: 1.2rem;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: scale(1.1);
  }
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: ${props => props.theme.colors.background};
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.border};
    border-radius: 3px;
  }
`;

const MessageBubble = styled.div<{
  sender: 'user' | 'nyra';
  personality?: 'angel' | 'devil' | 'neutral';
}>`
  max-width: 80%;
  padding: 0.75rem 1rem;
  border-radius: 18px;
  font-size: 0.9rem;
  line-height: 1.4;
  animation: ${messageSlideIn} 0.3s ease-out;
  
  ${props => props.sender === 'user' ? css`
    align-self: flex-end;
    background: ${props.theme.colors.primary};
    color: ${props.theme.colors.background};
    border-bottom-right-radius: 6px;
  ` : css`
    align-self: flex-start;
    border-bottom-left-radius: 6px;
    
    ${props.personality === 'angel' ? css`
      background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
      color: #333;
      border: 1px solid #ffd700;
    ` : props.personality === 'devil' ? css`
      background: linear-gradient(135deg, #ff1744 0%, #d50000 100%);
      color: white;
    ` : css`
      background: ${props.theme.colors.surface};
      color: ${props.theme.colors.text};
      border: 1px solid ${props.theme.colors.border};
    `}
  `}
`;

const MessageTime = styled.div`
  font-size: 0.7rem;
  opacity: 0.6;
  margin-top: 0.25rem;
  text-align: ${props => props.sender === 'user' ? 'right' : 'left'};
`;

const TypingIndicator = styled.div`
  align-self: flex-start;
  padding: 0.75rem 1rem;
  border-radius: 18px;
  border-bottom-left-radius: 6px;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  display: flex;
  gap: 0.25rem;
  align-items: center;
`;

const TypingDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${props => props.theme.colors.text};
  opacity: 0.6;
  animation: ${typingDots} 1.4s infinite;
  
  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  &:nth-child(3) {
    animation-delay: 0.4s;
  }
`;

const InputContainer = styled.div`
  padding: 1rem;
  border-top: 1px solid ${props => props.theme.colors.border};
  background: ${props => props.theme.colors.surface};
`;

const InputForm = styled.form`
  display: flex;
  gap: 0.5rem;
  align-items: flex-end;
`;

const MessageInput = styled.textarea`
  flex: 1;
  padding: 0.75rem;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 12px;
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  font-size: 0.9rem;
  font-family: inherit;
  resize: none;
  min-height: 20px;
  max-height: 80px;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 2px ${props => props.theme.colors.primary}20;
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.text};
    opacity: 0.5;
  }
`;

const SendButton = styled.button<{
  personality: 'angel' | 'devil' | 'neutral';
}>`
  padding: 0.75rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.2s ease;
  min-width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  ${props => {
    switch (props.personality) {
      case 'angel':
        return css`
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
          color: #333;
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
          }
        `;
      case 'devil':
        return css`
          background: linear-gradient(135deg, #ff1744 0%, #d50000 100%);
          color: white;
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(255, 23, 68, 0.3);
          }
        `;
      default:
        return css`
          background: ${props.theme.colors.primary};
          color: ${props.theme.colors.background};
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px ${props.theme.colors.primary}30;
          }
        `;
    }
  }}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ChatWindow: React.FC<ChatWindowProps> = ({
  isOpen,
  messages,
  onSendMessage,
  onClose,
  personality,
  position,
  isTyping = false
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  }, [inputValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (trimmedValue) {
      onSendMessage(trimmedValue);
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const getPersonalityEmoji = () => {
    switch (personality) {
      case 'angel':
        return '😇';
      case 'devil':
        return '😈';
      default:
        return '💬';
    }
  };

  const getPersonalityTitle = () => {
    switch (personality) {
      case 'angel':
        return 'Nyra (Angel Mode)';
      case 'devil':
        return 'Nyra (Devil Mode)';
      default:
        return 'Nyra';
    }
  };

  const getPersonalitySubtitle = () => {
    switch (personality) {
      case 'angel':
        return 'Angelic elegance at your service';
      case 'devil':
        return 'Devilish style consultant';
      default:
        return 'Your style companion';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) return null;

  return (
    <ChatContainer isOpen={isOpen} position={position}>
      <ChatHeader personality={personality}>
        <ChatTitle>
          <NyraAvatar personality={personality}>
            {getPersonalityEmoji()}
          </NyraAvatar>
          <ChatTitleText>
            <h4>{getPersonalityTitle()}</h4>
            <p>{getPersonalitySubtitle()}</p>
          </ChatTitleText>
        </ChatTitle>
        <CloseButton onClick={onClose} aria-label="Close chat">
          ✕
        </CloseButton>
      </ChatHeader>

      <MessagesContainer>
        {messages.map((message) => (
          <div key={message.id}>
            <MessageBubble
              sender={message.sender}
              personality={message.sender === 'nyra' ? message.personality : undefined}
            >
              {message.content}
            </MessageBubble>
            <MessageTime sender={message.sender}>
              {formatTime(message.timestamp)}
            </MessageTime>
          </div>
        ))}
        
        {isTyping && (
          <TypingIndicator data-testid="typing-indicator">
            <TypingDot />
            <TypingDot />
            <TypingDot />
          </TypingIndicator>
        )}
        
        <div ref={messagesEndRef} />
      </MessagesContainer>

      <InputContainer>
        <InputForm onSubmit={handleSubmit}>
          <MessageInput
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            rows={1}
          />
          <SendButton
            type="submit"
            personality={personality}
            disabled={!inputValue.trim()}
            aria-label="Send message"
          >
            ➤
          </SendButton>
        </InputForm>
      </InputContainer>
    </ChatContainer>
  );
};

export default ChatWindow;