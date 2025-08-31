import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  getThemeHistory, 
  getThemePreferences, 
  getMostUsedTheme,
  isThemeFavorite,
  toggleFavoriteTheme 
} from '../utils/themeStorage';
import { themeOptions } from '../themes';
import { ThemeType } from '../types';

const AnalyticsContainer = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: 12px;
  padding: 1rem;
  max-width: 300px;
  box-shadow: 0 8px 32px var(--color-primary)25;
  backdrop-filter: blur(20px);
  z-index: 999;
  font-size: 0.875rem;
  transition: var(--transition-theme);
`;

const AnalyticsHeader = styled.h3`
  margin: 0 0 1rem 0;
  font-size: 1rem;
  color: var(--color-text);
  text-align: center;
`;

const StatItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  background: var(--color-background);
  border-radius: 6px;
  border: 1px solid var(--color-border);
`;

const StatLabel = styled.span`
  color: var(--color-text);
  opacity: 0.8;
`;

const StatValue = styled.span`
  color: var(--color-accent);
  font-weight: 600;
`;

const ThemeUsageBar = styled.div<{ percentage: number; color: string }>`
  width: 100%;
  height: 4px;
  background: var(--color-border);
  border-radius: 2px;
  margin-top: 0.25rem;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    width: ${({ percentage }) => percentage}%;
    height: 100%;
    background: ${({ color }) => color};
    transition: width 0.5s ease-out;
  }
`;

const FavoriteButton = styled.button<{ isFavorite: boolean }>`
  background: ${({ isFavorite }) => isFavorite ? 'var(--color-accent)' : 'transparent'};
  color: ${({ isFavorite }) => isFavorite ? 'var(--color-background)' : 'var(--color-accent)'};
  border: 1px solid var(--color-accent);
  border-radius: 4px;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  cursor: pointer;
  transition: var(--transition-hover);

  &:hover {
    background: var(--color-accent);
    color: var(--color-background);
  }
`;

const ToggleButton = styled.button`
  position: absolute;
  top: -10px;
  right: -10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-background);
  border: none;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: bold;
  transition: var(--transition-hover);

  &:hover {
    transform: scale(1.1);
  }
`;

interface ThemeAnalyticsProps {
  className?: string;
}

export const ThemeAnalytics: React.FC<ThemeAnalyticsProps> = ({ className }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalSwitches: 0,
    mostUsed: 'cosmic-matte-black' as ThemeType,
    usageStats: {} as Record<ThemeType, number>,
    sessionTime: 0
  });

  useEffect(() => {
    const updateAnalytics = () => {
      const history = getThemeHistory();
      const preferences = getThemePreferences();
      const mostUsed = getMostUsedTheme();
      
      // Calculate session time (time since page load)
      const sessionStart = performance.timeOrigin;
      const sessionTime = Math.floor((Date.now() - sessionStart) / 1000);
      
      setAnalytics({
        totalSwitches: history.length,
        mostUsed,
        usageStats: preferences.usageCount,
        sessionTime
      });
    };

    updateAnalytics();
    
    // Update analytics every 10 seconds
    const interval = setInterval(updateAnalytics, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const handleFavoriteToggle = (theme: ThemeType) => {
    toggleFavoriteTheme(theme);
    // Force re-render by updating a state
    setAnalytics(prev => ({ ...prev }));
  };

  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  const getTotalUsage = () => {
    return Object.values(analytics.usageStats).reduce((sum, count) => sum + count, 0);
  };

  const getUsagePercentage = (count: number) => {
    const total = getTotalUsage();
    return total > 0 ? (count / total) * 100 : 0;
  };

  if (!isVisible) {
    return (
      <ToggleButton
        onClick={() => setIsVisible(true)}
        title="Show Theme Analytics"
        style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 999 }}
      >
        📊
      </ToggleButton>
    );
  }

  return (
    <AnalyticsContainer className={className}>
      <ToggleButton
        onClick={() => setIsVisible(false)}
        title="Hide Analytics"
      >
        ×
      </ToggleButton>
      
      <AnalyticsHeader>Theme Analytics</AnalyticsHeader>
      
      <StatItem>
        <StatLabel>Session Time:</StatLabel>
        <StatValue>{formatTime(analytics.sessionTime)}</StatValue>
      </StatItem>
      
      <StatItem>
        <StatLabel>Total Switches:</StatLabel>
        <StatValue>{analytics.totalSwitches}</StatValue>
      </StatItem>
      
      <StatItem>
        <StatLabel>Most Used:</StatLabel>
        <StatValue>
          {themeOptions.find(t => t.id === analytics.mostUsed)?.name || 'None'}
        </StatValue>
      </StatItem>
      
      <div style={{ marginTop: '1rem' }}>
        <StatLabel style={{ display: 'block', marginBottom: '0.5rem' }}>
          Theme Usage:
        </StatLabel>
        
        {themeOptions.map(theme => {
          const count = analytics.usageStats[theme.id as ThemeType] || 0;
          const percentage = getUsagePercentage(count);
          
          return (
            <div key={theme.id} style={{ marginBottom: '0.75rem' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '0.25rem'
              }}>
                <span style={{ fontSize: '0.75rem' }}>{theme.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-accent)' }}>
                    {count}
                  </span>
                  <FavoriteButton
                    isFavorite={isThemeFavorite(theme.id as ThemeType)}
                    onClick={() => handleFavoriteToggle(theme.id as ThemeType)}
                    title={`${isThemeFavorite(theme.id as ThemeType) ? 'Remove from' : 'Add to'} favorites`}
                  >
                    ★
                  </FavoriteButton>
                </div>
              </div>
              <ThemeUsageBar 
                percentage={percentage} 
                color={theme.colors.accent}
              />
            </div>
          );
        })}
      </div>
    </AnalyticsContainer>
  );
};