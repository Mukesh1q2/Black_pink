import React from 'react';
import { Navigation } from './Navigation';
import { NavigationItem } from '../../types/components';

// Default navigation items for the thrift store
const navigationItems: NavigationItem[] = [
  { label: 'Home', path: '#home' },
  { label: 'Featured', path: '#featured' },
  { label: 'About', path: '#about' },
  { label: 'Instagram', path: '#instagram' },
  { label: 'Contact', path: '#contact' },
];

interface HeaderProps {
  currentPath?: string;
  onItemClick?: (path: string) => void;
}

/**
 * Header component that wraps the Navigation component
 * with default navigation items for the thrift store
 */
export const Header: React.FC<HeaderProps> = ({
  currentPath = '#home',
  onItemClick
}) => {
  return (
    <Navigation
      items={navigationItems}
      currentPath={currentPath}
      onItemClick={onItemClick}
    />
  );
};

export default Header;