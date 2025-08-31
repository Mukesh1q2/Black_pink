import React from 'react';
import styled from 'styled-components';
import { media, grid, spacing } from '../../utils/responsive';

interface ResponsiveGridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
    largeDesktop?: number;
  };
  gap?: 'sm' | 'md' | 'lg' | 'responsive';
  minItemWidth?: string;
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyItems?: 'start' | 'center' | 'end' | 'stretch';
  className?: string;
}

const GridContainer = styled.div<{
  $columns: ResponsiveGridProps['columns'];
  $gap: string;
  $minItemWidth?: string;
  $alignItems: string;
  $justifyItems: string;
}>`
  display: grid;
  align-items: ${({ $alignItems }) => $alignItems};
  justify-items: ${({ $justifyItems }) => $justifyItems};
  
  ${({ $columns, $minItemWidth, $gap }) => {
    if ($minItemWidth) {
      return `
        grid-template-columns: repeat(auto-fit, minmax(${$minItemWidth}, 1fr));
        gap: ${$gap};
      `;
    }
    
    const mobileColumns = $columns?.mobile || grid.mobile.columns;
    const tabletColumns = $columns?.tablet || grid.tablet.columns;
    const desktopColumns = $columns?.desktop || grid.desktop.columns;
    const largeDesktopColumns = $columns?.largeDesktop || grid.largeDesktop.columns;
    
    return `
      grid-template-columns: repeat(${mobileColumns}, 1fr);
      gap: ${$gap};
      
      ${media.up.tablet} {
        grid-template-columns: repeat(${tabletColumns}, 1fr);
      }
      
      ${media.up.desktop} {
        grid-template-columns: repeat(${desktopColumns}, 1fr);
      }
      
      ${media.up.largeDesktop} {
        grid-template-columns: repeat(${largeDesktopColumns}, 1fr);
      }
    `;
  }}
`;

const getGapValue = (gap: ResponsiveGridProps['gap']): string => {
  switch (gap) {
    case 'sm':
      return `
        ${spacing.mobile.sm};
        ${media.up.tablet} {
          gap: ${spacing.tablet.sm};
        }
        ${media.up.desktop} {
          gap: ${spacing.desktop.sm};
        }
      `;
    case 'md':
      return `
        ${spacing.mobile.md};
        ${media.up.tablet} {
          gap: ${spacing.tablet.md};
        }
        ${media.up.desktop} {
          gap: ${spacing.desktop.md};
        }
      `;
    case 'lg':
      return `
        ${spacing.mobile.lg};
        ${media.up.tablet} {
          gap: ${spacing.tablet.lg};
        }
        ${media.up.desktop} {
          gap: ${spacing.desktop.lg};
        }
      `;
    case 'responsive':
    default:
      return `
        ${grid.mobile.gap};
        ${media.up.tablet} {
          gap: ${grid.tablet.gap};
        }
        ${media.up.desktop} {
          gap: ${grid.desktop.gap};
        }
        ${media.up.largeDesktop} {
          gap: ${grid.largeDesktop.gap};
        }
      `;
  }
};

export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  columns,
  gap = 'responsive',
  minItemWidth,
  alignItems = 'stretch',
  justifyItems = 'stretch',
  className
}) => {
  const gapValue = getGapValue(gap);
  
  return (
    <GridContainer
      $columns={columns}
      $gap={gapValue}
      $minItemWidth={minItemWidth}
      $alignItems={alignItems}
      $justifyItems={justifyItems}
      className={className}
    >
      {children}
    </GridContainer>
  );
};

export default ResponsiveGrid;