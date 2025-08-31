import React, { useState } from 'react';
import styled from 'styled-components';
import { useInstagram } from '../../hooks/useInstagram';
import { 
  isInstagramConfigured, 
  getInstagramConfigStatus, 
  generateMockInstagramPosts 
} from '../../utils/instagramUtils';

const DemoContainer = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

const StatusCard = styled.div<{ status: 'success' | 'warning' | 'error' }>`
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  background-color: ${props => {
    switch (props.status) {
      case 'success': return '#d4edda';
      case 'warning': return '#fff3cd';
      case 'error': return '#f8d7da';
      default: return '#f8f9fa';
    }
  }};
  border: 1px solid ${props => {
    switch (props.status) {
      case 'success': return '#c3e6cb';
      case 'warning': return '#ffeaa7';
      case 'error': return '#f5c6cb';
      default: return '#dee2e6';
    }
  }};
`;

const Button = styled.button`
  background: #ff69b4;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  margin: 0.5rem 0.5rem 0.5rem 0;
  
  &:hover {
    background: #e55aa0;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const PostGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const PostCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
`;

const PostImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const PostCaption = styled.p`
  padding: 0.5rem;
  font-size: 0.9rem;
  margin: 0;
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #ff69b4;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Demo component to test Instagram API integration
 */
export const InstagramApiDemo: React.FC = () => {
  const [useMockData, setUseMockData] = useState(false);
  const configStatus = getInstagramConfigStatus();
  const isConfigured = isInstagramConfigured();
  
  // Use the Instagram hook with conditional mock data
  const { posts, loading, error, refresh, clearCache, lastUpdated } = useInstagram({
    limit: 12,
    autoRefresh: false,
  });

  // Generate mock posts for demo purposes
  const mockPosts = generateMockInstagramPosts(6);
  const displayPosts = useMockData ? mockPosts : posts;

  const handleToggleMockData = () => {
    setUseMockData(!useMockData);
  };

  const handleRefresh = async () => {
    if (useMockData) {
      // For mock data, just toggle to simulate refresh
      setUseMockData(false);
      setTimeout(() => setUseMockData(true), 100);
    } else {
      await refresh();
    }
  };

  return (
    <DemoContainer>
      <h2>Instagram API Integration Demo</h2>
      
      {/* Configuration Status */}
      <StatusCard status={isConfigured ? 'success' : 'warning'}>
        <h3>Configuration Status</h3>
        <p>Access Token: {configStatus.hasToken ? '✅ Configured' : '❌ Not configured'}</p>
        <p>Client ID: {configStatus.hasClientId ? '✅ Configured' : '❌ Not configured'}</p>
        <p>Overall Status: {configStatus.isConfigured ? '✅ Ready' : '⚠️ Needs configuration'}</p>
        {!configStatus.isConfigured && (
          <p><small>Configure your Instagram credentials in the .env file to use real data.</small></p>
        )}
      </StatusCard>

      {/* Controls */}
      <div>
        <Button onClick={handleRefresh} disabled={loading}>
          {loading ? <LoadingSpinner /> : 'Refresh Posts'}
        </Button>
        <Button onClick={handleToggleMockData}>
          {useMockData ? 'Use Real Data' : 'Use Mock Data'}
        </Button>
        <Button onClick={clearCache}>
          Clear Cache
        </Button>
      </div>

      {/* Status Information */}
      {lastUpdated && (
        <p><small>Last updated: {lastUpdated.toLocaleString()}</small></p>
      )}
      
      {useMockData && (
        <StatusCard status="warning">
          <p>📝 Currently showing mock data for demonstration purposes.</p>
        </StatusCard>
      )}

      {/* Error Display */}
      {error && !useMockData && (
        <StatusCard status="error">
          <h4>Error</h4>
          <p>{error}</p>
          <p><small>Try using mock data to see the component in action.</small></p>
        </StatusCard>
      )}

      {/* Loading State */}
      {loading && !useMockData && (
        <StatusCard status="warning">
          <p>Loading Instagram posts... <LoadingSpinner /></p>
        </StatusCard>
      )}

      {/* Posts Display */}
      {displayPosts.length > 0 && (
        <>
          <h3>Instagram Posts ({displayPosts.length})</h3>
          <PostGrid>
            {displayPosts.map((post) => (
              <PostCard key={post.id}>
                <PostImage 
                  src={post.media_type === 'VIDEO' ? post.thumbnail_url || post.media_url : post.media_url}
                  alt={post.caption || 'Instagram post'}
                />
                {post.caption && (
                  <PostCaption>
                    {post.caption.length > 100 
                      ? `${post.caption.substring(0, 100)}...` 
                      : post.caption
                    }
                  </PostCaption>
                )}
              </PostCard>
            ))}
          </PostGrid>
        </>
      )}

      {/* No Posts Message */}
      {displayPosts.length === 0 && !loading && !error && (
        <StatusCard status="warning">
          <p>No Instagram posts found. Try refreshing or using mock data.</p>
        </StatusCard>
      )}

      {/* API Information */}
      <StatusCard status="success">
        <h4>Instagram API Features Implemented:</h4>
        <ul>
          <li>✅ Instagram Basic Display API integration</li>
          <li>✅ Rate limiting (200 requests/hour)</li>
          <li>✅ Caching (15-minute cache duration)</li>
          <li>✅ Error handling and retry logic</li>
          <li>✅ Mock data for development/testing</li>
          <li>✅ Post validation and filtering</li>
          <li>✅ Responsive image handling</li>
          <li>✅ TypeScript type safety</li>
        </ul>
      </StatusCard>
    </DemoContainer>
  );
};