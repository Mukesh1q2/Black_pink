import React, { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector, useNotifications } from '../../store';
import { selectNotifications } from '../../store/selectors';

const slideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const NotificationContainer = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
  
  @media (max-width: 768px) {
    top: 10px;
    right: 10px;
    left: 10px;
    max-width: none;
  }
`;

const NotificationItem = styled(motion.div)<{ type: 'success' | 'error' | 'warning' | 'info' }>`
  padding: 16px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  animation: ${slideIn} 0.3s ease-out;
  
  background: ${props => {
    switch (props.type) {
      case 'success': return '#d4edda';
      case 'error': return '#f8d7da';
      case 'warning': return '#fff3cd';
      case 'info': return '#d1ecf1';
      default: return '#f8f9fa';
    }
  }};
  
  color: ${props => {
    switch (props.type) {
      case 'success': return '#155724';
      case 'error': return '#721c24';
      case 'warning': return '#856404';
      case 'info': return '#0c5460';
      default: return '#212529';
    }
  }};
  
  border-left: 4px solid ${props => {
    switch (props.type) {
      case 'success': return '#28a745';
      case 'error': return '#dc3545';
      case 'warning': return '#ffc107';
      case 'info': return '#17a2b8';
      default: return '#6c757d';
    }
  }};
`;

const NotificationMessage = styled.span`
  flex: 1;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.4;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 0;
  margin-left: 12px;
  opacity: 0.7;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 1;
  }
  
  &:focus {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`;

const NotificationIcon = styled.span<{ type: 'success' | 'error' | 'warning' | 'info' }>`
  margin-right: 12px;
  font-size: 16px;
  
  &::before {
    content: ${props => {
      switch (props.type) {
        case 'success': return '"✓"';
        case 'error': return '"✕"';
        case 'warning': return '"⚠"';
        case 'info': return '"ℹ"';
        default: return '"•"';
      }
    }};
  }
`;

const NotificationSystem: React.FC = () => {
  const notifications = useAppSelector(selectNotifications);
  const { hideNotification } = useNotifications();

  // Auto-dismiss notifications after their duration
  useEffect(() => {
    notifications.forEach(notification => {
      if (notification.duration && notification.duration > 0) {
        const timer = setTimeout(() => {
          hideNotification(notification.id);
        }, notification.duration);

        return () => clearTimeout(timer);
      }
    });
  }, [notifications, hideNotification]);

  return (
    <NotificationContainer role="region" aria-label="Notifications">
      <AnimatePresence>
        {notifications.map(notification => (
          <NotificationItem
            key={notification.id}
            type={notification.type}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
            role="alert"
            aria-live="polite"
            data-testid="notification"
          >
            <NotificationIcon type={notification.type} />
            <NotificationMessage>
              {notification.message}
            </NotificationMessage>
            <CloseButton
              onClick={() => hideNotification(notification.id)}
              aria-label="Close notification"
              data-testid="close-notification"
            >
              ×
            </CloseButton>
          </NotificationItem>
        ))}
      </AnimatePresence>
    </NotificationContainer>
  );
};

export default NotificationSystem;