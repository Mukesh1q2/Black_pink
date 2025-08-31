export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface NotificationSettings {
  newArrivals: boolean;
  priceDrops: boolean;
  chatNotifications: boolean;
  emailUpdates: boolean;
}

export interface UserPreferences {
  selectedTheme: string;
  wishlist: string[];
  chatHistory: ChatMessage[];
  notificationSettings: NotificationSettings;
  language?: string;
  currency?: string;
}

import type { Product } from './product';
export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: Date;
}

export interface Cart {
  items: CartItem[];
  total: number;
  updatedAt: Date;
}