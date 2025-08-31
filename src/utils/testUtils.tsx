import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from 'styled-components';
import themeReducer from '../store/slices/themeSlice';
import cartReducer from '../store/slices/cartSlice';
import userReducer from '../store/slices/userSlice';
import chatReducer from '../store/slices/chatSlice';
import uiReducer from '../store/slices/uiSlice';
import { themes } from '../themes';

// Create a test store
const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: {
      theme: themeReducer,
      cart: cartReducer,
      user: userReducer,
      chat: chatReducer,
      ui: uiReducer,
    },
    preloadedState,
  });
};

interface AllTheProvidersProps {
  children: React.ReactNode;
  initialState?: any;
}

const AllTheProviders: React.FC<AllTheProvidersProps> = ({ 
  children, 
  initialState = {} 
}) => {
  const store = createTestStore(initialState);
  const currentTheme = themes['cosmic-matte-black'];

  return (
    <Provider store={store}>
      <ThemeProvider theme={currentTheme}>
        {children}
      </ThemeProvider>
    </Provider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'> & { initialState?: any }
) => {
  const { initialState, ...renderOptions } = options || {};
  
  return render(ui, {
    wrapper: (props) => <AllTheProviders {...props} initialState={initialState} />,
    ...renderOptions,
  });
};

// Mock product data for tests
export const mockProduct = {
  id: '1',
  title: 'Vintage Leather Jacket',
  description: 'A beautiful vintage leather jacket in excellent condition',
  price: 89.99,
  images: [
    {
      url: '/images/jacket1.jpg',
      altText: 'Vintage leather jacket front view',
      isPrimary: true,
      cloudinaryId: 'jacket1',
    },
  ],
  category: 'outerwear' as const,
  tags: ['vintage', 'leather', 'jacket'],
  availability: 'available' as const,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

export const mockProducts = [
  mockProduct,
  {
    ...mockProduct,
    id: '2',
    title: 'Silk Scarf',
    price: 25.99,
    category: 'accessories' as const,
    tags: ['silk', 'scarf', 'accessories'],
  },
  {
    ...mockProduct,
    id: '3',
    title: 'Vintage Dress',
    price: 65.00,
    category: 'dresses' as const,
    tags: ['vintage', 'dress', 'formal'],
  },
];

// Mock chat message
export const mockChatMessage = {
  id: '1',
  content: 'Hello! How can I help you today?',
  sender: 'bot' as const,
  timestamp: new Date(),
  personality: 'neutral' as const,
};

// Mock theme
export const mockTheme = {
  id: 'test-theme',
  name: 'Test Theme',
  colors: {
    primary: '#000000',
    secondary: '#ffffff',
    background: '#f5f5f5',
    text: '#333333',
    accent: '#ff69b4',
  },
  typography: {
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
  },
  animations: {
    duration: 300,
    easing: 'ease-out',
  },
};

// Re-export everything from React Testing Library
export * from '@testing-library/react';

// Override render method
export { customRender as render };