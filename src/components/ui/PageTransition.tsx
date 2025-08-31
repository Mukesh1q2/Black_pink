import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';

interface PageTransitionProps {
  children: React.ReactNode;
  pageKey: string;
  variant?: 'fade' | 'slide' | 'scale' | 'curtain';
  duration?: number;
  className?: string;
}

const TransitionContainer = styled(motion.div)`
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
`;

const CurtainOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--color-accent);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-background);
  font-family: var(--font-heading);
  font-size: var(--size-2xl, 2.25rem);
  font-weight: var(--weight-bold, 700);
`;

// Animation variants
const pageVariants = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },
  slide: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 }
  },
  scale: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.1 }
  },
  curtain: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  }
};

const curtainVariants = {
  initial: { scaleY: 0 },
  animate: { scaleY: 1 },
  exit: { scaleY: 0 }
};

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  pageKey,
  variant = 'fade',
  duration = 0.4,
  className
}) => {
  const transition = {
    duration,
    ease: [0.4, 0, 0.2, 1] // Custom cubic-bezier for smooth transitions
  };

  if (variant === 'curtain') {
    return (
      <AnimatePresence mode="wait">
        <TransitionContainer
          key={pageKey}
          variants={pageVariants.curtain}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={transition}
          className={className}
        >
          {children}
          <AnimatePresence>
            <CurtainOverlay
              variants={curtainVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: duration * 0.6, ease: "easeInOut" }}
              style={{ originY: 0 }}
            >
              Loading...
            </CurtainOverlay>
          </AnimatePresence>
        </TransitionContainer>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <TransitionContainer
        key={pageKey}
        variants={pageVariants[variant]}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={transition}
        className={className}
      >
        {children}
      </TransitionContainer>
    </AnimatePresence>
  );
};

export default PageTransition;