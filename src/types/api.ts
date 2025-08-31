import { Product, ProductSearchParams } from './product';
import { ChatMessage } from './user';

// Base API Response
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

// Paginated Response
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Product API Responses
export interface ProductsResponse extends PaginatedResponse<Product> {}

export interface ProductResponse extends ApiResponse<Product> {}

// Instagram API Types
export interface InstagramPost {
  id: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  thumbnail_url?: string;
  caption?: string;
  timestamp: string;
  permalink: string;
}

export interface InstagramFeedResponse extends ApiResponse<InstagramPost[]> {}

// Chat API Types
export interface ChatRequest {
  message: string;
  personality?: 'angel' | 'devil' | 'neutral';
  context?: string;
}

export interface ChatResponse extends ApiResponse<{
  message: string;
  personality: 'angel' | 'devil' | 'neutral';
  suggestions?: string[];
}> {}

// Subscription API Types
export interface SubscriptionRequest {
  email: string;
  preferences?: {
    newArrivals: boolean;
    priceDrops: boolean;
    newsletter: boolean;
  };
}

export interface SubscriptionResponse extends ApiResponse<{
  subscribed: boolean;
  preferences: any;
}> {}

// Search API Types
export interface SearchRequest extends ProductSearchParams {}

export interface SearchResponse extends PaginatedResponse<Product> {
  facets?: {
    categories: Array<{ name: string; count: number }>;
    priceRanges: Array<{ range: string; count: number }>;
    tags: Array<{ name: string; count: number }>;
  };
}

// Error Types
export interface ApiError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

// Request Configuration
export interface ApiRequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  timeout?: number;
  retries?: number;
}