import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

// Theme selectors
export const selectCurrentTheme = (state: RootState) => {
  console.log('selectCurrentTheme: state.theme.currentTheme =', state.theme.currentTheme);
  return state.theme.currentTheme;
};
export const selectIsThemeTransitioning = (state: RootState) => state.theme.isTransitioning;
export const selectAvailableThemes = (state: RootState) => state.theme.availableThemes;

// Cart selectors
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) => state.cart.total;
export const selectCartItemCount = (state: RootState) => state.cart.itemCount;
export const selectIsCartOpen = (state: RootState) => state.cart.isOpen;

// Memoized cart selectors
export const selectCartItemById = createSelector(
  [selectCartItems, (_: RootState, productId: string) => productId],
  (items, productId) => items.find(item => item.product.id === productId)
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items: Array<{ product: { price: number }; quantity: number }>) => {
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }
);

// User selectors
export const selectWishlist = (state: RootState) => state.user.wishlist;
export const selectUserPreferences = (state: RootState) => state.user.preferences;
export const selectNotificationSettings = (state: RootState) => state.user.preferences.notificationSettings;

// Wishlist selectors
export const selectIsInWishlist = createSelector(
  [selectWishlist, (_: RootState, productId: string) => productId],
  (wishlist, productId) => wishlist.includes(productId)
);

export const selectWishlistCount = createSelector(
  [selectWishlist],
  (wishlist) => wishlist.length
);

// Chat selectors
export const selectIsChatOpen = (state: RootState) => state.chat.isOpen;
export const selectChatMessages = (state: RootState) => state.chat.messages;
export const selectChatPersonality = (state: RootState) => state.chat.currentPersonality;
export const selectIsChatTyping = (state: RootState) => state.chat.isTyping;

// UI selectors
export const selectIsMobileMenuOpen = (state: RootState) => state.ui.isMobileMenuOpen;
export const selectIsGlobalLoading = (state: RootState) => state.ui.isLoading;
export const selectNotifications = (state: RootState) => state.ui.notifications;
export const selectModals = (state: RootState) => state.ui.modals;

// Combined selectors
export const selectIsProductInCart = createSelector(
  [selectCartItems, (_: RootState, productId: string) => productId],
  (items, productId) => items.some(item => item.product.id === productId)
);

export const selectProductQuantityInCart = createSelector(
  [selectCartItems, (_: RootState, productId: string) => productId],
  (items, productId) => {
    const item = items.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  }
);