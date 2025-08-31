import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './hooks';
import { 
  setTheme, 
  startThemeTransition, 
  endThemeTransition 
} from './slices/themeSlice';
import { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  toggleCart,
  openCart,
  closeCart 
} from './slices/cartSlice';
import { 
  addToWishlist, 
  removeFromWishlist, 
  toggleWishlistItem 
} from './slices/userSlice';
import { 
  toggleChat, 
  openChat, 
  closeChat, 
  addMessage, 
  setPersonality 
} from './slices/chatSlice';
import { 
  addNotification, 
  removeNotification,
  openModal,
  closeModal 
} from './slices/uiSlice';
import { 
  selectCurrentTheme,
  selectCartItems,
  selectCartTotal,
  selectCartItemCount,
  selectWishlist,
  selectIsChatOpen,
  selectChatPersonality,
  selectNotifications
} from './selectors';
import { ThemeType } from '../types/theme';
import { Product } from '../types/product';
import { ChatMessage } from '../types/user';

// Theme hooks
export const useTheme = () => {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector(selectCurrentTheme);
  
  const changeTheme = useCallback(async (newTheme: ThemeType) => {
    dispatch(startThemeTransition());
    
    // Add a small delay for smooth transition
    setTimeout(() => {
      dispatch(setTheme(newTheme));
      dispatch(endThemeTransition());
    }, 150);
  }, [dispatch]);
  
  return {
    currentTheme,
    changeTheme,
  };
};

// Cart hooks
export const useCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const itemCount = useAppSelector(selectCartItemCount);
  
  const addItem = useCallback((product: Product) => {
    dispatch(addToCart(product));
    dispatch(addNotification({
      type: 'success',
      message: `${product.title} added to cart`,
      duration: 3000,
    }));
  }, [dispatch]);
  
  const removeItem = useCallback((productId: string) => {
    dispatch(removeFromCart(productId));
    dispatch(addNotification({
      type: 'info',
      message: 'Item removed from cart',
      duration: 3000,
    }));
  }, [dispatch]);
  
  const updateItemQuantity = useCallback((productId: string, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  }, [dispatch]);
  
  const openCartModal = useCallback(() => {
    dispatch(openCart());
  }, [dispatch]);
  
  const closeCartModal = useCallback(() => {
    dispatch(closeCart());
  }, [dispatch]);
  
  const toggleCartModal = useCallback(() => {
    dispatch(toggleCart());
  }, [dispatch]);
  
  return {
    items,
    total,
    itemCount,
    addItem,
    removeItem,
    updateItemQuantity,
    openCartModal,
    closeCartModal,
    toggleCartModal,
  };
};

// Wishlist hooks
export const useWishlist = () => {
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector(selectWishlist);
  
  const addToWishlistWithNotification = useCallback((productId: string, productTitle?: string) => {
    dispatch(addToWishlist(productId));
    dispatch(addNotification({
      type: 'success',
      message: `${productTitle || 'Item'} added to wishlist`,
      duration: 3000,
    }));
  }, [dispatch]);
  
  const removeFromWishlistWithNotification = useCallback((productId: string, productTitle?: string) => {
    dispatch(removeFromWishlist(productId));
    dispatch(addNotification({
      type: 'info',
      message: `${productTitle || 'Item'} removed from wishlist`,
      duration: 3000,
    }));
  }, [dispatch]);
  
  const toggleWishlistItemWithNotification = useCallback((productId: string, productTitle?: string) => {
    const isInWishlist = wishlist.includes(productId);
    dispatch(toggleWishlistItem(productId));
    
    dispatch(addNotification({
      type: isInWishlist ? 'info' : 'success',
      message: `${productTitle || 'Item'} ${isInWishlist ? 'removed from' : 'added to'} wishlist`,
      duration: 3000,
    }));
  }, [dispatch, wishlist]);
  
  const isInWishlist = useCallback((productId: string) => {
    return wishlist.includes(productId);
  }, [wishlist]);
  
  return {
    wishlist,
    addToWishlist: addToWishlistWithNotification,
    removeFromWishlist: removeFromWishlistWithNotification,
    toggleWishlistItem: toggleWishlistItemWithNotification,
    isInWishlist,
  };
};

// Chat hooks
export const useChat = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectIsChatOpen);
  const personality = useAppSelector(selectChatPersonality);
  
  const openChatModal = useCallback(() => {
    dispatch(openChat());
  }, [dispatch]);
  
  const closeChatModal = useCallback(() => {
    dispatch(closeChat());
  }, [dispatch]);
  
  const toggleChatModal = useCallback(() => {
    dispatch(toggleChat());
  }, [dispatch]);
  
  const sendMessage = useCallback((message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const fullMessage: ChatMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    dispatch(addMessage(fullMessage));
  }, [dispatch]);
  
  const changePersonality = useCallback((newPersonality: 'angel' | 'devil' | 'neutral') => {
    dispatch(setPersonality(newPersonality));
  }, [dispatch]);
  
  return {
    isOpen,
    personality,
    openChat: openChatModal,
    closeChat: closeChatModal,
    toggleChat: toggleChatModal,
    sendMessage,
    changePersonality,
  };
};

// Notifications hooks
export const useNotifications = () => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(selectNotifications);
  
  const showNotification = useCallback((notification: Parameters<typeof addNotification>[0]) => {
    dispatch(addNotification(notification));
  }, [dispatch]);
  
  const hideNotification = useCallback((id: string) => {
    dispatch(removeNotification(id));
  }, [dispatch]);
  
  const showSuccess = useCallback((message: string, duration = 3000) => {
    dispatch(addNotification({ type: 'success', message, duration }));
  }, [dispatch]);
  
  const showError = useCallback((message: string, duration = 5000) => {
    dispatch(addNotification({ type: 'error', message, duration }));
  }, [dispatch]);
  
  const showWarning = useCallback((message: string, duration = 4000) => {
    dispatch(addNotification({ type: 'warning', message, duration }));
  }, [dispatch]);
  
  const showInfo = useCallback((message: string, duration = 3000) => {
    dispatch(addNotification({ type: 'info', message, duration }));
  }, [dispatch]);
  
  return {
    notifications,
    showNotification,
    hideNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
};

// Modal hooks
export const useModals = () => {
  const dispatch = useAppDispatch();
  
  const openProductModal = useCallback((productId: string) => {
    dispatch(openModal({ modal: 'productDetails', data: productId }));
  }, [dispatch]);
  
  const openSubscriptionModal = useCallback(() => {
    dispatch(openModal({ modal: 'subscription' }));
  }, [dispatch]);
  
  const closeModalByName = useCallback((modalName: 'productDetails' | 'subscription' | 'cart') => {
    dispatch(closeModal(modalName));
  }, [dispatch]);
  
  return {
    openProductModal,
    openSubscriptionModal,
    closeModal: closeModalByName,
  };
};