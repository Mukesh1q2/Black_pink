# Type Definitions

This directory contains all TypeScript type definitions for the Black & Pink Thrift Store application.

## Files Overview

### `index.ts`
Central export file for all type definitions. Import types from here in your components.

```typescript
import { Product, Theme, HeaderProps } from '../types';
```

### `product.ts`
Product-related type definitions including:
- `Product` - Main product interface
- `ProductImage` - Product image metadata
- `ProductCategory` - Available product categories
- `ProductAvailability` - Product availability states
- `ProductFilters` - Filtering options
- `ProductSearchParams` - Search parameters

### `theme.ts`
Theme system type definitions including:
- `Theme` - Complete theme configuration
- `ColorPalette` - Color scheme definitions
- `Typography` - Font and text styling
- `Animations` - Animation configurations
- `ThemeType` - Available theme variants
- `ThemeOption` - Theme selector options

### `user.ts`
User-related type definitions including:
- `UserPreferences` - User settings and preferences
- `ChatMessage` - Chat system messages
- `NotificationSettings` - User notification preferences
- `Cart` & `CartItem` - Shopping cart functionality

### `components.ts`
React component prop interfaces including:
- `HeaderProps` - Header component props
- `HeroSectionProps` - Hero section props
- `FeaturedShowcaseProps` - Product showcase props
- `ChatbotProps` - Nyra chatbot props
- `InstagramFeedProps` - Instagram integration props
- And many more component interfaces

### `api.ts`
API-related type definitions including:
- `ApiResponse<T>` - Standard API response wrapper
- `PaginatedResponse<T>` - Paginated API responses
- Instagram API types
- Chat API types
- Search API types
- Error handling types

### `store.ts`
Redux store state management types including:
- `RootState` - Complete application state
- Individual state slices (ThemeState, ProductsState, etc.)
- Action and dispatch types

## Usage Examples

### Product Component
```typescript
import { Product, ProductCardProps } from '../types';

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToWishlist, 
  onBuyNow 
}) => {
  // Component implementation
};
```

### Theme Usage
```typescript
import { Theme, ThemeType } from '../types';

const useTheme = (themeType: ThemeType): Theme => {
  // Theme hook implementation
};
```

### API Integration
```typescript
import { ApiResponse, ProductsResponse } from '../types';

const fetchProducts = async (): Promise<ProductsResponse> => {
  // API call implementation
};
```

## Requirements Satisfied

This implementation satisfies the following requirements:

- **5.1**: Theme switching with multiple visual themes
- **5.2**: Smooth color transitions between themes  
- **5.3**: Soft fade transitions and animations
- **5.4**: Theme functionality maintenance

The type system provides:
- ✅ Complete TypeScript interfaces for Product, Theme, UserPreferences models
- ✅ Component prop interfaces for all major components
- ✅ API response type definitions
- ✅ Theme configuration types and color palette interfaces
- ✅ Comprehensive error handling and loading states
- ✅ Redux store state management types
- ✅ Full type safety across the application