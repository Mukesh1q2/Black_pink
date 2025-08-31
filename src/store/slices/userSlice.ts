import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { UserState } from '../../types/store';
import type { UserPreferences } from '../../types/user';

const initialState: UserState = {
  preferences: {
    selectedTheme: 'cosmic-matte-black',
    wishlist: [],
    chatHistory: [],
    notificationSettings: {
      newArrivals: true,
      priceDrops: true,
      chatNotifications: true,
      emailUpdates: true,
    },
  },
  wishlist: [],
  isAuthenticated: false,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<string>) => {
      if (!state.wishlist.includes(action.payload)) {
        state.wishlist.push(action.payload);
        state.preferences.wishlist = state.wishlist;
        userSlice.caseReducers.persistUserData(state);
      }
    },
    
    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.wishlist = state.wishlist.filter(id => id !== action.payload);
      state.preferences.wishlist = state.wishlist;
      userSlice.caseReducers.persistUserData(state);
    },
    
    toggleWishlistItem: (state, action: PayloadAction<string>) => {
      const productId = action.payload;
      if (state.wishlist.includes(productId)) {
        state.wishlist = state.wishlist.filter(id => id !== productId);
      } else {
        state.wishlist.push(productId);
      }
      state.preferences.wishlist = state.wishlist;
      userSlice.caseReducers.persistUserData(state);
    },
    
    updatePreferences: (state, action: PayloadAction<Partial<UserPreferences>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
      userSlice.caseReducers.persistUserData(state);
    },
    
    updateNotificationSettings: (state, action: PayloadAction<Partial<UserPreferences['notificationSettings']>>) => {
      state.preferences.notificationSettings = {
        ...state.preferences.notificationSettings,
        ...action.payload,
      };
      userSlice.caseReducers.persistUserData(state);
    },
    
    loadUserDataFromStorage: (state) => {
      try {
        const savedUserData = localStorage.getItem('thrift-store-user');
        if (savedUserData) {
          const parsedData = JSON.parse(savedUserData);
          state.preferences = { ...state.preferences, ...parsedData.preferences };
          state.wishlist = parsedData.wishlist || [];
        }
      } catch (error) {
        console.error('Failed to load user data from storage:', error);
        state.error = 'Failed to load user preferences';
      }
    },
    
    persistUserData: (state) => {
      try {
        localStorage.setItem('thrift-store-user', JSON.stringify({
          preferences: state.preferences,
          wishlist: state.wishlist,
        }));
      } catch (error) {
        console.error('Failed to persist user data:', error);
      }
    },
    
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    clearUserData: (state) => {
      state.preferences = initialState.preferences;
      state.wishlist = [];
      state.isAuthenticated = false;
      localStorage.removeItem('thrift-store-user');
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlistItem,
  updatePreferences,
  updateNotificationSettings,
  loadUserDataFromStorage,
  setAuthenticated,
  setLoading,
  setError,
  clearUserData,
} = userSlice.actions;

export default userSlice.reducer;