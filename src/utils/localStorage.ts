/**
 * Safe localStorage utilities with error handling
 */

export const localStorageKeys = {
  THEME: 'thrift-store-theme',
  CART: 'thrift-store-cart',
  USER: 'thrift-store-user',
  CHAT_HISTORY: 'thrift-store-chat-history',
} as const;

/**
 * Safely get an item from localStorage
 */
export const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    if (typeof window === 'undefined') {
      return defaultValue;
    }
    
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
};

/**
 * Safely set an item in localStorage
 */
export const setInStorage = (key: string, value: any): boolean => {
  try {
    if (typeof window === 'undefined') {
      return false;
    }
    
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
    return false;
  }
};

/**
 * Safely remove an item from localStorage
 */
export const removeFromStorage = (key: string): boolean => {
  try {
    if (typeof window === 'undefined') {
      return false;
    }
    
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage key "${key}":`, error);
    return false;
  }
};

/**
 * Check if localStorage is available
 */
export const isStorageAvailable = (): boolean => {
  try {
    if (typeof window === 'undefined') {
      return false;
    }
    
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};

/**
 * Get storage usage information
 */
export const getStorageInfo = () => {
  if (!isStorageAvailable()) {
    return { used: 0, available: 0, percentage: 0 };
  }
  
  try {
    let used = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        used += localStorage[key].length + key.length;
      }
    }
    
    // Rough estimate of localStorage limit (usually 5-10MB)
    const available = 5 * 1024 * 1024; // 5MB
    const percentage = (used / available) * 100;
    
    return { used, available, percentage };
  } catch (error) {
    console.error('Error calculating storage info:', error);
    return { used: 0, available: 0, percentage: 0 };
  }
};

/**
 * Clear all app-related localStorage data
 */
export const clearAppStorage = (): boolean => {
  try {
    Object.values(localStorageKeys).forEach(key => {
      removeFromStorage(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing app storage:', error);
    return false;
  }
};