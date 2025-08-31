import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../../types/product';
import { useChat } from '../../../store';
import { focusManagement } from '../../../utils/accessibility';

// Cosmic glow animation
const cosmicGlow = keyframes`
  0% {
    box-shadow: 0 0 20px rgba(255, 105, 180, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(255, 105, 180, 0.6), 0 0 60px rgba(255, 105, 180, 0.3);
  }
  100% {
    box-shadow: 0 0 20px rgba(255, 105, 180, 0.3);
  }
`;

const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(45, 27, 46, 0.9) 100%);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const TryOnContainer = styled(motion.div)`
  background: ${props => props.theme.colors.background};
  border-radius: 20px;
  max-width: 95vw;
  max-height: 95vh;
  overflow: hidden;
  position: relative;
  animation: ${cosmicGlow} 3s infinite;
  border: 2px solid ${props => props.theme.colors.accent};
  
  @media (min-width: 768px) {
    max-width: 1200px;
    max-height: 800px;
  }
`;

const Header = styled.div`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.accent} 100%);
  color: ${props => props.theme.colors.text};
  padding: 20px;
  text-align: center;
  position: relative;
`;

const Title = styled.h2`
  font-family: ${props => props.theme.typography.headingFont};
  font-size: 28px;
  margin: 0 0 10px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  font-size: 16px;
  margin: 0;
  opacity: 0.9;
  font-style: italic;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(1.1);
  }
`;

const ContentArea = styled.div`
  display: flex;
  height: calc(100% - 120px);
  min-height: 500px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
  }
`;

const CameraSection = styled.div`
  flex: 2;
  background: #000;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

const VideoElement = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
`;

const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const ControlsSection = styled.div`
  flex: 1;
  padding: 20px;
  background: ${props => props.theme.colors.background};
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 300px;
`;

const ProductInfo = styled.div`
  text-align: center;
  padding: 15px;
  background: rgba(255, 105, 180, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(255, 105, 180, 0.3);
`;

const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 10px;
`;

const ProductName = styled.h3`
  font-size: 16px;
  margin: 0 0 5px 0;
  color: ${props => props.theme.colors.text};
`;

const ProductPrice = styled.p`
  font-size: 18px;
  font-weight: bold;
  margin: 0;
  color: ${props => props.theme.colors.accent};
`;

const ActionButton = styled(motion.button)<{ variant?: 'primary' | 'secondary' }>`
  padding: 15px 20px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.variant === 'primary' ? `
    background: linear-gradient(135deg, ${props.theme.colors.accent} 0%, #ff1493 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(255, 105, 180, 0.4);
    }
  ` : `
    background: transparent;
    color: ${props.theme.colors.text};
    border: 2px solid ${props.theme.colors.accent};
    
    &:hover {
      background: ${props.theme.colors.accent};
      color: white;
    }
  `}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StatusMessage = styled.div<{ type: 'info' | 'success' | 'error' }>`
  padding: 10px 15px;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;
  
  ${props => {
    switch (props.type) {
      case 'success':
        return `
          background: rgba(40, 167, 69, 0.2);
          color: #28a745;
          border: 1px solid rgba(40, 167, 69, 0.3);
        `;
      case 'error':
        return `
          background: rgba(220, 53, 69, 0.2);
          color: #dc3545;
          border: 1px solid rgba(220, 53, 69, 0.3);
        `;
      default:
        return `
          background: rgba(255, 105, 180, 0.2);
          color: ${props.theme.colors.accent};
          border: 1px solid rgba(255, 105, 180, 0.3);
        `;
    }
  }}
`;

const NyraQuote = styled.div`
  background: linear-gradient(135deg, rgba(255, 105, 180, 0.1) 0%, rgba(45, 27, 46, 0.1) 100%);
  padding: 15px;
  border-radius: 10px;
  border-left: 4px solid ${props => props.theme.colors.accent};
  font-style: italic;
  color: ${props => props.theme.colors.text};
  position: relative;
  
  &::before {
    content: '"';
    font-size: 40px;
    color: ${props => props.theme.colors.accent};
    position: absolute;
    top: -5px;
    left: 10px;
  }
`;

interface TryOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

const TryOnModal: React.FC<TryOnModalProps> = ({ isOpen, onClose, product }) => {
  const [cameraActive, setCameraActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<{ type: 'info' | 'success' | 'error'; message: string } | null>(null);
  const [tryOnResult, setTryOnResult] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  const { personality } = useChat();

  // Focus management
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const cleanup = focusManagement.trapFocus(modalRef.current);
      return cleanup;
    }
  }, [isOpen]);

  // Initialize camera
  const startCamera = async () => {
    try {
      setStatus({ type: 'info', message: 'Accessing camera...' });
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraActive(true);
        setStatus({ type: 'success', message: 'Camera ready! Strike a pose!' });
      }
    } catch (error) {
      console.error('Camera access error:', error);
      setStatus({ 
        type: 'error', 
        message: 'Camera access denied. Please allow camera permissions and try again.' 
      });
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  // Simulate AI processing (replace with actual Nano Banana integration)
  const processVirtualTryOn = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setIsProcessing(true);
    setStatus({ type: 'info', message: 'Nyra is working her magic... ✨' });
    
    try {
      // Capture current frame
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        
        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // In a real implementation, this would be where Nano Banana processes the image
        // For now, we'll simulate the result
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setTryOnResult(imageData);
        
        setStatus({ 
          type: 'success', 
          message: `${personality === 'angel' ? 'Heavenly' : personality === 'devil' ? 'Wickedly perfect' : 'Absolutely stunning'}! How do you feel?` 
        });
      }
    } catch (error) {
      console.error('Processing error:', error);
      setStatus({ type: 'error', message: 'Something went wrong. Let\'s try again!' });
    } finally {
      setIsProcessing(false);
    }
  };

  // Save/Share functionality
  const saveResult = () => {
    if (tryOnResult) {
      const link = document.createElement('a');
      link.download = `nyra-tryon-${product.title.replace(/\s+/g, '-').toLowerCase()}.jpg`;
      link.href = tryOnResult;
      link.click();
      
      setStatus({ type: 'success', message: 'Look saved! Share your cosmic style! 📸' });
    }
  };

  // Cleanup on close
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Nyra's personality-based quotes
  const getNyraQuote = () => {
    const quotes = {
      angel: "Ready to see if you're absolutely divine in this piece? Let's make you shine! ✨",
      devil: "Time to see if you're wickedly irresistible in this fit. I dare you to try it on! 😈",
      neutral: "Ready to see how this piece transforms your style? Let's discover your perfect look!"
    };
    return quotes[personality] || quotes.neutral;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <ModalOverlay
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <TryOnContainer
          ref={modalRef}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <Header>
            <Title>Try On With Nyra</Title>
            <Subtitle>Your Cosmic Virtual Changing Room</Subtitle>
            <CloseButton onClick={onClose} aria-label="Close try-on modal">
              ×
            </CloseButton>
          </Header>

          <ContentArea>
            <CameraSection>
              {cameraActive ? (
                <>
                  <VideoElement
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                  />
                  <Canvas ref={canvasRef} />
                  {tryOnResult && (
                    <motion.img
                      src={tryOnResult}
                      alt="Virtual try-on result"
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '10px'
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center', color: 'white' }}>
                  <h3>Welcome to Your Cosmic Closet</h3>
                  <p>Click "Start Camera" to begin your virtual try-on experience</p>
                </div>
              )}
            </CameraSection>

            <ControlsSection>
              <ProductInfo>
                <ProductImage 
                  src={product.images[0]?.url || '/placeholder-product.jpg'} 
                  alt={product.title}
                />
                <ProductName>{product.title}</ProductName>
                <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
              </ProductInfo>

              <NyraQuote>
                {getNyraQuote()}
              </NyraQuote>

              {status && (
                <StatusMessage type={status.type}>
                  {status.message}
                </StatusMessage>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {!cameraActive ? (
                  <ActionButton
                    variant="primary"
                    onClick={startCamera}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start Camera
                  </ActionButton>
                ) : (
                  <>
                    <ActionButton
                      variant="primary"
                      onClick={processVirtualTryOn}
                      disabled={isProcessing}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isProcessing ? 'Processing Magic...' : 'Try It On!'}
                    </ActionButton>
                    
                    {tryOnResult && (
                      <>
                        <ActionButton
                          variant="secondary"
                          onClick={saveResult}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Save Look 📸
                        </ActionButton>
                        
                        <ActionButton
                          variant="primary"
                          onClick={() => {
                            onClose();
                            // Navigate to checkout with this product
                            window.location.href = `/checkout?product=${product.id}`;
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Love It! Checkout 💖
                        </ActionButton>
                      </>
                    )}
                    
                    <ActionButton
                      variant="secondary"
                      onClick={stopCamera}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Stop Camera
                    </ActionButton>
                  </>
                )}
              </div>
            </ControlsSection>
          </ContentArea>
        </TryOnContainer>
      </ModalOverlay>
    </AnimatePresence>
  );
};

export default TryOnModal;