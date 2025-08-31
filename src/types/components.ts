import { Product, ProductCategory } from './product';
import { ThemeType, AnimationType, ThemeOption } from './theme';
import { ChatMessage } from './user';

// Header Component Props
export interface HeaderProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
  isMenuOpen?: boolean;
  onMenuToggle?: () => void;
}

// Hero Section Component Props
export interface HeroSectionProps {
  tagline: string;
  backgroundAnimation: AnimationType;
  onCTAClick?: () => void;
}

// Featured Showcase Component Props
export interface FeaturedShowcaseProps {
  items: Product[];
  layout: 'carousel' | 'grid';
  category: 'new-arrivals' | 'spotlight';
  onItemClick?: (product: Product) => void;
  onAddToWishlist?: (productId: string) => void;
  onBuyNow?: (productId: string) => void;
}

// Theme Switcher Component Props
export interface ThemeSwitcherProps {
  themes: ThemeOption[];
  currentTheme: string;
  onThemeSelect: (themeId: string) => void;
  showPreview?: boolean;
}

// Chatbot Component Props
export interface ChatbotProps {
  isOpen: boolean;
  position: 'bottom-right' | 'bottom-left';
  personality: 'angel' | 'devil' | 'neutral';
  onToggle: () => void;
  onSendMessage?: (message: string) => void;
  messages?: ChatMessage[];
}

// Instagram Feed Component Props
export interface InstagramFeedProps {
  accessToken: string;
  maxItems: number;
  refreshInterval: number;
  onItemClick?: (instagramPostId: string) => void;
  onBuyNow?: (productId: string) => void;
}

// Product Card Component Props
export interface ProductCardProps {
  product: Product;
  showQuickActions?: boolean;
  onAddToWishlist?: (productId: string) => void;
  onBuyNow?: (productId: string) => void;
  onViewDetails?: (productId: string) => void;
}

// Footer Component Props
export interface FooterProps {
  socialLinks: SocialLink[];
  onSubscribe?: (email: string) => void;
  quickLinks: QuickLink[];
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'twitter' | 'pinterest' | 'tiktok';
  url: string;
  icon: string;
}

export interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
}

// Loading and Error States
export interface LoadingState {
  isLoading: boolean;
  error?: string;
  retry?: () => void;
}

// Form Props
export interface SubscriptionFormProps {
  onSubmit: (email: string) => void;
  isLoading?: boolean;
  error?: string;
  success?: boolean;
}

// Navigation Props
export interface NavigationProps {
  items: NavigationItem[];
  currentPath?: string;
  onItemClick?: (path: string) => void;
}

export interface NavigationItem {
  label: string;
  path: string;
  icon?: string;
  children?: NavigationItem[];
}