import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ChatWindow from '../features/Chatbot/ChatWindow';
import { cosmicMatteBlackTheme } from '../../themes';
import { ChatMessage } from '../../types/user';

const mockTheme = cosmicMatteBlackTheme;

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={mockTheme}>
      {component}
    </ThemeProvider>
  );
};

describe('ChatWindow', () => {
  const mockMessages: ChatMessage[] = [
    {
      id: '1',
      content: 'Hello!',
      sender: 'user',
      timestamp: new Date('2024-01-01T10:00:00Z')
    },
    {
      id: '2',
      content: 'Hello, beautiful soul! ✨ How can I help you today?',
      sender: 'nyra',
      timestamp: new Date('2024-01-01T10:00:01Z'),
      personality: 'angel'
    }
  ];

  const defaultProps = {
    isOpen: true,
    messages: mockMessages,
    onSendMessage: vi.fn(),
    onClose: vi.fn(),
    personality: 'angel' as const,
    position: 'bottom-right' as const,
    isTyping: false
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the chat window when open', () => {
    renderWithTheme(<ChatWindow {...defaultProps} />);
    
    expect(screen.getByText('Nyra (Angel Mode)')).toBeInTheDocument();
    expect(screen.getByText('Angelic elegance at your service')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    renderWithTheme(<ChatWindow {...defaultProps} isOpen={false} />);
    
    expect(screen.queryByText('Nyra (Angel Mode)')).not.toBeInTheDocument();
  });

  it('displays messages correctly', () => {
    renderWithTheme(<ChatWindow {...defaultProps} />);
    
    expect(screen.getByText('Hello!')).toBeInTheDocument();
    expect(screen.getByText('Hello, beautiful soul! ✨ How can I help you today?')).toBeInTheDocument();
  });

  it('calls onSendMessage when form is submitted', async () => {
    const mockOnSendMessage = vi.fn();
    renderWithTheme(
      <ChatWindow {...defaultProps} onSendMessage={mockOnSendMessage} />
    );
    
    const input = screen.getByPlaceholderText('Type your message...');
    const sendButton = screen.getByLabelText('Send message');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.click(sendButton);
    
    expect(mockOnSendMessage).toHaveBeenCalledWith('Test message');
  });

  it('calls onSendMessage when Enter is pressed', async () => {
    const mockOnSendMessage = vi.fn();
    renderWithTheme(
      <ChatWindow {...defaultProps} onSendMessage={mockOnSendMessage} />
    );
    
    const input = screen.getByPlaceholderText('Type your message...');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    
    expect(mockOnSendMessage).toHaveBeenCalledWith('Test message');
  });

  it('does not send empty messages', () => {
    const mockOnSendMessage = vi.fn();
    renderWithTheme(
      <ChatWindow {...defaultProps} onSendMessage={mockOnSendMessage} />
    );
    
    const input = screen.getByPlaceholderText('Type your message...');
    const sendButton = screen.getByLabelText('Send message');
    
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(sendButton);
    
    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });

  it('calls onClose when close button is clicked', () => {
    const mockOnClose = vi.fn();
    renderWithTheme(
      <ChatWindow {...defaultProps} onClose={mockOnClose} />
    );
    
    const closeButton = screen.getByLabelText('Close chat');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('displays typing indicator when isTyping is true', () => {
    renderWithTheme(<ChatWindow {...defaultProps} isTyping={true} />);
    
    // Check for typing dots (they don't have text content, so we check for their container)
    const typingIndicator = screen.getByTestId('typing-indicator') || 
                           document.querySelector('[class*="TypingIndicator"]');
    expect(typingIndicator).toBeTruthy();
  });

  it('displays correct personality title and subtitle for angel mode', () => {
    renderWithTheme(<ChatWindow {...defaultProps} personality="angel" />);
    
    expect(screen.getByText('Nyra (Angel Mode)')).toBeInTheDocument();
    expect(screen.getByText('Angelic elegance at your service')).toBeInTheDocument();
  });

  it('displays correct personality title and subtitle for devil mode', () => {
    renderWithTheme(<ChatWindow {...defaultProps} personality="devil" />);
    
    expect(screen.getByText('Nyra (Devil Mode)')).toBeInTheDocument();
    expect(screen.getByText('Devilish style consultant')).toBeInTheDocument();
  });

  it('displays correct personality title and subtitle for neutral mode', () => {
    renderWithTheme(<ChatWindow {...defaultProps} personality="neutral" />);
    
    expect(screen.getByText('Nyra')).toBeInTheDocument();
    expect(screen.getByText('Your style companion')).toBeInTheDocument();
  });

  it('clears input after sending message', async () => {
    const mockOnSendMessage = vi.fn();
    renderWithTheme(
      <ChatWindow {...defaultProps} onSendMessage={mockOnSendMessage} />
    );
    
    const input = screen.getByPlaceholderText('Type your message...') as HTMLTextAreaElement;
    const sendButton = screen.getByLabelText('Send message');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    expect(input.value).toBe('Test message');
    
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(input.value).toBe('');
    });
  });

  it('disables send button when input is empty', () => {
    renderWithTheme(<ChatWindow {...defaultProps} />);
    
    const sendButton = screen.getByLabelText('Send message');
    expect(sendButton).toBeDisabled();
  });

  it('enables send button when input has content', () => {
    renderWithTheme(<ChatWindow {...defaultProps} />);
    
    const input = screen.getByPlaceholderText('Type your message...');
    const sendButton = screen.getByLabelText('Send message');
    
    fireEvent.change(input, { target: { value: 'Test' } });
    expect(sendButton).not.toBeDisabled();
  });

  it('formats message timestamps correctly', () => {
    renderWithTheme(<ChatWindow {...defaultProps} />);
    
    // Check that timestamps are displayed (format may vary by locale)
    const timeElements = screen.getAllByText(/\d{1,2}:\d{2}/);
    expect(timeElements.length).toBeGreaterThan(0);
  });

  it('positions correctly for bottom-left', () => {
    renderWithTheme(<ChatWindow {...defaultProps} position="bottom-left" />);
    
    const chatContainer = screen.getByText('Nyra (Angel Mode)').closest('div')?.parentElement?.parentElement;
    expect(chatContainer).toHaveStyle('left: 20px');
  });

  it('handles Shift+Enter for new lines', () => {
    const mockOnSendMessage = vi.fn();
    renderWithTheme(
      <ChatWindow {...defaultProps} onSendMessage={mockOnSendMessage} />
    );
    
    const input = screen.getByPlaceholderText('Type your message...');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: true });
    
    // Should not send message when Shift+Enter is pressed
    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });
});