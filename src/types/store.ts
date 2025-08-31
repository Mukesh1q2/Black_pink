import type { Product } from './product';
import type { UserPreferences, Cart, ChatMessage } from './user';
import type { ThemeType } from './theme';

// Redux Store State Types
export interface RootState {
  theme: ThemeState;
  products: ProductsState;
  user: UserState;
  cart: CartState;
  chat: ChatState;
  ui: UIState;
}

// Theme State
export interface ThemeState {
  currentTheme: ThemeType;
  availableThemes: ThemeType[];
  isTransitioning: boolean;
}


// Products State
export interface ProductsState {
  items: Product[];
  featured: Product[];
  newArrivals: Product[];
  loading: boolean;
  error: string | null;
  filters: {
    category?: string;
    priceRange?: { min: number; max: number };
    tags?: string[];
  };
  searchQuery: string;
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

// User State
export interface UserState {
  preferences: UserPreferences;
  wishlist: string[];
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

// Cart State
export interface CartState extends Cart {
  itemCount: number;
  isOpen: boolean;
  loading: boolean;
  error: string | null;
}

// Chat State
export interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  currentPersonality: 'angel' | 'devil' | 'neutral';
  isTyping: boolean;
  loading: boolean;
  error: string | null;
}

// UI State
export interface UIState {
  isMobileMenuOpen: boolean;
  isLoading: boolean;
  notifications: Notification[];
  modals: {
    productDetails?: string;
    subscription?: boolean;
    cart?: boolean;
  };
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
  timestamp: Date;
}

// Action Types
export interface Action<T = any> {
  type: string;
  payload?: T;
}

// Thunk Action Type
export interface ThunkAction<R = void> {
  (dispatch: Dispatch, getState: () => RootState): R;
}

export interface Dispatch {
  <T extends Action>(action: T): T;
  <R>(asyncAction: ThunkAction<R>): R;
}