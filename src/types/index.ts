// Type definitions exports

// Theme types
export type { 
  Theme, 
  ThemeType, 
  ColorPalette, 
  Typography, 
  AnimationConfig, 
  Animations, 
  ThemeOption, 
  AnimationType 
} from './theme';

// Product types
export type { 
  Product, 
  ProductImage, 
  ProductCategory, 
  ProductAvailability, 
  ProductFilters, 
  ProductSearchParams 
} from './product';

// User types
export type { 
  UserPreferences, 
  ChatMessage, 
  NotificationSettings, 
  CartItem, 
  Cart 
} from './user';

// Component types
export type { 
  HeaderProps, 
  HeroSectionProps, 
  FeaturedShowcaseProps, 
  ThemeSwitcherProps, 
  ChatbotProps, 
  InstagramFeedProps, 
  ProductCardProps, 
  FooterProps, 
  SocialLink, 
  QuickLink, 
  LoadingState, 
  SubscriptionFormProps, 
  NavigationProps, 
  NavigationItem 
} from './components';

// API types
export type { 
  ApiResponse, 
  PaginatedResponse, 
  ProductsResponse, 
  ProductResponse, 
  InstagramPost, 
  InstagramFeedResponse, 
  ChatRequest, 
  ChatResponse, 
  SubscriptionRequest, 
  SubscriptionResponse, 
  SearchRequest, 
  SearchResponse, 
  ApiError, 
  ApiRequestConfig 
} from './api';

// Store types
export type { 
  RootState, 
  ThemeState, 
  ProductsState, 
  UserState, 
  CartState, 
  ChatState, 
  UIState, 
  Notification, 
  Action, 
  ThunkAction, 
  Dispatch 
} from './store';