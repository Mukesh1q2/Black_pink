# Instagram Feed Component

A real-time Instagram feed component with shopping functionality, smooth animations, and mobile-optimized layout.

## Components

### InstagramFeed

The main Instagram feed component that displays posts with shopping functionality.

#### Props

```typescript
interface InstagramFeedProps {
  maxItems?: number;              // Maximum number of posts to display (default: 12)
  refreshInterval?: number;       // Auto-refresh interval in ms (default: 15 minutes)
  onBuyNow?: (instagramPostId: string, productId?: string) => void;
  onAddToWishlist?: (instagramPostId: string, productId?: string) => void;
  onPostClick?: (post: InstagramPost) => void;
  showRefreshButton?: boolean;    // Show manual refresh button (default: true)
  autoRefresh?: boolean;          // Enable auto-refresh (default: true)
}
```

#### Features

- **Real-time Instagram Integration**: Fetches posts from Instagram Basic Display API
- **Shopping Functionality**: "Buy Now" and "Add to Wishlist" buttons on each post
- **Smooth Animations**: Fade-in animations, hover effects, and loading states
- **Mobile Optimized**: Responsive grid layout with touch-friendly interactions
- **Loading States**: Skeleton loaders during data fetching
- **Error Handling**: Graceful error display with retry functionality
- **Caching**: 15-minute cache to reduce API calls
- **Rate Limiting**: Respects Instagram API rate limits

#### Usage

```tsx
import { InstagramFeed } from './components/InstagramFeed';

function App() {
  const handleBuyNow = (instagramPostId: string) => {
    // Handle purchase logic
    console.log('Buy now clicked for post:', instagramPostId);
  };

  const handleAddToWishlist = (instagramPostId: string) => {
    // Handle wishlist logic
    console.log('Added to wishlist:', instagramPostId);
  };

  return (
    <InstagramFeed
      maxItems={12}
      onBuyNow={handleBuyNow}
      onAddToWishlist={handleAddToWishlist}
      autoRefresh={true}
    />
  );
}
```

### InstagramFeedDemo

A comprehensive demo component showcasing all Instagram feed features with interactive controls.

#### Features

- Interactive controls for testing different configurations
- Action logging to track user interactions
- Real-time parameter adjustment
- Visual feedback for all user actions

### InstagramApiDemo

A technical demo component for testing Instagram API integration and configuration.

#### Features

- Configuration status display
- Mock data toggle for development
- API error handling demonstration
- Cache management controls

## Styling

The component uses styled-components with theme integration:

- **Responsive Design**: Mobile-first approach with breakpoints
- **Theme Support**: Integrates with the app's theme system
- **Animations**: Smooth transitions and hover effects
- **Loading States**: Shimmer animations for skeleton loaders

### Key Styled Components

- `FeedContainer`: Main container with responsive padding
- `FeedGrid`: CSS Grid layout with auto-fill columns
- `PostCard`: Individual post container with hover effects
- `PostSkeleton`: Loading state placeholder
- `ActionButton`: Themed buttons for shopping actions

## Mobile Optimization

- **Responsive Grid**: Adapts from 3 columns to 1 column on mobile
- **Touch-Friendly**: Large tap targets for buttons and images
- **Performance**: Lazy loading for images and optimized animations
- **Accessibility**: Proper ARIA labels and keyboard navigation

## API Integration

The component integrates with Instagram Basic Display API through:

- `useInstagram` hook for data fetching
- `instagram.ts` service for API calls
- Automatic retry logic and error handling
- Rate limiting and caching

## Testing

Comprehensive test suite covering:

- Component rendering in different states
- User interaction handling
- Error state management
- Props validation
- Theme integration

Run tests with:
```bash
npm test InstagramFeed.test.tsx
```

## Requirements Fulfilled

✅ **Real-time Instagram post display component**
- Fetches and displays Instagram posts in real-time
- Auto-refresh functionality with configurable intervals

✅ **"Buy Now" and "Add to Wishlist" buttons**
- Interactive buttons on each Instagram post
- Callback functions for handling shopping actions

✅ **Smooth loading animations and skeleton states**
- Shimmer loading animations
- Fade-in animations for posts
- Hover effects and transitions

✅ **Mobile-optimized layout**
- Responsive CSS Grid layout
- Touch-friendly interactions
- Performance optimizations for mobile devices

## Configuration

Set up Instagram API credentials in your `.env` file:

```env
VITE_INSTAGRAM_ACCESS_TOKEN=your_access_token_here
VITE_INSTAGRAM_CLIENT_ID=your_client_id_here
```

## Dependencies

- React 18+
- styled-components
- Instagram Basic Display API
- Custom hooks and services from the app