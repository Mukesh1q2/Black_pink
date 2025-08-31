import { InstagramPost, InstagramFeedResponse, ApiError } from '../types/api';

// Instagram API Configuration
const INSTAGRAM_BASE_URL = 'https://graph.instagram.com';
const ACCESS_TOKEN = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;

// Rate limiting configuration
const RATE_LIMIT = {
  maxRequests: 200, // Instagram allows 200 requests per hour
  windowMs: 60 * 60 * 1000, // 1 hour
  requests: new Map<string, number[]>(),
};

// Cache configuration
interface CacheEntry {
  data: InstagramPost[];
  timestamp: number;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

/**
 * Check if we're within rate limits
 */
function checkRateLimit(endpoint: string): boolean {
  const now = Date.now();
  const requests = RATE_LIMIT.requests.get(endpoint) || [];
  
  // Remove requests older than the window
  const validRequests = requests.filter(time => now - time < RATE_LIMIT.windowMs);
  
  if (validRequests.length >= RATE_LIMIT.maxRequests) {
    return false;
  }
  
  // Add current request
  validRequests.push(now);
  RATE_LIMIT.requests.set(endpoint, validRequests);
  
  return true;
}

/**
 * Get cached data if available and not expired
 */
function getCachedData(key: string): InstagramPost[] | null {
  const cached = cache.get(key);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }
  return null;
}

/**
 * Cache data with expiration
 */
function setCachedData(key: string, data: InstagramPost[]): void {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    expiresAt: Date.now() + CACHE_DURATION,
  });
}

/**
 * Retry logic for API requests
 */
async function retryRequest<T>(
  requestFn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error as Error;
      
      // Don't retry on authentication errors
      if (error instanceof Error && error.message.includes('401')) {
        throw error;
      }
      
      if (attempt < maxRetries) {
        // Exponential backoff
        const waitTime = delay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }
  
  throw lastError!;
}

/**
 * Make authenticated request to Instagram API
 */
async function makeInstagramRequest(endpoint: string): Promise<any> {
  if (!ACCESS_TOKEN) {
    throw new Error('Instagram access token not configured');
  }
  
  if (!checkRateLimit(endpoint)) {
    throw new Error('Rate limit exceeded. Please try again later.');
  }
  
  const url = `${INSTAGRAM_BASE_URL}${endpoint}`;
  const urlWithToken = `${url}${url.includes('?') ? '&' : '?'}access_token=${ACCESS_TOKEN}`;
  
  const response = await fetch(urlWithToken, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Instagram API error: ${response.status} - ${errorData.error?.message || response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch Instagram posts from user's media
 */
export async function fetchInstagramPosts(limit: number = 12): Promise<InstagramFeedResponse> {
  try {
    // Check cache first
    const cacheKey = `instagram_posts_${limit}`;
    const cachedData = getCachedData(cacheKey);
    
    if (cachedData) {
      return {
        success: true,
        data: cachedData,
        message: 'Posts retrieved from cache',
        timestamp: new Date().toISOString(),
      };
    }
    
    // Fetch user's media
    const response = await retryRequest(() => 
      makeInstagramRequest(`/me/media?fields=id,media_type,media_url,thumbnail_url,caption,timestamp,permalink&limit=${limit}`)
    );
    
    const posts: InstagramPost[] = response.data || [];
    
    // Cache the results
    setCachedData(cacheKey, posts);
    
    return {
      success: true,
      data: posts,
      message: 'Posts retrieved successfully',
      timestamp: new Date().toISOString(),
    };
    
  } catch (error) {
    console.error('Error fetching Instagram posts:', error);
    
    const apiError: ApiError = {
      code: 'INSTAGRAM_FETCH_ERROR',
      message: error instanceof Error ? error.message : 'Failed to fetch Instagram posts',
      timestamp: new Date().toISOString(),
    };
    
    return {
      success: false,
      error: apiError.message,
      timestamp: apiError.timestamp,
    };
  }
}

/**
 * Fetch a specific Instagram post by ID
 */
export async function fetchInstagramPost(postId: string): Promise<InstagramPost | null> {
  try {
    const response = await retryRequest(() =>
      makeInstagramRequest(`/${postId}?fields=id,media_type,media_url,thumbnail_url,caption,timestamp,permalink`)
    );
    
    return response;
    
  } catch (error) {
    console.error(`Error fetching Instagram post ${postId}:`, error);
    return null;
  }
}

/**
 * Refresh Instagram access token (for long-lived tokens)
 */
export async function refreshInstagramToken(): Promise<{ access_token: string; expires_in: number } | null> {
  try {
    if (!ACCESS_TOKEN) {
      throw new Error('No access token to refresh');
    }
    
    const response = await retryRequest(() =>
      makeInstagramRequest(`/refresh_access_token?grant_type=ig_refresh_token`)
    );
    
    return {
      access_token: response.access_token,
      expires_in: response.expires_in,
    };
    
  } catch (error) {
    console.error('Error refreshing Instagram token:', error);
    return null;
  }
}

/**
 * Clear Instagram cache
 */
export function clearInstagramCache(): void {
  cache.clear();
}

/**
 * Get cache statistics
 */
export function getCacheStats() {
  const entries = Array.from(cache.entries());
  return {
    totalEntries: entries.length,
    entries: entries.map(([key, value]) => ({
      key,
      timestamp: value.timestamp,
      expiresAt: value.expiresAt,
      isExpired: Date.now() > value.expiresAt,
      itemCount: value.data.length,
    })),
  };
}

/**
 * Get rate limit status
 */
export function getRateLimitStatus() {
  const now = Date.now();
  const status = Array.from(RATE_LIMIT.requests.entries()).map(([endpoint, requests]) => {
    const validRequests = requests.filter(time => now - time < RATE_LIMIT.windowMs);
    return {
      endpoint,
      requestsInWindow: validRequests.length,
      maxRequests: RATE_LIMIT.maxRequests,
      resetTime: Math.min(...validRequests) + RATE_LIMIT.windowMs,
    };
  });
  
  return status;
}