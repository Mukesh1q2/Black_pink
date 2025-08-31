
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartState } from '../../types/store';
import type { CartItem } from '../../types/user';

const initialState: CartState = {
  items: [],
  itemCount: 0,
  total: 0,
  updatedAt: new Date(),
  isOpen: false,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state: CartState, action: PayloadAction<CartItem>) => {
      const existing = state.items.find((item: CartItem) => item.product.id === action.payload.product.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.total = state.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      try {
        localStorage.setItem('thrift-store-cart', JSON.stringify({
          items: state.items,
          total: state.total,
          itemCount: state.itemCount,
        }));
      } catch (error) {
        console.error('Failed to persist cart:', error);
      }
    },
    removeItem: (state: CartState, action: PayloadAction<string>) => {
      state.items = state.items.filter((item: CartItem) => item.product.id !== action.payload);
      state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.total = state.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      try {
        localStorage.setItem('thrift-store-cart', JSON.stringify({
          items: state.items,
          total: state.total,
          itemCount: state.itemCount,
        }));
      } catch (error) {
        console.error('Failed to persist cart:', error);
      }
    },
    updateQuantity: (state: CartState, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find((item: CartItem) => item.product.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.total = state.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      try {
        localStorage.setItem('thrift-store-cart', JSON.stringify({
          items: state.items,
          total: state.total,
          itemCount: state.itemCount,
        }));
      } catch (error) {
        console.error('Failed to persist cart:', error);
      }
    },
    clearCart: (state: CartState) => {
      state.items = [];
      state.itemCount = 0;
      state.total = 0;
      try {
        localStorage.removeItem('thrift-store-cart');
      } catch (error) {
        console.error('Failed to clear cart:', error);
      }
    },
    loadCartFromStorage: (state: CartState) => {
      try {
        const savedCart = localStorage.getItem('thrift-store-cart');
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          state.items = parsedCart.items || [];
          state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
          state.total = state.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
        }
      } catch (error) {
        console.error('Failed to load cart from storage:', error);
        state.error = 'Failed to load cart data';
      }
    },
    setLoading: (state: CartState, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state: CartState, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  loadCartFromStorage,
  setLoading,
  setError,
} = cartSlice.actions;
export default cartSlice.reducer;