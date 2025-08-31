import React, { useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { selectModals } from '../../store/selectors';
import { focusManagement, liveAnnouncer } from '../../utils/accessibility';

// Modal content interfaces
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ProductDetailsModalProps extends ModalProps {
  productId: string;
}

// Styled components
const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  backdrop-filter: blur(4px);
`;

const ModalContainer = styled(motion.div)`
  background: ${props => props.theme.colors.background};
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  max-width: 90vw;
  max-height: 90vh;
  overflow: auto;
  position: relative;
  border: 1px solid ${props => props.theme.colors.border};
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: ${props => props.theme.colors.text};
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s ease;
  z-index: 1;

  &:hover {
    background-color: ${props => props.theme.colors.hover};
  }

  &:focus {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }
`;

const ModalContent = styled.div`
  padding: 24px;
  min-height: 200px;
`;

// Placeholder modal components (these would be replaced with actual implementations)
const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ productId, onClose }) => (
  <ModalContent>
    <h2>Product Details</h2>
    <p>Product ID: {productId}</p>
    <p>This is a placeholder for the product details modal.</p>
    <button onClick={onClose}>Close</button>
  </ModalContent>
);

const SubscriptionModal: React.FC<ModalProps> = ({ onClose }) => (
  <ModalContent>
    <h2>Newsletter Subscription</h2>
    <p>Subscribe to our newsletter for the latest updates!</p>
    <form onSubmit={(e) => { e.preventDefault(); onClose(); }}>
      <input 
        type="email" 
        placeholder="Enter your email" 
        style={{ 
          width: '100%', 
          padding: '8px', 
          marginBottom: '16px',
          border: '1px solid #ccc',
          borderRadius: '4px'
        }} 
      />
      <button type="submit">Subscribe</button>
      <button type="button" onClick={onClose} style={{ marginLeft: '8px' }}>Cancel</button>
    </form>
  </ModalContent>
);

const CartModal: React.FC<ModalProps> = ({ onClose }) => (
  <ModalContent>
    <h2>Shopping Cart</h2>
    <p>Your cart is empty.</p>
    <button onClick={onClose}>Continue Shopping</button>
  </ModalContent>
);

// Main ModalSystem component
const ModalSystem: React.FC = () => {
  const modals = useAppSelector(selectModals);
  const dispatch = useAppDispatch();
  const modalRef = React.useRef<HTMLDivElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  // Close modal function
  const closeModal = useCallback(() => {
    // This would dispatch an action to close the modal
    // For now, we'll just log it since we don't have the action
    console.log('Closing modal');
    liveAnnouncer.announce('Modal closed');
  }, []);

  // Handle focus management when modal opens/closes
  useEffect(() => {
    const hasOpenModal = modals && Object.values(modals).some(Boolean);
    
    if (hasOpenModal) {
      // Save current focus
      previousFocusRef.current = document.activeElement as HTMLElement;
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Set up focus trap
      if (modalRef.current) {
        const cleanup = focusManagement.trapFocus(modalRef.current);
        liveAnnouncer.announce('Modal opened');
        
        return () => {
          cleanup();
          document.body.style.overflow = 'unset';
          
          // Restore previous focus
          if (previousFocusRef.current && previousFocusRef.current.focus) {
            previousFocusRef.current.focus();
          }
        };
      }
    } else {
      // Clean up when no modals are open
      document.body.style.overflow = 'unset';
    }
  }, [modals]);

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && modals && Object.values(modals).some(Boolean)) {
        event.preventDefault();
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [modals, closeModal]);

  // Render the appropriate modal content
  const renderModalContent = () => {
    if (!modals) return null;

    if (modals.productDetails) {
      return (
        <ProductDetailsModal 
          productId={modals.productDetails} 
          isOpen={true}
          onClose={closeModal}
        />
      );
    }
    
    if (modals.subscription) {
      return (
        <SubscriptionModal 
          isOpen={true}
          onClose={closeModal}
        />
      );
    }
    
    if (modals.cart) {
      return (
        <CartModal 
          isOpen={true}
          onClose={closeModal}
        />
      );
    }
    
    return null;
  };

  const hasOpenModal = modals && Object.values(modals).some(Boolean);

  return (
    <AnimatePresence>
      {hasOpenModal && (
        <ModalOverlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            // Close modal when clicking overlay (but not the modal content)
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          data-testid="modal-overlay"
        >
          <ModalContainer
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            data-testid="modal-container"
          >
            <CloseButton
              onClick={closeModal}
              aria-label="Close modal"
              data-testid="modal-close-button"
            >
              ×
            </CloseButton>
            {renderModalContent()}
          </ModalContainer>
        </ModalOverlay>
      )}
    </AnimatePresence>
  );
};

export default ModalSystem;