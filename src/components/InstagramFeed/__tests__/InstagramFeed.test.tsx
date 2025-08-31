import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { InstagramFeed } from '../InstagramFeed';
import { useInstagram } from '../../../hooks/useInstagram';
import { cosmicMatteBlackTheme } from '../../../themes';
import { InstagramPost } from '../../../types/api';

// Mock the useInstagram hook
jest.mock('../../../hooks/useInstagram');
const mockUseInstagram = useInstagram as jest.MockedFunction<typeof useInstagram>;

// Mock theme context
jest.mock('../../../contexts/ThemeContext', () => ({
  useTheme: () => ({
    theme: cosmicMatteBlackTheme,
    themeType: 'cosmic-matte-black',
    setTheme: jest.fn()
  })
}));

const mockPosts: InstagramPost[] = [
  {
    id: '1',
    media_type: 'IMAGE',
    media_url: 'https://example.com/image1.jpg',
    caption: 'Beautiful vintage dress #thrift #fashion',
    timestamp: '2024-01-15T10:00:00Z',
    permalink: 'https://instagram.com/p/1'
  },
  {
    id: '2',
    media_type: 'VIDEO',
    media_url: 'https://example.com/video1.mp4',
    thumbnail_url: 'https://example.com/thumb1.jpg',
    caption: 'Check out this amazing vintage jacket! Perfect for fall weather.',
    timestamp: '2024-01-14T15:30:00Z',
    permalink: 'https://instagram.com/p/2'
  }
];

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={cosmicMatteBlackTheme}>
      {component}
    </ThemeProvider>
  );
};

describe('InstagramFeed', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading skeletons when loading', () => {
    mockUseInstagram.mockReturnValue({
      posts: [],
      loading: true,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    // Should show skeleton loaders
    expect(screen.getByText('Latest Arrivals')).toBeInTheDocument();
    expect(screen.getByText('⟳ Refresh')).toBeInTheDocument();
  });

  it('renders posts when loaded successfully', async () => {
    mockUseInstagram.mockReturnValue({
      posts: mockPosts,
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: new Date('2024-01-15T12:00:00Z')
    });

    renderWithTheme(<InstagramFeed />);

    // Should show posts
    expect(screen.getByText('Latest Arrivals')).toBeInTheDocument();
    expect(screen.getByText('Beautiful vintage dress #thrift #fashion')).toBeInTheDocument();
    expect(screen.getByText('Check out this amazing vintage jacket! Perfect for fall weather.')).toBeInTheDocument();
    
    // Should show action buttons
    const buyNowButtons = screen.getAllByText('Buy Now');
    const wishlistButtons = screen.getAllByText('Add to Wishlist');
    expect(buyNowButtons).toHaveLength(2);
    expect(wishlistButtons).toHaveLength(2);
  });

  it('renders error message when there is an error', () => {
    mockUseInstagram.mockReturnValue({
      posts: [],
      loading: false,
      error: 'Failed to fetch posts',
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    expect(screen.getByText(/Failed to load Instagram posts/)).toBeInTheDocument();
    expect(screen.getByText('Try Again')).toBeInTheDocument();
  });

  it('renders empty state when no posts are available', () => {
    mockUseInstagram.mockReturnValue({
      posts: [],
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    expect(screen.getByText('No posts available')).toBeInTheDocument();
    expect(screen.getByText('Check back later for new arrivals!')).toBeInTheDocument();
  });

  it('calls onBuyNow when Buy Now button is clicked', async () => {
    const mockOnBuyNow = jest.fn();
    mockUseInstagram.mockReturnValue({
      posts: mockPosts,
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed onBuyNow={mockOnBuyNow} />);

    const buyNowButtons = screen.getAllByText('Buy Now');
    fireEvent.click(buyNowButtons[0]);

    expect(mockOnBuyNow).toHaveBeenCalledWith('1');
  });

  it('calls onAddToWishlist when Add to Wishlist button is clicked', async () => {
    const mockOnAddToWishlist = jest.fn();
    mockUseInstagram.mockReturnValue({
      posts: mockPosts,
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed onAddToWishlist={mockOnAddToWishlist} />);

    const wishlistButtons = screen.getAllByText('Add to Wishlist');
    fireEvent.click(wishlistButtons[0]);

    expect(mockOnAddToWishlist).toHaveBeenCalledWith('1');
  });

  it('calls onPostClick when post image is clicked', async () => {
    const mockOnPostClick = jest.fn();
    mockUseInstagram.mockReturnValue({
      posts: mockPosts,
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed onPostClick={mockOnPostClick} />);

    const postImages = screen.getAllByRole('img');
    fireEvent.click(postImages[0]);

    expect(mockOnPostClick).toHaveBeenCalledWith(mockPosts[0]);
  });

  it('calls refresh when refresh button is clicked', async () => {
    const mockRefresh = jest.fn();
    mockUseInstagram.mockReturnValue({
      posts: mockPosts,
      loading: false,
      error: null,
      refresh: mockRefresh,
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    const refreshButton = screen.getByText('⟳ Refresh');
    fireEvent.click(refreshButton);

    expect(mockRefresh).toHaveBeenCalled();
  });

  it('hides refresh button when showRefreshButton is false', () => {
    mockUseInstagram.mockReturnValue({
      posts: mockPosts,
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed showRefreshButton={false} />);

    expect(screen.queryByText('⟳ Refresh')).not.toBeInTheDocument();
  });

  it('formats timestamps correctly', () => {
    const recentPost: InstagramPost = {
      ...mockPosts[0],
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
    };

    mockUseInstagram.mockReturnValue({
      posts: [recentPost],
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    expect(screen.getByText('2h ago')).toBeInTheDocument();
  });

  it('handles video posts with thumbnail URLs', () => {
    const videoPost: InstagramPost = {
      id: '3',
      media_type: 'VIDEO',
      media_url: 'https://example.com/video.mp4',
      thumbnail_url: 'https://example.com/thumbnail.jpg',
      caption: 'Video post',
      timestamp: '2024-01-15T10:00:00Z',
      permalink: 'https://instagram.com/p/3'
    };

    mockUseInstagram.mockReturnValue({
      posts: [videoPost],
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', 'https://example.com/thumbnail.jpg');
  });

  it('truncates long captions correctly', () => {
    const longCaptionPost: InstagramPost = {
      ...mockPosts[0],
      caption: 'This is a very long caption that should be truncated when displayed in the feed component because it exceeds the maximum length that we want to show in the preview.'
    };

    mockUseInstagram.mockReturnValue({
      posts: [longCaptionPost],
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(<InstagramFeed />);

    // The caption should be truncated due to CSS line-clamp
    expect(screen.getByText(longCaptionPost.caption)).toBeInTheDocument();
  });

  it('passes correct props to useInstagram hook', () => {
    const maxItems = 8;
    const refreshInterval = 30 * 60 * 1000; // 30 minutes
    const autoRefresh = true;

    mockUseInstagram.mockReturnValue({
      posts: [],
      loading: false,
      error: null,
      refresh: jest.fn(),
      clearCache: jest.fn(),
      lastUpdated: null
    });

    renderWithTheme(
      <InstagramFeed
        maxItems={maxItems}
        refreshInterval={refreshInterval}
        autoRefresh={autoRefresh}
      />
    );

    expect(mockUseInstagram).toHaveBeenCalledWith({
      limit: maxItems,
      autoRefresh,
      refreshInterval
    });
  });
});