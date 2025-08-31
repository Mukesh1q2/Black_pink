import { configureStore } from '@reduxjs/toolkit';
import themeReducer, {
  setTheme,
  startThemeTransition,
  endThemeTransition,
  loadThemeFromStorage,
} from '../slices/themeSlice';
import { ThemeState } from '../../types/store';

describe('themeSlice', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        theme: themeReducer,
      },
    });
    localStorage.clear();
  });

  it('should handle initial state', () => {
    const state = store.getState().theme;
    expect(state.currentTheme).toBe('cosmic-matte-black');
    expect(state.availableThemes).toEqual(['cosmic-matte-black', 'blush-pink', 'velvet-noir']);
    expect(state.isTransitioning).toBe(false);
  });

  it('should handle setTheme', () => {
    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
    
    store.dispatch(setTheme('blush-pink'));
    
    const state = store.getState().theme;
    expect(state.currentTheme).toBe('blush-pink');
    expect(setItemSpy).toHaveBeenCalledWith('thrift-store-theme', 'blush-pink');
  });

  it('should handle theme transitions', () => {
    store.dispatch(startThemeTransition());
    let state = store.getState().theme;
    expect(state.isTransitioning).toBe(true);

    store.dispatch(endThemeTransition());
    state = store.getState().theme;
    expect(state.isTransitioning).toBe(false);
  });

  it('should load theme from localStorage', () => {
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockReturnValue('velvet-noir');

    store.dispatch(loadThemeFromStorage());
    
    const state = store.getState().theme;
    expect(state.currentTheme).toBe('velvet-noir');
    expect(getItemSpy).toHaveBeenCalledWith('thrift-store-theme');
  });

  it('should ignore invalid themes from localStorage', () => {
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockReturnValue('invalid-theme');

    store.dispatch(loadThemeFromStorage());
    
    const state = store.getState().theme;
    expect(state.currentTheme).toBe('cosmic-matte-black'); // Should remain default
  });

  it('should handle localStorage errors gracefully', () => {
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockImplementation(() => {
      throw new Error('localStorage error');
    });

    // Should not throw
    expect(() => {
      store.dispatch(loadThemeFromStorage());
    }).not.toThrow();

    const state = store.getState().theme;
    expect(state.currentTheme).toBe('cosmic-matte-black'); // Should remain default
  });
});