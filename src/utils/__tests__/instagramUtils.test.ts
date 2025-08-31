import { describe, it, expect, vi } from 'vitest';
import {
  validateInstagramPost,
  filterValidPosts,
  formatInstagramDate,
  extractHashtags,
  isProductPost,
  getInstagramThumbnail,
  generateInstagramAltText,
  isInstagramConfigured,
  createMockInstagramPost,
  generateMockInstagramPosts,
} from '../instagramUtils';
import { InstagramPost } from '../../types/api';

describe('Instagram Utils', () => {
  const validPost: InstagramPost = {
    id: '1',
    media_type: 'IMAGE',
    media_url: 'https://example.com/image.jpg',
    caption: 'Test post #fashion #thrift',
    timestamp: '2024-01-01T12:00:00Z',
    permalink: 'https://instagram.com/p/1',
  };

  describe('validateInstagramPost', () => {
    it('should validate a correct Instagram post', () => {
      expect(validateInstagramPost(validPost)).toBe(true);
    });

    it('should reject invalid posts', () => {
      expect(validateInstagramPost(null)).toBe(false);
      expect(validateInstagramPost({})).toBe(false);
      expect(validateInstagramPost({ id: '1' })).toBe(false);
      expect(validateInstagramPost({ ...validPost, media_type: 'INVALID' })).toBe(false);
    });
  });

  describe('filterValidPosts', () => {
    it('should filter out invalid posts', () => {
      const posts = [
        validPost,
        { id: '2' }, // invalid
        {
          id: '3',
          media_type: 'VIDEO',
          media_url: 'https://example.com/video.mp4',
          timestamp: '2024-01-02T12:00:00Z',
          permalink: 'https://instagram.com/p/3',
        },
      ];

      const filtered = filterValidPosts(posts);
      expect(filtered).toHaveLength(2);
      expect(filtered[0].id).toBe('1');
      expect(filtered[1].id).toBe('3');
    });
  });

  describe('formatInstagramDate', () => {
    it('should format valid timestamps', () => {
      const formatted = formatInstagramDate('2024-01-01T12:00:00Z');
      expect(formatted).toMatch(/Jan 1, 2024/);
    });

    it('should handle invalid timestamps', () => {
      expect(formatInstagramDate('invalid')).toBe('Unknown date');
    });
  });

  describe('extractHashtags', () => {
    it('should extract hashtags from caption', () => {
      const hashtags = extractHashtags('Love this #vintage #dress #fashion!');
      expect(hashtags).toEqual(['#vintage', '#dress', '#fashion']);
    });

    it('should return empty array for no caption', () => {
      expect(extractHashtags()).toEqual([]);
      expect(extractHashtags('')).toEqual([]);
    });

    it('should return empty array for no hashtags', () => {
      expect(extractHashtags('No hashtags here')).toEqual([]);
    });
  });

  describe('isProductPost', () => {
    it('should identify product posts', () => {
      const productPost = {
        ...validPost,
        caption: 'Beautiful dress #forsale #vintage',
      };
      expect(isProductPost(productPost)).toBe(true);
    });

    it('should identify non-product posts', () => {
      const nonProductPost = {
        ...validPost,
        caption: 'Just a regular post #life #happy',
      };
      expect(isProductPost(nonProductPost)).toBe(false);
    });
  });

  describe('getInstagramThumbnail', () => {
    it('should return thumbnail_url for videos when available', () => {
      const videoPost = {
        ...validPost,
        media_type: 'VIDEO' as const,
        thumbnail_url: 'https://example.com/thumb.jpg',
      };
      expect(getInstagramThumbnail(videoPost)).toBe('https://example.com/thumb.jpg');
    });

    it('should return media_url for images', () => {
      expect(getInstagramThumbnail(validPost)).toBe(validPost.media_url);
    });

    it('should return media_url for videos without thumbnail', () => {
      const videoPost = {
        ...validPost,
        media_type: 'VIDEO' as const,
      };
      expect(getInstagramThumbnail(videoPost)).toBe(validPost.media_url);
    });
  });

  describe('generateInstagramAltText', () => {
    it('should generate alt text with caption', () => {
      const altText = generateInstagramAltText(validPost);
      expect(altText).toContain('Instagram image');
      expect(altText).toContain('Test post #fashion #thrift');
    });

    it('should generate alt text without caption', () => {
      const postWithoutCaption = { ...validPost, caption: undefined };
      const altText = generateInstagramAltText(postWithoutCaption);
      expect(altText).toContain('Instagram image');
      expect(altText).not.toContain('Test post');
    });
  });

  describe('isInstagramConfigured', () => {
    it('should check if Instagram is configured', () => {
      // Mock environment variable
      vi.stubEnv('VITE_INSTAGRAM_ACCESS_TOKEN', 'real_token');
      expect(isInstagramConfigured()).toBe(true);

      vi.stubEnv('VITE_INSTAGRAM_ACCESS_TOKEN', 'your_instagram_access_token_here');
      expect(isInstagramConfigured()).toBe(false);

      vi.stubEnv('VITE_INSTAGRAM_ACCESS_TOKEN', '');
      expect(isInstagramConfigured()).toBe(false);
    });
  });

  describe('createMockInstagramPost', () => {
    it('should create a mock post with defaults', () => {
      const mockPost = createMockInstagramPost();
      expect(mockPost.id).toMatch(/^mock_/);
      expect(mockPost.media_type).toBe('IMAGE');
      expect(mockPost.media_url).toContain('placeholder');
    });

    it('should create a mock post with overrides', () => {
      const mockPost = createMockInstagramPost({
        id: 'custom_id',
        media_type: 'VIDEO',
      });
      expect(mockPost.id).toBe('custom_id');
      expect(mockPost.media_type).toBe('VIDEO');
    });
  });

  describe('generateMockInstagramPosts', () => {
    it('should generate specified number of mock posts', () => {
      const posts = generateMockInstagramPosts(5);
      expect(posts).toHaveLength(5);
      expect(posts[0].id).toBe('mock_1');
      expect(posts[4].id).toBe('mock_5');
    });

    it('should generate default number of posts', () => {
      const posts = generateMockInstagramPosts();
      expect(posts).toHaveLength(12);
    });
  });
});