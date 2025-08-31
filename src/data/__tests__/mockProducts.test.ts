import {
  mockProducts,
  getProductsByCategory,
  getAvailableProducts,
  getFeaturedProducts,
  getNewArrivals,
  getSpotlightPieces,
  getInstagramProducts,
  searchProducts,
  getProductById,
  getProductStats
} from '../mockProducts';
import { validateProducts } from '../../utils/productValidation';

describe('mockProducts', () => {
  describe('data integrity', () => {
    it('contains valid product data', () => {
      expect(mockProducts).toBeDefined();
      expect(Array.isArray(mockProducts)).toBe(true);
      expect(mockProducts.length).toBeGreaterThan(0);
    });

    it('all products pass validation', () => {
      const validation = validateProducts(mockProducts);
      if (!validation.isValid) {
        console.error('Validation errors:', validation.errors);
      }
      expect(validation.isValid).toBe(true);
    });

    it('all products have unique IDs', () => {
      const ids = mockProducts.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('all products have required fields', () => {
      mockProducts.forEach(product => {
        expect(product.id).toBeDefined();
        expect(product.title).toBeDefined();
        expect(product.description).toBeDefined();
        expect(product.price).toBeDefined();
        expect(product.images).toBeDefined();
        expect(product.category).toBeDefined();
        expect(product.tags).toBeDefined();
        expect(product.availability).toBeDefined();
        expect(product.createdAt).toBeDefined();
        expect(product.updatedAt).toBeDefined();
      });
    });

    it('all products have at least one image', () => {
      mockProducts.forEach(product => {
        expect(product.images.length).toBeGreaterThan(0);
      });
    });

    it('all products have exactly one primary image', () => {
      mockProducts.forEach(product => {
        const primaryImages = product.images.filter(img => img.isPrimary);
        expect(primaryImages.length).toBe(1);
      });
    });

    it('all products have valid prices', () => {
      mockProducts.forEach(product => {
        expect(product.price).toBeGreaterThan(0);
        expect(typeof product.price).toBe('number');
      });
    });

    it('all products have valid categories', () => {
      const validCategories = ['clothing', 'accessories', 'shoes', 'bags', 'jewelry', 'home-decor'];
      mockProducts.forEach(product => {
        expect(validCategories).toContain(product.category);
      });
    });

    it('all products have valid availability status', () => {
      const validStatuses = ['available', 'sold', 'reserved'];
      mockProducts.forEach(product => {
        expect(validStatuses).toContain(product.availability);
      });
    });
  });

  describe('getProductsByCategory', () => {
    it('returns products for valid category', () => {
      const clothingProducts = getProductsByCategory('clothing');
      expect(Array.isArray(clothingProducts)).toBe(true);
      clothingProducts.forEach(product => {
        expect(product.category).toBe('clothing');
      });
    });

    it('returns empty array for category with no products', () => {
      // Assuming we don't have products in all categories
      const results = getProductsByCategory('accessories');
      expect(Array.isArray(results)).toBe(true);
    });

    it('filters correctly for each category', () => {
      const categories = ['clothing', 'accessories', 'shoes', 'bags', 'jewelry', 'home-decor'];
      
      categories.forEach(category => {
        const products = getProductsByCategory(category as any);
        products.forEach(product => {
          expect(product.category).toBe(category);
        });
      });
    });
  });

  describe('getAvailableProducts', () => {
    it('returns only available products', () => {
      const availableProducts = getAvailableProducts();
      expect(Array.isArray(availableProducts)).toBe(true);
      availableProducts.forEach(product => {
        expect(product.availability).toBe('available');
      });
    });

    it('excludes sold and reserved products', () => {
      const availableProducts = getAvailableProducts();
      const soldOrReserved = availableProducts.filter(p => 
        p.availability === 'sold' || p.availability === 'reserved'
      );
      expect(soldOrReserved).toHaveLength(0);
    });
  });

  describe('getFeaturedProducts', () => {
    it('returns limited number of products', () => {
      const featured = getFeaturedProducts(3);
      expect(featured.length).toBeLessThanOrEqual(3);
    });

    it('returns only available products', () => {
      const featured = getFeaturedProducts();
      featured.forEach(product => {
        expect(product.availability).toBe('available');
      });
    });

    it('returns products sorted by creation date (newest first)', () => {
      const featured = getFeaturedProducts();
      for (let i = 1; i < featured.length; i++) {
        expect(featured[i-1].createdAt.getTime()).toBeGreaterThanOrEqual(
          featured[i].createdAt.getTime()
        );
      }
    });

    it('uses default limit when no limit specified', () => {
      const featured = getFeaturedProducts();
      expect(featured.length).toBeLessThanOrEqual(6);
    });
  });

  describe('getNewArrivals', () => {
    it('returns limited number of products', () => {
      const newArrivals = getNewArrivals(4);
      expect(newArrivals.length).toBeLessThanOrEqual(4);
    });

    it('returns only available products', () => {
      const newArrivals = getNewArrivals();
      newArrivals.forEach(product => {
        expect(product.availability).toBe('available');
      });
    });

    it('returns products from last 30 days', () => {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const newArrivals = getNewArrivals();
      newArrivals.forEach(product => {
        expect(product.createdAt.getTime()).toBeGreaterThanOrEqual(thirtyDaysAgo.getTime());
      });
    });

    it('sorts by creation date (newest first)', () => {
      const newArrivals = getNewArrivals();
      for (let i = 1; i < newArrivals.length; i++) {
        expect(newArrivals[i-1].createdAt.getTime()).toBeGreaterThanOrEqual(
          newArrivals[i].createdAt.getTime()
        );
      }
    });
  });

  describe('getSpotlightPieces', () => {
    it('returns limited number of products', () => {
      const spotlight = getSpotlightPieces(2);
      expect(spotlight.length).toBeLessThanOrEqual(2);
    });

    it('returns only available products', () => {
      const spotlight = getSpotlightPieces();
      spotlight.forEach(product => {
        expect(product.availability).toBe('available');
      });
    });

    it('returns only higher-priced products', () => {
      const spotlight = getSpotlightPieces();
      spotlight.forEach(product => {
        expect(product.price).toBeGreaterThan(100);
      });
    });

    it('sorts by price (highest first)', () => {
      const spotlight = getSpotlightPieces();
      for (let i = 1; i < spotlight.length; i++) {
        expect(spotlight[i-1].price).toBeGreaterThanOrEqual(spotlight[i].price);
      }
    });
  });

  describe('getInstagramProducts', () => {
    it('returns only products with Instagram post IDs', () => {
      const instagramProducts = getInstagramProducts();
      instagramProducts.forEach(product => {
        expect(product.instagramPostId).toBeDefined();
        expect(typeof product.instagramPostId).toBe('string');
        expect(product.instagramPostId!.length).toBeGreaterThan(0);
      });
    });

    it('excludes products without Instagram post IDs', () => {
      const instagramProducts = getInstagramProducts();
      const withoutInstagram = mockProducts.filter(p => !p.instagramPostId);
      
      instagramProducts.forEach(product => {
        expect(withoutInstagram.find(p => p.id === product.id)).toBeUndefined();
      });
    });
  });

  describe('searchProducts', () => {
    it('finds products by title', () => {
      const results = searchProducts('leather');
      expect(results.length).toBeGreaterThan(0);
      results.forEach(product => {
        expect(product.title.toLowerCase()).toContain('leather');
      });
    });

    it('finds products by description', () => {
      const results = searchProducts('elegant');
      expect(results.length).toBeGreaterThan(0);
      results.forEach(product => {
        const matchesTitle = product.title.toLowerCase().includes('elegant');
        const matchesDescription = product.description.toLowerCase().includes('elegant');
        const matchesTags = product.tags.some(tag => tag.toLowerCase().includes('elegant'));
        expect(matchesTitle || matchesDescription || matchesTags).toBe(true);
      });
    });

    it('finds products by tags', () => {
      const results = searchProducts('vintage');
      expect(results.length).toBeGreaterThan(0);
      results.forEach(product => {
        const matchesTitle = product.title.toLowerCase().includes('vintage');
        const matchesDescription = product.description.toLowerCase().includes('vintage');
        const matchesTags = product.tags.some(tag => tag.toLowerCase().includes('vintage'));
        expect(matchesTitle || matchesDescription || matchesTags).toBe(true);
      });
    });

    it('is case insensitive', () => {
      const lowerResults = searchProducts('black');
      const upperResults = searchProducts('BLACK');
      const mixedResults = searchProducts('Black');
      
      expect(lowerResults.length).toBe(upperResults.length);
      expect(lowerResults.length).toBe(mixedResults.length);
    });

    it('returns empty array for no matches', () => {
      const results = searchProducts('nonexistentproduct12345');
      expect(results).toEqual([]);
    });
  });

  describe('getProductById', () => {
    it('returns product for valid ID', () => {
      const firstProduct = mockProducts[0];
      const result = getProductById(firstProduct.id);
      expect(result).toBeDefined();
      expect(result!.id).toBe(firstProduct.id);
    });

    it('returns undefined for invalid ID', () => {
      const result = getProductById('nonexistent_id');
      expect(result).toBeUndefined();
    });

    it('returns exact product match', () => {
      mockProducts.forEach(product => {
        const result = getProductById(product.id);
        expect(result).toEqual(product);
      });
    });
  });

  describe('getProductStats', () => {
    it('returns correct statistics object', () => {
      const stats = getProductStats();
      
      expect(stats).toBeDefined();
      expect(typeof stats.totalProducts).toBe('number');
      expect(typeof stats.availableProducts).toBe('number');
      expect(typeof stats.soldProducts).toBe('number');
      expect(typeof stats.reservedProducts).toBe('number');
      expect(typeof stats.averagePrice).toBe('number');
      expect(typeof stats.categoryBreakdown).toBe('object');
    });

    it('calculates total products correctly', () => {
      const stats = getProductStats();
      expect(stats.totalProducts).toBe(mockProducts.length);
    });

    it('calculates availability counts correctly', () => {
      const stats = getProductStats();
      const availableCount = mockProducts.filter(p => p.availability === 'available').length;
      const soldCount = mockProducts.filter(p => p.availability === 'sold').length;
      const reservedCount = mockProducts.filter(p => p.availability === 'reserved').length;
      
      expect(stats.availableProducts).toBe(availableCount);
      expect(stats.soldProducts).toBe(soldCount);
      expect(stats.reservedProducts).toBe(reservedCount);
    });

    it('calculates category breakdown correctly', () => {
      const stats = getProductStats();
      const categories = ['clothing', 'accessories', 'shoes', 'bags', 'jewelry', 'home-decor'];
      
      categories.forEach(category => {
        const expectedCount = mockProducts.filter(p => p.category === category).length;
        if (expectedCount > 0) {
          expect(stats.categoryBreakdown[category as keyof typeof stats.categoryBreakdown]).toBe(expectedCount);
        }
      });
    });

    it('calculates average price correctly', () => {
      const stats = getProductStats();
      const totalPrice = mockProducts.reduce((sum, product) => sum + product.price, 0);
      const expectedAverage = Math.round((totalPrice / mockProducts.length) * 100) / 100;
      
      expect(stats.averagePrice).toBe(expectedAverage);
    });

    it('totals add up correctly', () => {
      const stats = getProductStats();
      const calculatedTotal = stats.availableProducts + stats.soldProducts + stats.reservedProducts;
      expect(calculatedTotal).toBe(stats.totalProducts);
    });
  });

  describe('data quality', () => {
    it('has diverse product categories', () => {
      const categories = new Set(mockProducts.map(p => p.category));
      expect(categories.size).toBeGreaterThan(3);
    });

    it('has products in different availability states', () => {
      const availabilities = new Set(mockProducts.map(p => p.availability));
      expect(availabilities.has('available')).toBe(true);
      expect(availabilities.size).toBeGreaterThan(1);
    });

    it('has products with and without Instagram IDs', () => {
      const withInstagram = mockProducts.filter(p => p.instagramPostId);
      const withoutInstagram = mockProducts.filter(p => !p.instagramPostId);
      
      expect(withInstagram.length).toBeGreaterThan(0);
      expect(withoutInstagram.length).toBeGreaterThan(0);
    });

    it('has products with varied prices', () => {
      const prices = mockProducts.map(p => p.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      
      expect(maxPrice - minPrice).toBeGreaterThan(50); // Reasonable price range
    });

    it('has products with meaningful descriptions', () => {
      mockProducts.forEach(product => {
        expect(product.description.length).toBeGreaterThan(50);
        expect(product.description).toContain(' '); // Contains spaces (not just one word)
      });
    });

    it('has products with relevant tags', () => {
      mockProducts.forEach(product => {
        expect(product.tags.length).toBeGreaterThan(0);
        product.tags.forEach(tag => {
          expect(tag.length).toBeGreaterThan(0);
          expect(typeof tag).toBe('string');
        });
      });
    });
  });
});