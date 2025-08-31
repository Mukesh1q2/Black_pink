import {
  saveTheme,
  loadTheme,
  isValidTheme,
  updateThemeUsage,
  addToThemeHistory,
  getThemeHistory,
  getThemePreferences,
  saveThemePreferences,
  getMostUsedTheme,
  getTimeBasedTheme,
  toggleFavoriteTheme,
  isThemeFavorite,
  clearThemeData,
  exportThemeData,
  importThemeData
} from '../themeStorage';
import { ThemeType } from '../../types';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    })
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

// Mock console.warn to avoid noise in tests
const originalWarn = console.warn;
beforeAll(() => {
  console.warn = jest.fn();
});

afterAll(() => {
  console.warn = originalWarn;
});

describe('themeStorage', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.clearAllMocks();
  });

  describe('saveTheme and loadTheme', () => {
    it('saves and loads theme correctly', () => {
      const theme: ThemeType = 'blush-pink';
      
      saveTheme(theme);
      expect(localStorageMock.setItem).toHaveBeenCalledWith('thrift-store-theme', theme);
      
      const loadedTheme = loadTheme();
      expect(loadedTheme).toBe(theme);
    });

    it('returns null when no theme is saved', () => {
      const loadedTheme = loadTheme();
      expect(loadedTheme).toBeNull();
    });

    it('returns null for invalid theme', () => {
      localStorageMock.setItem('thrift-store-theme', 'invalid-theme');
      
      const loadedTheme = loadTheme();
      expect(loadedTheme).toBeNull();
    });

    it('handles localStorage errors gracefully', () => {
      localStorageMock.setItem.mockImplementationOnce(() => {
        throw new Error('Storage error');
      });
      
      expect(() => saveTheme('cosmic-matte-black')).not.toThrow();
      expect(console.warn).toHaveBeenCalled();
    });
  });

  describe('isValidTheme', () => {
    it('returns true for valid themes', () => {
      expect(isValidTheme('cosmic-matte-black')).toBe(true);
      expect(isValidTheme('blush-pink')).toBe(true);
      expect(isValidTheme('velvet-noir')).toBe(true);
    });

    it('returns false for invalid themes', () => {
      expect(isValidTheme('invalid-theme')).toBe(false);
      expect(isValidTheme('')).toBe(false);
      expect(isValidTheme('random-string')).toBe(false);
    });
  });

  describe('updateThemeUsage', () => {
    it('updates usage count for theme', () => {
      updateThemeUsage('cosmic-matte-black');
      
      const preferences = getThemePreferences();
      expect(preferences.usageCount['cosmic-matte-black']).toBe(1);
      expect(preferences.lastUsed).toBeInstanceOf(Date);
    });

    it('increments existing usage count', () => {
      updateThemeUsage('blush-pink');
      updateThemeUsage('blush-pink');
      
      const preferences = getThemePreferences();
      expect(preferences.usageCount['blush-pink']).toBe(2);
    });
  });

  describe('theme history', () => {
    it('adds theme to history', () => {
      addToThemeHistory('cosmic-matte-black', 5000);
      
      const history = getThemeHistory();
      expect(history).toHaveLength(1);
      expect(history[0].theme).toBe('cosmic-matte-black');
      expect(history[0].duration).toBe(5000);
      expect(history[0].timestamp).toBeInstanceOf(Date);
    });

    it('maintains history order (newest first)', () => {
      addToThemeHistory('cosmic-matte-black', 1000);
      addToThemeHistory('blush-pink', 2000);
      addToThemeHistory('velvet-noir', 3000);
      
      const history = getThemeHistory();
      expect(history[0].theme).toBe('velvet-noir');
      expect(history[1].theme).toBe('blush-pink');
      expect(history[2].theme).toBe('cosmic-matte-black');
    });

    it('limits history to 50 entries', () => {
      // Add 55 entries
      for (let i = 0; i < 55; i++) {
        addToThemeHistory('cosmic-matte-black', i * 1000);
      }
      
      const history = getThemeHistory();
      expect(history).toHaveLength(50);
    });

    it('returns empty array when no history exists', () => {
      const history = getThemeHistory();
      expect(history).toEqual([]);
    });
  });

  describe('theme preferences', () => {
    it('returns default preferences when none exist', () => {
      const preferences = getThemePreferences();
      
      expect(preferences.autoSwitch).toBe(false);
      expect(preferences.favoriteThemes).toEqual([]);
      expect(preferences.usageCount).toEqual({
        'cosmic-matte-black': 0,
        'blush-pink': 0,
        'velvet-noir': 0
      });
      expect(preferences.timeBasedThemes).toBeDefined();
    });

    it('saves and loads preferences correctly', () => {
      const preferences = getThemePreferences();
      preferences.autoSwitch = true;
      preferences.favoriteThemes = ['blush-pink', 'velvet-noir'];
      
      saveThemePreferences(preferences);
      
      const loadedPreferences = getThemePreferences();
      expect(loadedPreferences.autoSwitch).toBe(true);
      expect(loadedPreferences.favoriteThemes).toEqual(['blush-pink', 'velvet-noir']);
    });
  });

  describe('getMostUsedTheme', () => {
    it('returns theme with highest usage count', () => {
      updateThemeUsage('cosmic-matte-black');
      updateThemeUsage('blush-pink');
      updateThemeUsage('blush-pink');
      updateThemeUsage('velvet-noir');
      
      const mostUsed = getMostUsedTheme();
      expect(mostUsed).toBe('blush-pink');
    });

    it('returns default theme when no usage data', () => {
      const mostUsed = getMostUsedTheme();
      expect(mostUsed).toBe('cosmic-matte-black');
    });
  });

  describe('getTimeBasedTheme', () => {
    it('returns morning theme for morning hours', () => {
      // Mock Date to return 9 AM
      const mockDate = new Date();
      mockDate.setHours(9, 0, 0, 0);
      jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
      
      const theme = getTimeBasedTheme();
      expect(theme).toBe('blush-pink'); // Default morning theme
      
      jest.restoreAllMocks();
    });

    it('returns afternoon theme for afternoon hours', () => {
      const mockDate = new Date();
      mockDate.setHours(14, 0, 0, 0);
      jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
      
      const theme = getTimeBasedTheme();
      expect(theme).toBe('cosmic-matte-black'); // Default afternoon theme
      
      jest.restoreAllMocks();
    });

    it('returns evening theme for evening hours', () => {
      const mockDate = new Date();
      mockDate.setHours(19, 0, 0, 0);
      jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
      
      const theme = getTimeBasedTheme();
      expect(theme).toBe('velvet-noir'); // Default evening theme
      
      jest.restoreAllMocks();
    });

    it('returns night theme for night hours', () => {
      const mockDate = new Date();
      mockDate.setHours(23, 0, 0, 0);
      jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
      
      const theme = getTimeBasedTheme();
      expect(theme).toBe('cosmic-matte-black'); // Default night theme
      
      jest.restoreAllMocks();
    });
  });

  describe('favorite themes', () => {
    it('toggles theme in favorites', () => {
      expect(isThemeFavorite('blush-pink')).toBe(false);
      
      const added = toggleFavoriteTheme('blush-pink');
      expect(added).toBe(true);
      expect(isThemeFavorite('blush-pink')).toBe(true);
      
      const removed = toggleFavoriteTheme('blush-pink');
      expect(removed).toBe(false);
      expect(isThemeFavorite('blush-pink')).toBe(false);
    });

    it('maintains favorite themes list', () => {
      toggleFavoriteTheme('blush-pink');
      toggleFavoriteTheme('velvet-noir');
      
      const preferences = getThemePreferences();
      expect(preferences.favoriteThemes).toContain('blush-pink');
      expect(preferences.favoriteThemes).toContain('velvet-noir');
      expect(preferences.favoriteThemes).not.toContain('cosmic-matte-black');
    });
  });

  describe('clearThemeData', () => {
    it('clears all theme-related data', () => {
      saveTheme('blush-pink');
      addToThemeHistory('cosmic-matte-black', 1000);
      updateThemeUsage('velvet-noir');
      
      clearThemeData();
      
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('thrift-store-theme');
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('thrift-store-theme-history');
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('thrift-store-theme-preferences');
    });
  });

  describe('export and import', () => {
    it('exports theme data as JSON', () => {
      saveTheme('blush-pink');
      addToThemeHistory('cosmic-matte-black', 1000);
      updateThemeUsage('velvet-noir');
      
      const exportedData = exportThemeData();
      const parsed = JSON.parse(exportedData);
      
      expect(parsed.currentTheme).toBe('blush-pink');
      expect(parsed.history).toHaveLength(1);
      expect(parsed.preferences).toBeDefined();
    });

    it('imports theme data from JSON', () => {
      const testData = {
        currentTheme: 'velvet-noir',
        history: [
          {
            theme: 'blush-pink',
            timestamp: new Date().toISOString(),
            duration: 2000
          }
        ],
        preferences: {
          autoSwitch: true,
          favoriteThemes: ['velvet-noir'],
          usageCount: {
            'cosmic-matte-black': 1,
            'blush-pink': 2,
            'velvet-noir': 3
          }
        }
      };
      
      const success = importThemeData(JSON.stringify(testData));
      expect(success).toBe(true);
      
      const loadedTheme = loadTheme();
      expect(loadedTheme).toBe('velvet-noir');
    });

    it('handles invalid import data gracefully', () => {
      const success = importThemeData('invalid json');
      expect(success).toBe(false);
      expect(console.warn).toHaveBeenCalled();
    });

    it('handles export errors gracefully', () => {
      localStorageMock.getItem.mockImplementationOnce(() => {
        throw new Error('Storage error');
      });
      
      const exportedData = exportThemeData();
      expect(exportedData).toBe('{}');
      expect(console.warn).toHaveBeenCalled();
    });
  });

  describe('error handling', () => {
    it('handles localStorage errors in all functions', () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage error');
      });
      
      expect(() => saveTheme('cosmic-matte-black')).not.toThrow();
      expect(() => addToThemeHistory('blush-pink', 1000)).not.toThrow();
      expect(() => updateThemeUsage('velvet-noir')).not.toThrow();
      expect(() => saveThemePreferences(getThemePreferences())).not.toThrow();
      expect(() => toggleFavoriteTheme('cosmic-matte-black')).not.toThrow();
      
      expect(console.warn).toHaveBeenCalledTimes(5);
    });

    it('handles localStorage read errors', () => {
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('Storage error');
      });
      
      expect(() => loadTheme()).not.toThrow();
      expect(() => getThemeHistory()).not.toThrow();
      expect(() => getThemePreferences()).not.toThrow();
      
      expect(loadTheme()).toBeNull();
      expect(getThemeHistory()).toEqual([]);
    });
  });
});