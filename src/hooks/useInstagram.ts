import { useState, useEffect, useCallback } from 'react';
import { InstagramPost } from '../types/api';
import { fetchInstagramPosts, clearInstagramCache } from '../services/instagram';

interface UseInstagramOptions {
  limit?: number;
  autoRefresh?: boolean;
  refreshInterval?: number; // in milliseconds
}

interface UseInstagramReturn {
  posts: InstagramPost[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  clearCache: () => void;
  lastUpdated: Date | null;
}

/**
 * Custom hook for managing Instagram posts
 */
export function useInstagram(options: UseInstagramOptions = {}): UseInstagramReturn {
  const {
    limit = 12,
    autoRefresh = false,
    refreshInterval = 15 * 60 * 1000, // 15 minutes
  } = options;

  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetchInstagramPosts(limit);
      
      if (response.success && response.data) {
        setPosts(response.data);
        setLastUpdated(new Date());
      } else {
        setError(response.error || 'Failed to fetch Instagram posts');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  const refresh = useCallback(async () => {
    await fetchPosts();
  }, [fetchPosts]);

  const handleClearCache = useCallback(() => {
    clearInstagramCache();
    fetchPosts();
  }, [fetchPosts]);

  // Initial fetch
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Auto-refresh setup
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchPosts();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, fetchPosts]);

  return {
    posts,
    loading,
    error,
    refresh,
    clearCache: handleClearCache,
    lastUpdated,
  };
}