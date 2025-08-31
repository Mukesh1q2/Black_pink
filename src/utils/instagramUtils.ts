import { InstagramPost } from '../types/api';

/**
 * Validate Instagram post data
 */
export function validateInstagramPost(post: any): post is InstagramPost {
  return (
    typeof post === 'object' &&
    post !== null &&
    typeof post.id === 'string' &&
    ['IMAGE', 'VIDEO', 'CAROUSEL_ALBUM'].includes(post.media_type) &&
    typeof post.media_url === 'string' &&
    typeof post.timestamp === 'string' &&
    typeof post.permalink === 'string'
  );
}

/**
 * Filter and validate Instagram posts
 */
export function filterValidPosts(posts: any[]): InstagramPost[] {
  return posts.filter(validateInstagramPost);
}

/**
 * Format Instagram timestamp to readable date
 */
export function formatInstagramDate(timestamp: string): string {
  try {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Unknown date';
  }
}

/**
 * Extract hashtags from Instagram caption
 */
export function extractHashtags(caption?: string): string[] {
  if (!caption) return [];
  
  const hashtagRegex = /#[\w]+/g;
  const matches = caption.match(hashtagRegex);
  return matches ? matches.map(tag => tag.toLowerCase()) : [];
}

/**
 * Check if Instagram post is a product post (contains product-related hashtags)
 */
export function isProductPost(post: InstagramPost): boolean {
  const productHashtags = [
    '#forsale', '#thrift', '#vintage', '#fashion', '#style',
    '#clothing', '#accessories', '#shop', '#boutique', '#available'
  ];
  
  const postHashtags = extractHashtags(post.caption);
  return productHashtags.some(tag => postHashtags.includes(tag));
}

/**
 * Get thumbnail URL for Instagram post
 */
export function getInstagramThumbnail(post: InstagramPost): string {
  // For videos, use thumbnail_url if available, otherwise use media_url
  if (post.media_type === 'VIDEO' && post.thumbnail_url) {
    return post.thumbnail_url;
  }
  
  return post.media_url;
}

/**
 * Generate Instagram post alt text for accessibility
 */
export function generateInstagramAltText(post: InstagramPost): string {
  const mediaType = post.media_type.toLowerCase();
  const date = formatInstagramDate(post.timestamp);
  
  if (post.caption) {
    // Extract first sentence or first 100 characters
    const firstSentence = post.caption.split('.')[0];
    const description = firstSentence.length > 100 
      ? firstSentence.substring(0, 100) + '...'
      : firstSentence;
    
    return `Instagram ${mediaType} from ${date}: ${description}`;
  }
  
  return `Instagram ${mediaType} from ${date}`;
}

/**
 * Check if Instagram access token is configured
 */
export function isInstagramConfigured(): boolean {
  const token = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;
  return Boolean(token && token !== 'your_instagram_access_token_here');
}

/**
 * Get Instagram configuration status
 */
export function getInstagramConfigStatus() {
  const token = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;
  const clientId = import.meta.env.VITE_INSTAGRAM_CLIENT_ID;
  
  return {
    hasToken: Boolean(token && token !== 'your_instagram_access_token_here'),
    hasClientId: Boolean(clientId && clientId !== 'your_instagram_client_id_here'),
    isConfigured: Boolean(
      token && 
      token !== 'your_instagram_access_token_here' &&
      clientId && 
      clientId !== 'your_instagram_client_id_here'
    ),
  };
}

/**
 * Create a mock Instagram post for development/testing
 */
export function createMockInstagramPost(overrides: Partial<InstagramPost> = {}): InstagramPost {
  return {
    id: `mock_${Date.now()}`,
    media_type: 'IMAGE',
    media_url: 'https://via.placeholder.com/400x400/ff69b4/ffffff?text=Mock+Post',
    caption: 'Beautiful thrift find! #thrift #vintage #fashion #forsale',
    timestamp: new Date().toISOString(),
    permalink: 'https://instagram.com/p/mock',
    ...overrides,
  };
}

/**
 * Generate mock Instagram posts for development
 */
export function generateMockInstagramPosts(count: number = 12): InstagramPost[] {
  const mockCaptions = [
    'Stunning vintage dress just arrived! #vintage #dress #thrift #forsale',
    'Perfect leather jacket for fall 🍂 #leather #jacket #vintage #style',
    'Gorgeous silk scarf collection ✨ #silk #scarf #accessories #boutique',
    'Retro sunglasses that never go out of style 😎 #sunglasses #retro #fashion',
    'Beautiful vintage handbag 👜 #handbag #vintage #leather #available',
    'Cozy vintage sweater perfect for winter ❄️ #sweater #cozy #vintage #warm',
  ];
  
  return Array.from({ length: count }, (_, index) => 
    createMockInstagramPost({
      id: `mock_${index + 1}`,
      caption: mockCaptions[index % mockCaptions.length],
      media_url: `https://via.placeholder.com/400x400/ff69b4/ffffff?text=Post+${index + 1}`,
    })
  );
}