import { fetchInstagramPosts, InstagramService } from '../instagram';

// Mock fetch
global.fetch = jest.fn();

describe('Instagram Service', () => {
  const mockAccessToken = 'test-access-token';
  const mockInstagramResponse = {
    data: [
      {
        id: '1',
        media_type: 'IMAGE',
        media_url: 'https://example.com/image1.jpg',
        permalink: 'https://instagram.com/p/1',
        caption: 'Beautiful vintage dress! #thrift #vintage',
        timestamp: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        media_type: 'IMAGE',
        media_url: 'https://example.com/image2.jpg',
        permalink: 'https://instagram.com/p/2',
        caption: 'New arrivals this week! #newstock #thrifting',
        timestamp: '2024-01-02T00:00:00Z',
      },
    ],
    paging: {
      next: 'https://graph.instagram.com/next-page',
    },
  };

  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  describe('fetchInstagramPosts', () => {
    it('fetches Instagram posts successfully', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockInstagramResponse,
      });

      const result = await fetchInstagramPosts(mockAccessToken, 10);

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('graph.instagram.com/me/media'),
        expect.objectContaining({
          method: 'GET',
        })
      );

      expect(result).toEqual({
        posts: mockInstagramResponse.data,
        hasMore: true,
        nextCursor: mockInstagramResponse.paging.next,
      });
    });

    it('handles API errors gracefully', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
      });

      await expect(fetchInstagramPosts(mockAccessToken, 10)).rejects.toThrow(
        'Instagram API error: 400 Bad Request'
      );
    });

    it('handles network errors', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(fetchInstagramPosts(mockAccessToken, 10)).rejects.toThrow(
        'Network error'
      );
    });

    it('filters out non-image posts', async () => {
      const mixedMediaResponse = {
        data: [
          {
            id: '1',
            media_type: 'IMAGE',
            media_url: 'https://example.com/image1.jpg',
            permalink: 'https://instagram.com/p/1',
            caption: 'Image post',
            timestamp: '2024-01-01T00:00:00Z',
          },
          {
            id: '2',
            media_type: 'VIDEO',
            media_url: 'https://example.com/video1.mp4',
            permalink: 'https://instagram.com/p/2',
            caption: 'Video post',
            timestamp: '2024-01-02T00:00:00Z',
          },
        ],
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mixedMediaResponse,
      });

      const result = await fetchInstagramPosts(mockAccessToken, 10);

      expect(result.posts).toHaveLength(1);
      expect(result.posts[0].media_type).toBe('IMAGE');
    });
  });

  describe('InstagramService', () => {
    let service: InstagramService;

    beforeEach(() => {
      service = new InstagramService(mockAccessToken);
    });

    it('initializes with access token', () => {
      expect(service).toBeInstanceOf(InstagramService);
    });

    it('caches posts to avoid repeated API calls', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockInstagramResponse,
      });

      // First call
      await service.getPosts(10);
      expect(fetch).toHaveBeenCalledTimes(1);

      // Second call within cache time should not trigger new fetch
      await service.getPosts(10);
      expect(fetch).toHaveBeenCalledTimes(1);
    });

    it('refreshes cache after expiry', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockInstagramResponse,
      });

      // Mock Date.now to control cache expiry
      const originalDateNow = Date.now;
      let mockTime = 1000;
      Date.now = jest.fn(() => mockTime);

      // First call
      await service.getPosts(10);
      expect(fetch).toHaveBeenCalledTimes(1);

      // Advance time beyond cache expiry (5 minutes = 300000ms)
      mockTime += 300001;

      // Second call should trigger new fetch
      await service.getPosts(10);
      expect(fetch).toHaveBeenCalledTimes(2);

      // Restore Date.now
      Date.now = originalDateNow;
    });

    it('handles rate limiting with retry logic', async () => {
      // First call returns rate limit error
      (fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: false,
          status: 429,
          statusText: 'Too Many Requests',
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockInstagramResponse,
        });

      const result = await service.getPosts(10);

      expect(fetch).toHaveBeenCalledTimes(2);
      expect(result.posts).toEqual(mockInstagramResponse.data);
    });

    it('extracts product tags from captions', async () => {
      const postsWithTags = {
        data: [
          {
            id: '1',
            media_type: 'IMAGE',
            media_url: 'https://example.com/image1.jpg',
            permalink: 'https://instagram.com/p/1',
            caption: 'Beautiful vintage dress! #vintage #dress #forsale $45',
            timestamp: '2024-01-01T00:00:00Z',
          },
        ],
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => postsWithTags,
      });

      const result = await service.getPosts(10);
      const post = result.posts[0];

      expect(post.extractedTags).toContain('vintage');
      expect(post.extractedTags).toContain('dress');
      expect(post.extractedPrice).toBe(45);
    });
  });
});