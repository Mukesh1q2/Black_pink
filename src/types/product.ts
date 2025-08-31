export interface ProductImage {
  url: string;
  altText: string;
  isPrimary: boolean;
  cloudinaryId: string;
}

export type ProductCategory = 
  | 'clothing'
  | 'accessories'
  | 'shoes'
  | 'bags'
  | 'jewelry'
  | 'home-decor';

export type ProductAvailability = 'available' | 'sold' | 'reserved';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: ProductImage[];
  category: ProductCategory;
  tags: string[];
  instagramPostId?: string;
  availability: ProductAvailability;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFilters {
  category?: ProductCategory;
  priceRange?: {
    min: number;
    max: number;
  };
  tags?: string[];
  availability?: ProductAvailability;
}

export interface ProductSearchParams {
  query?: string;
  filters?: ProductFilters;
  sortBy?: 'price' | 'date' | 'popularity';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}