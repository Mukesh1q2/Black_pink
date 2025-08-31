import { useState, useEffect, useCallback } from 'react';
import { ChatMessage } from '../types/user';
import { ChatService } from '../services/chatService';

interface UseChatOptions {
  personality: 'angel' | 'devil' | 'neutral';
  persistHistory?: boolean;
  maxHistorySize?: number;
}

interface UseChatReturn {
  messages: ChatMessage[];
  isTyping: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearHistory: () => void;
  chatService: ChatService;
}

const CHAT_HISTORY_KEY = 'nyra-chat-history';
const MAX_HISTORY_SIZE = 100;

export const useChat = ({
  personality,
  persistHistory = true,
  maxHistorySize = MAX_HISTORY_SIZE
}: UseChatOptions): UseChatReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatService] = useState(() => new ChatService());

  // Load chat history from localStorage on mount
  useEffect(() => {
    if (persistHistory) {
      try {
        const savedHistory = localStorage.getItem(CHAT_HISTORY_KEY);
        if (savedHistory) {
          const parsedHistory: ChatMessage[] = JSON.parse(savedHistory);
          // Convert timestamp strings back to Date objects
          const processedHistory = parsedHistory.map(msg => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }));
          setMessages(processedHistory);
          
          // Restore history to chat service
          processedHistory.forEach(msg => chatService.addToHistory(msg));
        }
      } catch (error) {
        console.error('Error loading chat history:', error);
      }
    }
  }, [persistHistory, chatService]);

  // Save chat history to localStorage when messages change
  useEffect(() => {
    if (persistHistory && messages.length > 0) {
      try {
        // Limit history size
        const limitedMessages = messages.slice(-maxHistorySize);
        localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(limitedMessages));
      } catch (error) {
        console.error('Error saving chat history:', error);
      }
    }
  }, [messages, persistHistory, maxHistorySize]);

  // Initialize with welcome message if no history exists
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage = chatService.getWelcomeMessage(personality);
      setMessages([welcomeMessage]);
      chatService.addToHistory(welcomeMessage);
    }
  }, [messages.length, personality, chatService]);

  const sendMessage = useCallback(async (content: string) => {
    // Create user message
    const userMessage = chatService.createUserMessage(content);
    
    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    chatService.addToHistory(userMessage);
    
    // Show typing indicator
    setIsTyping(true);
    
    try {
      // Generate response based on personality
      const response = chatService.generateResponse(content, personality);
      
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
        personality
      );
      
      setMessages(prev => [...prev, fallbackMessage]);
      chatService.addToHistory(fallbackMessage);
    } finally {
      setIsTyping(false);
    }
  }, [personality, chatService]);

  const clearHistory = useCallback(() => {
    setMessages([]);
    chatService.clearHistory();
    
    if (persistHistory) {
      localStorage.removeItem(CHAT_HISTORY_KEY);
    }
    
    // Add welcome message after clearing
    const welcomeMessage = chatService.getWelcomeMessage(personality);
    setMessages([welcomeMessage]);
    chatService.addToHistory(welcomeMessage);
  }, [persistHistory, personality, chatService]);

  return {
    messages,
    isTyping,
    sendMessage,
    clearHistory,
    chatService
  };
};