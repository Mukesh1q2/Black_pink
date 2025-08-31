import React, { useState, useCallback } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useInstagram } from '../../hooks/useInstagram';
import { InstagramPost } from '../../types/api';
import { Product } from '../../types/product';
import { useTheme } from '../../contexts/ThemeContext';

// Animation keyframes
const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const scaleHover = keyframes`
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.05);
  }
`;

// Styled components
const FeedContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const FeedHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-direction: column;
    text-align: center;
  }
`;

const FeedTitle = styled.h2`
  font-family: ${props => props.theme.typography.headingFont};
  font-size: ${props => props.theme.typography.sizes['2xl']};
  font-weight: ${props => props.theme.typography.weights.bold};
  color: ${props => props.theme.colors.text};
  margin: 0;
`;

const RefreshButton = styled.button`
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.background};
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-family: ${props => props.theme.typography.bodyFont};
  font-weight: ${props => props.theme.typography.weights.medium};
  cursor: pointer;
  transition: all ${props => props.theme.animations.hover.duration}s ${props => props.theme.animations.hover.easing};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: ${props => props.theme.colors.hover};
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const FeedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const PostCard = styled.div`
  background: ${props => props.theme.colors.surface};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all ${props => props.theme.animations.hover.duration}s ${props => props.theme.animations.hover.easing};
  animation: ${fadeIn} 0.6s ease-out;
  border: 1px solid ${props => props.theme.colors.border};

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const PostImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
`;

const PostImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${props => props.theme.animations.hover.duration}s ${props => props.theme.animations.hover.easing};

  ${PostCard}:hover & {
    transform: scale(1.05);
  }
`;

const PostOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 60%,
    rgba(0, 0, 0, 0.7) 100%
  );
  opacity: 0;
  transition: opacity ${props => props.theme.animations.hover.duration}s ${props => props.theme.animations.hover.easing};

  ${PostCard}:hover & {
    opacity: 1;
  }
`;

const PostContent = styled.div`
  padding: 1.5rem;
`;

const PostCaption = styled.p`
  font-family: ${props => props.theme.typography.bodyFont};
  font-size: ${props => props.theme.typography.sizes.sm};
  color: ${props => props.theme.colors.text};
  line-height: 1.5;
  margin: 0 0 1rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const PostActions = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button<{ variant: 'primary' | 'secondary' }>`
  flex: 1;
  min-width: 120px;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 8px;
  font-family: ${props => props.theme.typography.bodyFont};
  font-weight: ${props => props.theme.typography.weights.medium};
  font-size: ${props => props.theme.typography.sizes.sm};
  cursor: pointer;
  transition: all ${props => props.theme.animations.hover.duration}s ${props => props.theme.animations.hover.easing};

  ${props => props.variant === 'primary' ? css`
    background: ${props.theme.colors.accent};
    color: ${props.theme.colors.background};

    &:hover {
      background: ${props.theme.colors.hover};
      transform: translateY(-1px);
    }
  ` : css`
    background: transparent;
    color: ${props.theme.colors.text};
    border: 1px solid ${props.theme.colors.border};

    &:hover {
      background: ${props.theme.colors.hover};
      border-color: ${props.theme.colors.accent};
    }
  `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const PostTimestamp = styled.span`
  font-family: ${props => props.theme.typography.bodyFont};
  font-size: ${props => props.theme.typography.sizes.xs};
  color: ${props => props.theme.colors.text};
  opacity: 0.7;
  margin-top: 0.5rem;
  display: block;
`;

// Skeleton loading components
const SkeletonCard = styled.div`
  background: ${props => props.theme.colors.surface};
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.border};
`;

const SkeletonImage = styled.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(90deg, ${props => props.theme.colors.border} 25%, ${props => props.theme.colors.hover} 50%, ${props => props.theme.colors.border} 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
`;

const SkeletonContent = styled.div`
  padding: 1.5rem;
`;

const SkeletonText = styled.div<{ width?: string; height?: string }>`
  width: ${props => props.width || '100%'};
  height: ${props => props.height || '1rem'};
  background: linear-gradient(90deg, ${props => props.theme.colors.border} 25%, ${props => props.theme.colors.hover} 50%, ${props => props.theme.colors.border} 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: 4px;
  margin-bottom: 0.5rem;
`;

const SkeletonButtons = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
`;

const SkeletonButton = styled.div`
  flex: 1;
  height: 2.5rem;
  background: linear-gradient(90deg, ${props => props.theme.colors.border} 25%, ${props => props.theme.colors.hover} 50%, ${props => props.theme.colors.border} 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: 8px;
`;

const ErrorMessage = styled.div`
  background: ${props => props.theme.colors.surface};
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  color: #721c24;
  text-align: center;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: ${props => props.theme.colors.text};
  opacity: 0.7;
`;

// Component props interface
export interface InstagramFeedProps {
  maxItems?: number;
  refreshInterval?: number;
  onBuyNow?: (instagramPostId: string, productId?: string) => void;
  onAddToWishlist?: (instagramPostId: string, productId?: string) => void;
  onPostClick?: (post: InstagramPost) => void;
  showRefreshButton?: boolean;
  autoRefresh?: boolean;
}

// Skeleton component
const PostSkeleton: React.FC = () => (
  <SkeletonCard>
    <SkeletonImage />
    <SkeletonContent>
      <SkeletonText width="100%" />
      <SkeletonText width="80%" />
      <SkeletonText width="60%" />
      <SkeletonButtons>
        <SkeletonButton />
        <SkeletonButton />
      </SkeletonButtons>
    </SkeletonContent>
  </SkeletonCard>
);

/**
 * Instagram Feed Component
 * Displays real-time Instagram posts with shopping functionality
 */
export const InstagramFeed: React.FC<InstagramFeedProps> = ({
  maxItems = 12,
  refreshInterval = 15 * 60 * 1000, // 15 minutes
  onBuyNow,
  onAddToWishlist,
  onPostClick,
  showRefreshButton = true,
  autoRefresh = true
}) => {
  const { theme } = useTheme();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { posts, loading, error, refresh, lastUpdated } = useInstagram({
    limit: maxItems,
    autoRefresh,
    refreshInterval
  });

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refresh();
    } finally {
      setIsRefreshing(false);
    }
  }, [refresh]);

  const handleBuyNow = useCallback((post: InstagramPost) => {
    if (onBuyNow) {
      // In a real implementation, you'd look up the product by Instagram post ID
      onBuyNow(post.id);
    }
  }, [onBuyNow]);

  const handleAddToWishlist = useCallback((post: InstagramPost) => {
    if (onAddToWishlist) {
      // In a real implementation, you'd look up the product by Instagram post ID
      onAddToWishlist(post.id);
    }
  }, [onAddToWishlist]);

  const handlePostClick = useCallback((post: InstagramPost) => {
    if (onPostClick) {
      onPostClick(post);
    }
  }, [onPostClick]);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <FeedContainer>
      <FeedHeader>
        <FeedTitle>Latest Arrivals</FeedTitle>
        {showRefreshButton && (
          <RefreshButton 
            onClick={handleRefresh} 
            disabled={loading || isRefreshing}
          >
            {(loading || isRefreshing) ? '↻' : '⟳'} Refresh
          </RefreshButton>
        )}
      </FeedHeader>

      {error && (
        <ErrorMessage>
          Failed to load Instagram posts: {error}
          <br />
          <button onClick={handleRefresh} style={{ marginTop: '0.5rem' }}>
            Try Again
          </button>
        </ErrorMessage>
      )}

      <FeedGrid>
        {loading && posts.length === 0 ? (
          // Show skeletons on initial load
          Array.from({ length: 6 }, (_, index) => (
            <PostSkeleton key={`skeleton-${index}`} />
          ))
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <PostCard key={post.id}>
              <PostImageContainer onClick={() => handlePostClick(post)}>
                <PostImage
                  src={post.media_type === 'VIDEO' ? post.thumbnail_url || post.media_url : post.media_url}
                  alt={post.caption || 'Instagram post'}
                  loading="lazy"
                />
                <PostOverlay />
              </PostImageContainer>
              
              <PostContent>
                {post.caption && (
                  <PostCaption>{post.caption}</PostCaption>
                )}
                
                <PostActions>
                  <ActionButton
                    variant="primary"
                    onClick={() => handleBuyNow(post)}
                  >
                    Buy Now
                  </ActionButton>
                  <ActionButton
                    variant="secondary"
                    onClick={() => handleAddToWishlist(post)}
                  >
                    Add to Wishlist
                  </ActionButton>
                </PostActions>
                
                <PostTimestamp>
                  {formatTimestamp(post.timestamp)}
                </PostTimestamp>
              </PostContent>
            </PostCard>
          ))
        ) : (
          <EmptyState>
            <h3>No posts available</h3>
            <p>Check back later for new arrivals!</p>
          </EmptyState>
        )}
      </FeedGrid>

      {lastUpdated && (
        <div style={{ textAlign: 'center', marginTop: '2rem', opacity: 0.7 }}>
          <small>Last updated: {lastUpdated.toLocaleString()}</small>
        </div>
      )}
    </FeedContainer>
  );
};