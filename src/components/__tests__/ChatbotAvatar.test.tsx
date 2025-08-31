import React from 'react';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { render } from '../../utils/testUtils';
import ChatbotAvatar from '../features/ChatbotAvatar';

describe('ChatbotAvatar', () => {
  const initialState = {
    chat: {
      isOpen: false,
      messages: [],
      currentPersonality: 'neutral' as const,
      isTyping: false,
      loading: false,
      error: null,
    },
  };

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders chatbot avatar', () => {
    render(<ChatbotAvatar />, { initialState });
    
    expect(screen.getByTestId('chatbot-avatar')).toBeInTheDocument();
  });

  it('cycles between angel and devil personalities', async () => {
    render(<ChatbotAvatar />, { initialState });
    
    const avatar = screen.getByTestId('chatbot-avatar');
    
    // Initially neutral
    expect(avatar).toHaveAttribute('data-personality', 'neutral');
    
    // Fast-forward 2 seconds
    jest.advanceTimersByTime(2000);
    
    await waitFor(() => {
      expect(avatar).toHaveAttribute('data-personality', 'angel');
    });
    
    // Fast-forward another 2 seconds
    jest.advanceTimersByTime(2000);
    
    await waitFor(() => {
      expect(avatar).toHaveAttribute('data-personality', 'devil');
    });
    
    // Fast-forward another 2 seconds
    jest.advanceTimersByTime(2000);
    
    await waitFor(() => {
      expect(avatar).toHaveAttribute('data-personality', 'angel');
    });
  });

  it('opens chat when clicked', async () => {
    render(<ChatbotAvatar />, { initialState });
    
    const avatar = screen.getByTestId('chatbot-avatar');
    fireEvent.click(avatar);
    
    await waitFor(() => {
      expect(screen.getByTestId('chat-window')).toBeInTheDocument();
    });
  });

  it('shows hover effects', async () => {
    render(<ChatbotAvatar />, { initialState });
    
    const avatar = screen.getByTestId('chatbot-avatar');
    
    fireEvent.mouseEnter(avatar);
    
    await waitFor(() => {
      expect(avatar).toHaveClass('hovered');
    });
    
    fireEvent.mouseLeave(avatar);
    
    await waitFor(() => {
      expect(avatar).not.toHaveClass('hovered');
    });
  });

  it('pauses personality cycling when chat is open', async () => {
    const openChatState = {
      ...initialState,
      chat: {
        ...initialState.chat,
        isOpen: true,
      },
    };
    
    render(<ChatbotAvatar />, { initialState: openChatState });
    
    const avatar = screen.getByTestId('chatbot-avatar');
    
    // Should maintain current personality when chat is open
    expect(avatar).toHaveAttribute('data-personality', 'neutral');
    
    // Fast-forward time - personality should not change
    jest.advanceTimersByTime(5000);
    
    expect(avatar).toHaveAttribute('data-personality', 'neutral');
  });

  it('resumes personality cycling when chat is closed', async () => {
    const { rerender } = render(<ChatbotAvatar />, { 
      initialState: {
        ...initialState,
        chat: {
          ...initialState.chat,
          isOpen: true,
        },
      }
    });
    
    // Close chat
    rerender(<ChatbotAvatar />);
    
    const avatar = screen.getByTestId('chatbot-avatar');
    
    // Fast-forward time - personality should start cycling again
    jest.advanceTimersByTime(2000);
    
    await waitFor(() => {
      expect(avatar).toHaveAttribute('data-personality', 'angel');
    });
  });

  it('handles keyboard interaction', async () => {
    render(<ChatbotAvatar />, { initialState });
    
    const avatar = screen.getByTestId('chatbot-avatar');
    
    // Focus and press Enter
    avatar.focus();
    fireEvent.keyDown(avatar, { key: 'Enter' });
    
    await waitFor(() => {
      expect(screen.getByTestId('chat-window')).toBeInTheDocument();
    });
  });

  it('shows different visual states for each personality', async () => {
    render(<ChatbotAvatar />, { initialState });
    
    const avatar = screen.getByTestId('chatbot-avatar');
    
    // Test angel personality
    jest.advanceTimersByTime(2000);
    await waitFor(() => {
      expect(avatar).toHaveClass('angel-personality');
    });
    
    // Test devil personality
    jest.advanceTimersByTime(2000);
    await waitFor(() => {
      expect(avatar).toHaveClass('devil-personality');
    });
  });
});