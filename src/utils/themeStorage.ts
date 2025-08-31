import { ThemeType } from '../types';

const THEME_STORAGE_KEY = 'thrift-store-theme';
const THEME_HISTORY_KEY = 'thrift-store-theme-history';
const THEME_PREFERENCES_KEY = 'thrift-store-theme-preferences';

export interface ThemePreferences {
  autoSwitch: boolean;
  timeBasedThemes: {
    morning: ThemeType;
    afternoon: ThemeType;
    evening: ThemeType;
    night: ThemeType;
  };
  favoriteThemes: ThemeType[];
  lastUsed: Date;
  usageCount: Record<ThemeType, number>;
}

export interface ThemeHistoryEntry {
  theme: ThemeType;
  timestamp: Date;
  duration: number; // in milliseconds
}

/**
 * Save the current theme to localStorage
 */
export const saveTheme = (theme: ThemeType): void => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    updateThemeUsage(theme);
  } catch (error) {
    console.warn('Failed to save theme to localStorage:', error);
  }
};

/**
 * Load the saved theme from localStorage
 */
export const loadTheme = (): ThemeType | null => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeType;
    if (savedTheme && isValidTheme(savedTheme)) {
      return savedTheme;
    }
  } catch (error) {
    console.warn('Failed to load theme from localStorage:', error);
  }
  return null;
};

/**
 * Check if a theme type is valid
 */
export const isValidTheme = (theme: string): theme is ThemeType => {
  return ['cosmic-matte-black', 'blush-pink', 'velvet-noir'].includes(theme);
};

/**
 * Update theme usage statistics
 */
export const updateThemeUsage = (theme: ThemeType): void => {
  try {
    const preferences = getThemePreferences();
    preferences.usageCount[theme] = (preferences.usageCount[theme] || 0) + 1;
    preferences.lastUsed = new Date();
    saveThemePreferences(preferences);
  } catch (error) {
    console.warn('Failed to update theme usage:', error);
  }
};

/**
 * Add theme to history
 */
export const addToThemeHistory = (theme: ThemeType, duration: number = 0): void => {
  try {
    const history = getThemeHistory();
    const entry: ThemeHistoryEntry = {
      theme,
      timestamp: new Date(),
      duration
    };
    
    history.unshift(entry);
    
    // Keep only last 50 entries
    if (history.length > 50) {
      history.splice(50);
    }
    
    localStorage.setItem(THEME_HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.warn('Failed to add theme to history:', error);
  }
};

/**
 * Get theme history
 */
export const getThemeHistory = (): ThemeHistoryEntry[] => {
  try {
    const historyJson = localStorage.getItem(THEME_HISTORY_KEY);
    if (historyJson) {
      const history = JSON.parse(historyJson);
      return history.map((entry: any) => ({
        ...entry,
        timestamp: new Date(entry.timestamp)
      }));
    }
  } catch (error) {
    console.warn('Failed to load theme history:', error);
  }
  return [];
};

/**
 * Get theme preferences
 */
export const getThemePreferences = (): ThemePreferences => {
  try {
    const preferencesJson = localStorage.getItem(THEME_PREFERENCES_KEY);
    if (preferencesJson) {
      const preferences = JSON.parse(preferencesJson);
      return {
        ...preferences,
        lastUsed: new Date(preferences.lastUsed)
      };
    }
  } catch (error) {
    console.warn('Failed to load theme preferences:', error);
  }
  
  // Return default preferences
  return {
    autoSwitch: false,
    timeBasedThemes: {
      morning: 'blush-pink',
      afternoon: 'cosmic-matte-black',
      evening: 'velvet-noir',
      night: 'cosmic-matte-black'
    },
    favoriteThemes: [],
    lastUsed: new Date(),
    usageCount: {
      'cosmic-matte-black': 0,
      'blush-pink': 0,
      'velvet-noir': 0
    }
  };
};

/**
 * Save theme preferences
 */
export const saveThemePreferences = (preferences: ThemePreferences): void => {
  try {
    localStorage.setItem(THEME_PREFERENCES_KEY, JSON.stringify(preferences));
  } catch (error) {
    console.warn('Failed to save theme preferences:', error);
  }
};

/**
 * Get most used theme
 */
export const getMostUsedTheme = (): ThemeType => {
  const preferences = getThemePreferences();
  const { usageCount } = preferences;
  
  let mostUsed: ThemeType = 'cosmic-matte-black';
  let maxCount = 0;
  
  Object.entries(usageCount).forEach(([theme, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostUsed = theme as ThemeType;
    }
  });
  
  return mostUsed;
};

/**
 * Get recommended theme based on time of day
 */
export const getTimeBasedTheme = (): ThemeType => {
  const preferences = getThemePreferences();
  const hour = new Date().getHours();
  
  if (hour >= 6 && hour < 12) {
    return preferences.timeBasedThemes.morning;
  } else if (hour >= 12 && hour < 17) {
    return preferences.timeBasedThemes.afternoon;
  } else if (hour >= 17 && hour < 21) {
    return preferences.timeBasedThemes.evening;
  } else {
    return preferences.timeBasedThemes.night;
  }
};

/**
 * Toggle theme in favorites
 */
export const toggleFavoriteTheme = (theme: ThemeType): boolean => {
  try {
    const preferences = getThemePreferences();
    const index = preferences.favoriteThemes.indexOf(theme);
    
    if (index > -1) {
      preferences.favoriteThemes.splice(index, 1);
    } else {
      preferences.favoriteThemes.push(theme);
    }
    
    saveThemePreferences(preferences);
    return index === -1; // Return true if added, false if removed
  } catch (error) {
    console.warn('Failed to toggle favorite theme:', error);
    return false;
  }
};

/**
 * Check if theme is in favorites
 */
export const isThemeFavorite = (theme: ThemeType): boolean => {
  const preferences = getThemePreferences();
  return preferences.favoriteThemes.includes(theme);
};

/**
 * Clear all theme data
 */
export const clearThemeData = (): void => {
  try {
    localStorage.removeItem(THEME_STORAGE_KEY);
    localStorage.removeItem(THEME_HISTORY_KEY);
    localStorage.removeItem(THEME_PREFERENCES_KEY);
  } catch (error) {
    console.warn('Failed to clear theme data:', error);
  }
};

/**
 * Export theme data for backup
 */
export const exportThemeData = (): string => {
  try {
    const data = {
      currentTheme: loadTheme(),
      history: getThemeHistory(),
      preferences: getThemePreferences()
    };
    return JSON.stringify(data, null, 2);
  } catch (error) {
    console.warn('Failed to export theme data:', error);
    return '{}';
  }
};

/**
 * Import theme data from backup
 */
export const importThemeData = (dataJson: string): boolean => {
  try {
    const data = JSON.parse(dataJson);
    
    if (data.currentTheme && isValidTheme(data.currentTheme)) {
      saveTheme(data.currentTheme);
    }
    
    if (data.history && Array.isArray(data.history)) {
      localStorage.setItem(THEME_HISTORY_KEY, JSON.stringify(data.history));
    }
    
    if (data.preferences) {
      saveThemePreferences(data.preferences);
    }
    
    return true;
  } catch (error) {
    console.warn('Failed to import theme data:', error);
    return false;
  }
};