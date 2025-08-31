import { store } from './index';
import { loadThemeFromStorage } from './slices/themeSlice';
import { loadCartFromStorage } from './slices/cartSlice';
import { loadUserDataFromStorage } from './slices/userSlice';
import { loadChatHistoryFromStorage } from './slices/chatSlice';

/**
 * Initialize the store by loading persisted data from localStorage
 * This should be called once when the app starts
 */
export const initializeStore = () => {
  try {
    // Load theme preferences
    store.dispatch(loadThemeFromStorage());
    
    // Load cart data
    store.dispatch(loadCartFromStorage());
    
    // Load user preferences and wishlist
    store.dispatch(loadUserDataFromStorage());
    
    // Load chat history
    store.dispatch(loadChatHistoryFromStorage());
    
    console.log('Store initialized with persisted data');
  } catch (error) {
    console.error('Failed to initialize store with persisted data:', error);
  }
};

/**
 * Clear all persisted data from localStorage
 * Useful for logout or reset functionality
 */
export const clearPersistedData = () => {
  try {
    localStorage.removeItem('thrift-store-theme');
    localStorage.removeItem('thrift-store-cart');
    localStorage.removeItem('thrift-store-user');
    localStorage.removeItem('thrift-store-chat-history');
    
    console.log('All persisted data cleared');
  } catch (error) {
    console.error('Failed to clear persisted data:', error);
  }
};