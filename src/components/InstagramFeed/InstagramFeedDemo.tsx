import React, { useState } from 'react';
import styled from 'styled-components';
import { InstagramFeed } from './InstagramFeed';
import { InstagramPost } from '../../types/api';
import { generateMockInstagramPosts } from '../../utils/instagramUtils';

const DemoContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const DemoHeader = styled.div`
  margin-bottom: 2rem;
  text-align: center;
`;

const DemoTitle = styled.h1`
  font-family: ${props => props.theme.typography.headingFont};
  font-size: ${props => props.theme.typography.sizes['3xl']};
  color: ${props => props.theme.colors.text};
  margin-bottom: 1rem;
`;

const DemoDescription = styled.p`
  font-family: ${props => props.theme.typography.bodyFont};
  font-size: ${props => props.theme.typography.sizes.lg};
  color: ${props => props.theme.colors.text};
  opacity: 0.8;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const ControlsSection = styled.div`
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const ControlsTitle = styled.h3`
  font-family: ${props => props.theme.typography.headingFont};
  color: ${props => props.theme.colors.text};
  margin-bottom: 1rem;
`;

const ControlsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  align-items: center;
`;

const ControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ControlLabel = styled.label`
  font-family: ${props => props.theme.typography.bodyFont};
  font-size: ${props => props.theme.typography.sizes.sm};
  font-weight: ${props => props.theme.typography.weights.medium};
  color: ${props => props.theme.colors.text};
`;

const ControlInput = styled.input`
  padding: 0.5rem;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 6px;
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  font-family: ${props => props.theme.typography.bodyFont};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.accent};
  }
`;

const ControlCheckbox = styled.input`
  margin-right: 0.5rem;
`;

const ActionLog = styled.div`
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  padding: 1rem;
  margin-top: 2rem;
  max-height: 200px;
  overflow-y: auto;
`;

const ActionLogTitle = styled.h4`
  font-family: ${props => props.theme.typography.headingFont};
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
`;

const ActionLogEntry = styled.div`
  font-family: ${props => props.theme.typography.bodyFont};
  font-size: ${props => props.theme.typography.sizes.sm};
  color: ${props => props.theme.colors.text};
  opacity: 0.8;
  padding: 0.25rem 0;
  border-bottom: 1px solid ${props => props.theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const ClearLogButton = styled.button`
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.background};
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-family: ${props => props.theme.typography.bodyFont};
  font-size: ${props => props.theme.typography.sizes.sm};
  cursor: pointer;
  margin-top: 0.5rem;

  &:hover {
    opacity: 0.9;
  }
`;

interface ActionLogEntry {
  id: string;
  action: string;
  postId: string;
  timestamp: Date;
}

/**
 * Demo component for Instagram Feed
 */
export const InstagramFeedDemo: React.FC = () => {
  const [maxItems, setMaxItems] = useState(12);
  const [showRefreshButton, setShowRefreshButton] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [actionLog, setActionLog] = useState<ActionLogEntry[]>([]);

  const logAction = (action: string, postId: string) => {
    const newEntry: ActionLogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      action,
      postId,
      timestamp: new Date()
    };
    setActionLog(prev => [newEntry, ...prev.slice(0, 19)]); // Keep last 20 entries
  };

  const handleBuyNow = (instagramPostId: string, productId?: string) => {
    logAction('Buy Now clicked', instagramPostId);
    console.log('Buy Now clicked for Instagram post:', instagramPostId, 'Product:', productId);
  };

  const handleAddToWishlist = (instagramPostId: string, productId?: string) => {
    logAction('Added to Wishlist', instagramPostId);
    console.log('Add to Wishlist clicked for Instagram post:', instagramPostId, 'Product:', productId);
  };

  const handlePostClick = (post: InstagramPost) => {
    logAction('Post clicked', post.id);
    console.log('Post clicked:', post);
  };

  const clearActionLog = () => {
    setActionLog([]);
  };

  return (
    <DemoContainer>
      <DemoHeader>
        <DemoTitle>Instagram Feed Component</DemoTitle>
        <DemoDescription>
          A real-time Instagram feed component with shopping functionality, 
          smooth animations, and mobile-optimized layout. Features "Buy Now" 
          and "Add to Wishlist" buttons for seamless shopping integration.
        </DemoDescription>
      </DemoHeader>

      <ControlsSection>
        <ControlsTitle>Demo Controls</ControlsTitle>
        <ControlsGrid>
          <ControlGroup>
            <ControlLabel htmlFor="maxItems">Max Items</ControlLabel>
            <ControlInput
              id="maxItems"
              type="number"
              min="1"
              max="25"
              value={maxItems}
              onChange={(e) => setMaxItems(parseInt(e.target.value) || 12)}
            />
          </ControlGroup>

          <ControlGroup>
            <ControlLabel>
              <ControlCheckbox
                type="checkbox"
                checked={showRefreshButton}
                onChange={(e) => setShowRefreshButton(e.target.checked)}
              />
              Show Refresh Button
            </ControlLabel>
          </ControlGroup>

          <ControlGroup>
            <ControlLabel>
              <ControlCheckbox
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
              />
              Auto Refresh (15min)
            </ControlLabel>
          </ControlGroup>
        </ControlsGrid>
      </ControlsSection>

      <InstagramFeed
        maxItems={maxItems}
        showRefreshButton={showRefreshButton}
        autoRefresh={autoRefresh}
        onBuyNow={handleBuyNow}
        onAddToWishlist={handleAddToWishlist}
        onPostClick={handlePostClick}
      />

      <ActionLog>
        <ActionLogTitle>Action Log</ActionLogTitle>
        {actionLog.length === 0 ? (
          <ActionLogEntry>No actions yet. Try clicking on posts or buttons above.</ActionLogEntry>
        ) : (
          <>
            {actionLog.map((entry) => (
              <ActionLogEntry key={entry.id}>
                <strong>{entry.action}</strong> - Post ID: {entry.postId.substring(0, 20)}... 
                at {entry.timestamp.toLocaleTimeString()}
              </ActionLogEntry>
            ))}
            <ClearLogButton onClick={clearActionLog}>
              Clear Log
            </ClearLogButton>
          </>
        )}
      </ActionLog>
    </DemoContainer>
  );
};