import React from 'react';
import styled from 'styled-components';
import { media, container } from '../../utils/responsive';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  maxWidth?: 'mobile' | 'tablet' | 'desktop' | 'largeDesktop' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'responsive';
  center?: boolean;
  className?: string;
}

const Container = styled.div<{
  $maxWidth: string;
  $padding: string;
  $center: boolean;
}>`
  width: 100%;
  margin: ${({ $center }) => $center ? '0 auto' : '0'};
  
  ${({ $maxWidth }) => {
    switch ($maxWidth) {
      case 'mobile':
        return `max-width: ${container.mobile.maxWidth};`;
      case 'tablet':
        return `max-width: ${container.tablet.maxWidth};`;
      case 'desktop':
        return `max-width: ${container.desktop.maxWidth};`;
      case 'largeDesktop':
        return `max-width: ${container.largeDesktop.maxWidth};`;
      case 'full':
        return 'max-width: 100%;';
      default:
        return `
          max-width: 100%;
          ${media.up.tablet} {
            max-width: ${container.tablet.maxWidth};
          }
          ${media.up.desktop} {
            max-width: ${container.desktop.maxWidth};
          }
          ${media.up.largeDesktop} {
            max-width: ${container.largeDesktop.maxWidth};
          }
        `;
    }
  }}
  
  ${({ $padding }) => {
    switch ($padding) {
      case 'none':
        return 'padding: 0;';
      case 'sm':
        return `
          padding: 0.5rem;
          ${media.up.tablet} {
            padding: 0.75rem;
          }
          ${media.up.desktop} {
            padding: 1rem;
          }
        `;
      case 'md':
        return `
          padding: 1rem;
          ${media.up.tablet} {
            padding: 1.5rem;
          }
          ${media.up.desktop} {
            padding: 2rem;
          }
        `;
      case 'lg':
        return `
          padding: 1.5rem;
          ${media.up.tablet} {
            padding: 2rem;
          }
          ${media.up.desktop} {
            padding: 3rem;
          }
        `;
      case 'responsive':
      default:
        return `
          padding: ${container.mobile.padding};
          ${media.up.tablet} {
            padding: ${container.tablet.padding};
          }
          ${media.up.desktop} {
            padding: ${container.desktop.padding};
          }
          ${media.up.largeDesktop} {
            padding: ${container.largeDesktop.padding};
          }
        `;
    }
  }}
`;

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  maxWidth = 'largeDesktop',
  padding = 'responsive',
  center = true,
  className
}) => {
  return (
    <Container
      $maxWidth={maxWidth}
      $padding={padding}
      $center={center}
      className={className}
    >
      {children}
    </Container>
  );
};

export default ResponsiveContainer;