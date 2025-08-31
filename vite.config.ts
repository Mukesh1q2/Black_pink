import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Path resolution
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@store': resolve(__dirname, 'src/store'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@types': resolve(__dirname, 'src/types'),
      '@styles': resolve(__dirname, 'src/styles'),
      '@themes': resolve(__dirname, 'src/themes'),
    },
  },

  // Development server configuration
  server: {
    port: 5173,
    host: true,
    open: true,
  },

  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true,
    
    // Code splitting configuration
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'react-vendor': ['react', 'react-dom'],
          'animation-vendor': ['framer-motion'],
          'styling-vendor': ['styled-components'],
          'state-vendor': ['@reduxjs/toolkit', 'react-redux'],
          
          // Feature chunks
          'instagram': ['./src/services/instagram.ts', './src/components/InstagramFeed'],
          'chat': ['./src/components/features/ChatbotAvatar.tsx', './src/services/chatService.ts'],
          'theme': ['./src/themes', './src/components/ThemeSwitcher.tsx'],
        },
      },
    },
    
    // Asset optimization
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    
    // Bundle size warnings
    chunkSizeWarningLimit: 1000,
  },

  // CSS configuration
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/styles/variables.scss";`,
      },
    },
  },

  // Environment variables
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },

  // Optimization
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'styled-components',
      'framer-motion',
      '@reduxjs/toolkit',
      'react-redux',
    ],
  },

  // Preview configuration (for production preview)
  preview: {
    port: 4173,
    host: true,
  },

  // Test configuration
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    css: true,
  },
});