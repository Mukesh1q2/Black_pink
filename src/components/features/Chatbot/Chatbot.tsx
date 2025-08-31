import React, { useState, useCallback, useEffect } from 'react';
import styled from 'styled-components';
import ChatbotAvatar from './ChatbotAvatar';
import ChatWindow from './ChatWindow';
import { ChatbotProps } from '../../../types/components';
import { ChatMessage } from '../../../types/user';
import { ChatService } from '../../../services/chatService';

const ChatbotContainer = styled.div`
  position: relative;
  z-index: 1000;
`;

const Chatbot: React.FC<ChatbotProps> = ({
  isOpen: initialIsOpen = false,
  position = 'bottom-right',
  personality = 'neutral',
  onToggle,
  onSendMessage,
  messages: externalMessages = []
}) => {
  const [isOpen, setIsOpen] = useState(initialIsOpen);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentPersonality, setCurrentPersonality] = useState(personality);
  const [chatService] = useState(() => new ChatService());

  // Auto-transform personality every 2 seconds when neutral and chat is closed
  useEffect(() => {
    if (personality !== 'neutral' || isOpen) {
      setCurrentPersonality(personality);
      return;
    }

    const interval = setInterval(() => {
      setCurrentPersonality(prev => prev === 'angel' ? 'devil' : 'angel');
    }, 2000);

    return () => clearInterval(interval);
  }, [personality, isOpen]);

  // Initialize chat with welcome message when opened for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = chatService.getWelcomeMessage(currentPersonality);
      setMessages([welcomeMessage]);
      chatService.addToHistory(welcomeMessage);
    }
  }, [isOpen, messages.length, currentPersonality, chatService]);

  // Use external messages if provided
  useEffect(() => {
    if (externalMessages.length > 0) {
      setMessages(externalMessages);
    }
  }, [externalMessages]);

  const handleToggle = useCallback(() => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    
    // When opening, fix personality to current state
    if (newIsOpen && personality === 'neutral') {
      // Keep the current personality when chat opens
    }
    
    onToggle?.();
  }, [isOpen, onToggle, personality]);

  const handleSendMessage = useCallback(async (messageContent: string) => {
    // Create user message
    const userMessage = chatService.createUserMessage(messageContent);
    
    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    chatService.addToHistory(userMessage);
    
    // Call external handler if provided
    onSendMessage?.(messageContent);
    
    // Show typing indicator
    setIsTyping(true);
    
    try {
      // Generate response based on current personality
      const response = chatService.generateResponse(messageContent, currentPersonality);
      
      // Simulate typing delay
      await chatService.simulateTyping(response.delay);
      
      // Create and add Nyra's response
      const nyraMessage = chatService.createNyraMessage(response.message, response.personality);
      
      setMessages(prev => [...prev, nyraMessage]);
      chatService.addToHistory(nyraMessage);
      
    } catch (error) {
      console.error('Error generating chat response:', error);
      
      // Fallback response
      const fallbackMessage = chatService.createNyraMessage(
        "Oops! Something went wrong. But I'm still here to help you! 💫",
        currentPersonality
      );
      
      setMessages(prev => [...prev, fallbackMessage]);
      chatService.addToHistory(fallbackMessage);
    } finally {
      setIsTyping(false);
    }
  }, [currentPersonality, onSendMessage, chatService]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    onToggle?.();
  }, [onToggle]);

  return (
    <ChatbotContainer>
      <ChatbotAvatar
        isOpen={isOpen}
        onClick={handleToggle}
        position={position}
        personality={currentPersonality}
        autoTransform={personality === 'neutral' && !isOpen}
      />
      
      <ChatWindow
        isOpen={isOpen}
        messages={messages}
        onSendMessage={handleSendMessage}
        onClose={handleClose}
        personality={currentPersonality}
        position={position}
        isTyping={isTyping}
      />
    </ChatbotContainer>
  );
};

export default Chatbot;