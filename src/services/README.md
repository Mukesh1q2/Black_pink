# Instagram API Service

This service provides integration with the Instagram Basic Display API for fetching and displaying Instagram posts in the thrift store website.

## Features

### ✅ Implemented Features

- **Instagram Basic Display API Integration**: Fetch user media posts
- **Rate Limiting**: Respects Instagram's 200 requests/hour limit
- **Caching**: 15-minute cache to reduce API calls and improve performance
- **Error Handling**: Comprehensive error handling with retry logic
- **Mock Data Support**: Development-friendly mock data generation
- **TypeScript Support**: Full type safety with TypeScript interfaces
- **Validation**: Post data validation and filtering
- **Accessibility**: Alt text generation for images

### 🔧 Configuration

1. **Environment Variables**: Configure in `.env` file:
   ```
   VITE_INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token_here
   VITE_INSTAGRAM_CLIENT_ID=your_instagram_client_id_here
   ```

2. **Instagram App Setup**:
   - Create an Instagram Basic Display app in Facebook Developer Console
   - Generate a long-lived access token
   - Configure redirect URIs and permissions

### 📚 API Reference

#### Core Functions

```typescript
// Fetch Instagram posts
const response = await fetchInstagramPosts(limit?: number);

// Fetch specific post
const post = await fetchInstagramPost(postId: string);

// Refresh access token
const newToken = await refreshInstagramToken();

// Cache management
clearInstagramCache();
const stats = getCacheStats();
const rateLimitStatus = getRateLimitStatus();
```

#### React Hook

```typescript
const {
  posts,
  loading,
  error,
  refresh,
  clearCache,
  lastUpdated
} = useInstagram({
  limit: 12,
  autoRefresh: true,
  refreshInterval: 15 * 60 * 1000 // 15 minutes
});
```

#### Utility Functions

```typescript
// Validation
const isValid = validateInstagramPost(post);
const validPosts = filterValidPosts(posts);

// Content processing
const hashtags = extractHashtags(caption);
const isProduct = isProductPost(post);
const thumbnail = getInstagramThumbnail(post);
const altText = generateInstagramAltText(post);

// Configuration
const isConfigured = isInstagramConfigured();
const status = getInstagramConfigStatus();

// Mock data for development
const mockPost = createMockInstagramPost();
const mockPosts = generateMockInstagramPosts(12);
```

### 🚀 Usage Examples

#### Basic Usage

```typescript
import { useInstagram } from '../hooks/useInstagram';

function InstagramFeed() {
  const { posts, loading, error } = useInstagram({ limit: 6 });
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      {posts.map(post => (
        <img key={post.id} src={post.media_url} alt={post.caption} />
      ))}
    </div>
  );
}
```

#### With Mock Data Fallback

```typescript
import { useInstagram } from '../hooks/useInstagram';
import { isInstagramConfigured, generateMockInstagramPosts } from '../utils/instagramUtils';

function InstagramFeed() {
  const { posts, loading, error } = useInstagram();
  const isConfigured = isInstagramConfigured();
  
  // Use mock data if not configured or on error
  const displayPosts = (!isConfigured || error) 
    ? generateMockInstagramPosts(6) 
    : posts;
  
  return (
    <div>
      {!isConfigured && <p>Using mock data - configure Instagram API for real posts</p>}
      {displayPosts.map(post => (
        <img key={post.id} src={post.media_url} alt={post.caption} />
      ))}
    </div>
  );
}
```

### 🔒 Security Considerations

- Access tokens are stored in environment variables
- Rate limiting prevents API abuse
- Input validation on all API responses
- Error messages don't expose sensitive information
- HTTPS-only API communication

### 🧪 Testing

The service includes comprehensive test coverage:

- Unit tests for all utility functions
- API service tests with mocked responses
- Error handling tests
- Cache functionality tests
- Rate limiting tests

### 📈 Performance

- **Caching**: 15-minute cache reduces API calls
- **Rate Limiting**: Prevents hitting Instagram's limits
- **Lazy Loading**: Images can be lazy-loaded in components
- **Error Recovery**: Graceful fallbacks to cached or mock data
- **Optimized Requests**: Minimal required fields in API calls

### 🔄 Rate Limiting Details

Instagram Basic Display API limits:
- 200 requests per hour per access token
- Rate limit resets every hour
- Service tracks requests and prevents exceeding limits
- Exponential backoff on retries

### 💾 Caching Strategy

- **Duration**: 15 minutes per cache entry
- **Storage**: In-memory cache (resets on app restart)
- **Keys**: Based on request parameters (e.g., `instagram_posts_12`)
- **Invalidation**: Manual cache clearing available
- **Statistics**: Cache hit/miss tracking

### 🚨 Error Handling

The service handles various error scenarios:

- **Network Errors**: Retry with exponential backoff
- **Authentication Errors**: Clear error messages, no retries
- **Rate Limit Errors**: Informative messages about limits
- **Invalid Responses**: Data validation and filtering
- **Missing Configuration**: Graceful fallback to mock data

### 🔮 Future Enhancements

Potential improvements for future iterations:

- **Persistent Caching**: Use localStorage or IndexedDB
- **Real-time Updates**: WebSocket integration for live updates
- **Advanced Filtering**: Filter by hashtags, date ranges
- **Batch Operations**: Bulk post processing
- **Analytics**: Track popular posts and engagement
- **Webhook Integration**: Real-time notifications for new posts