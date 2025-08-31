import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ChatState } from '../../types/store';
import type { ChatMessage } from '../../types/user';

const initialState: ChatState = {
  isOpen: false,
  messages: [],
  currentPersonality: 'neutral',
  isTyping: false,
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    
    openChat: (state) => {
      state.isOpen = true;
    },
    
    closeChat: (state) => {
      state.isOpen = false;
    },
    
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload);
      chatSlice.caseReducers.persistChatHistory(state);
    },
    
    setPersonality: (state, action: PayloadAction<'angel' | 'devil' | 'neutral'>) => {
      state.currentPersonality = action.payload;
    },
    
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    
    clearMessages: (state) => {
      state.messages = [];
      localStorage.removeItem('thrift-store-chat-history');
    },
    
    loadChatHistoryFromStorage: (state) => {
      try {
        const savedHistory = localStorage.getItem('thrift-store-chat-history');
        if (savedHistory) {
          const parsedHistory = JSON.parse(savedHistory);
          state.messages = parsedHistory.messages || [];
          state.currentPersonality = parsedHistory.personality || 'neutral';
        }
      } catch (error) {
        console.error('Failed to load chat history from storage:', error);
        state.error = 'Failed to load chat history';
      }
    },
    
    persistChatHistory: (state) => {
      try {
        // Only persist last 50 messages to avoid storage bloat
        const messagesToPersist = state.messages.slice(-50);
        localStorage.setItem('thrift-store-chat-history', JSON.stringify({
          messages: messagesToPersist,
          personality: state.currentPersonality,
        }));
      } catch (error) {
        console.error('Failed to persist chat history:', error);
      }
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  toggleChat,
  openChat,
  closeChat,
  addMessage,
  setPersonality,
  setTyping,
  clearMessages,
  loadChatHistoryFromStorage,
  setLoading,
  setError,
} = chatSlice.actions;

export default chatSlice.reducer;