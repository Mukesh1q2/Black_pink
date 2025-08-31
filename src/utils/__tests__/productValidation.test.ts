import {
  validateProduct,
  validateProductId,
  validateProductTitle,
  validateProductDescription,
  validateProductPrice,
  validateProductImages,
  validateProductCategory,
  validateProductAvailability,
  validateProductTags,
  validateProductDates,
  validateInstagramPostId,
  validateProducts,
  sanitizeProduct,
  getValidationRules
} from '../productValidation';
import { Product, ProductImage } from '../../types/product';

describe('productValidation', () => {
  const validProduct: Product = {
    id: 'prod_001',
    title: 'Test Product',
    description: 'This is a test product description that meets the minimum length requirement.',
    price: 99.99,
    images: [
      {
        url: 'https://example.com/image1.jpg',
        altText: 'Test product image',
        isPrimary: true,
        cloudinaryId: 'test/image1'
      }
    ],
    category: 'clothing',
    tags: ['test', 'product', 'clothing'],
    availability: 'available',
    createdAt: new Date('2024-01-01T00:00:00Z'),
    updatedAt: new Date('2024-01-01T00:00:00Z'),
    instagramPostId: 'C1234567890'
  };

  describe('validateProductId', () => {
    it('validates correct product ID', () => {
      const result = validateProductId('prod_001');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects empty product ID', () => {
      const result = validateProductId('');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects product ID that is too short', () => {
      const result = validateProductId('ab');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MIN_LENGTH');
    });

    it('rejects product ID that is too long', () => {
      const result = validateProductId('a'.repeat(51));
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MAX_LENGTH');
    });

    it('rejects product ID with invalid characters', () => {
      const result = validateProductId('prod@001');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_FORMAT');
    });
  });

  describe('validateProductTitle', () => {
    it('validates correct product title', () => {
      const result = validateProductTitle('Test Product');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects empty title', () => {
      const result = validateProductTitle('');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects title that is too short', () => {
      const result = validateProductTitle('ab');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MIN_LENGTH');
    });

    it('rejects title that is too long', () => {
      const result = validateProductTitle('a'.repeat(101));
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MAX_LENGTH');
    });

    it('trims whitespace from title', () => {
      const result = validateProductTitle('  Test Product  ');
      expect(result.isValid).toBe(true);
    });
  });

  describe('validateProductDescription', () => {
    it('validates correct description', () => {
      const result = validateProductDescription('This is a valid product description.');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects empty description', () => {
      const result = validateProductDescription('');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects description that is too short', () => {
      const result = validateProductDescription('Short');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MIN_LENGTH');
    });

    it('rejects description that is too long', () => {
      const result = validateProductDescription('a'.repeat(1001));
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MAX_LENGTH');
    });
  });

  describe('validateProductPrice', () => {
    it('validates correct price', () => {
      const result = validateProductPrice(99.99);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects null price', () => {
      const result = validateProductPrice(null as any);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects undefined price', () => {
      const result = validateProductPrice(undefined as any);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects non-numeric price', () => {
      const result = validateProductPrice('99.99' as any);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_TYPE');
    });

    it('rejects negative price', () => {
      const result = validateProductPrice(-10);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MIN_VALUE');
    });

    it('rejects price that is too high', () => {
      const result = validateProductPrice(10001);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MAX_VALUE');
    });

    it('rejects price with too many decimal places', () => {
      const result = validateProductPrice(99.999);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_PRECISION');
    });
  });

  describe('validateProductImages', () => {
    const validImages: ProductImage[] = [
      {
        url: 'https://example.com/image1.jpg',
        altText: 'Test image 1',
        isPrimary: true,
        cloudinaryId: 'test/image1'
      },
      {
        url: 'https://example.com/image2.jpg',
        altText: 'Test image 2',
        isPrimary: false,
        cloudinaryId: 'test/image2'
      }
    ];

    it('validates correct images array', () => {
      const result = validateProductImages(validImages);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects non-array images', () => {
      const result = validateProductImages('not-an-array' as any);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_TYPE');
    });

    it('rejects empty images array', () => {
      const result = validateProductImages([]);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MIN_COUNT');
    });

    it('rejects too many images', () => {
      const tooManyImages = Array(11).fill(validImages[0]);
      const result = validateProductImages(tooManyImages);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MAX_COUNT');
    });

    it('rejects images without primary image', () => {
      const imagesWithoutPrimary = validImages.map(img => ({ ...img, isPrimary: false }));
      const result = validateProductImages(imagesWithoutPrimary);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('NO_PRIMARY_IMAGE');
    });

    it('rejects images with multiple primary images', () => {
      const imagesWithMultiplePrimary = validImages.map(img => ({ ...img, isPrimary: true }));
      const result = validateProductImages(imagesWithMultiplePrimary);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MULTIPLE_PRIMARY_IMAGES');
    });

    it('rejects image with invalid URL', () => {
      const invalidImages = [{ ...validImages[0], url: 'not-a-url' }];
      const result = validateProductImages(invalidImages);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.code === 'INVALID_URL')).toBe(true);
    });

    it('rejects image without alt text', () => {
      const invalidImages = [{ ...validImages[0], altText: '' }];
      const result = validateProductImages(invalidImages);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.code === 'REQUIRED')).toBe(true);
    });
  });

  describe('validateProductCategory', () => {
    it('validates correct category', () => {
      const result = validateProductCategory('clothing');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects empty category', () => {
      const result = validateProductCategory('');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects invalid category', () => {
      const result = validateProductCategory('invalid-category');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_VALUE');
    });
  });

  describe('validateProductAvailability', () => {
    it('validates correct availability', () => {
      const result = validateProductAvailability('available');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects empty availability', () => {
      const result = validateProductAvailability('');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('REQUIRED');
    });

    it('rejects invalid availability', () => {
      const result = validateProductAvailability('invalid-status');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_VALUE');
    });
  });

  describe('validateProductTags', () => {
    it('validates correct tags array', () => {
      const result = validateProductTags(['tag1', 'tag2', 'tag3']);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects non-array tags', () => {
      const result = validateProductTags('not-an-array' as any);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_TYPE');
    });

    it('rejects empty tags array', () => {
      const result = validateProductTags([]);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MIN_COUNT');
    });

    it('rejects too many tags', () => {
      const tooManyTags = Array(21).fill('tag');
      const result = validateProductTags(tooManyTags);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('MAX_COUNT');
    });

    it('rejects empty tag', () => {
      const result = validateProductTags(['tag1', '', 'tag3']);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.code === 'EMPTY_TAG')).toBe(true);
    });

    it('rejects tag that is too long', () => {
      const result = validateProductTags(['tag1', 'a'.repeat(31)]);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.code === 'MAX_LENGTH')).toBe(true);
    });

    it('rejects duplicate tags', () => {
      const result = validateProductTags(['tag1', 'tag2', 'tag1']);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('DUPLICATE_TAGS');
    });
  });

  describe('validateProductDates', () => {
    const validCreatedAt = new Date('2024-01-01T00:00:00Z');
    const validUpdatedAt = new Date('2024-01-02T00:00:00Z');

    it('validates correct dates', () => {
      const result = validateProductDates(validCreatedAt, validUpdatedAt);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects invalid created date', () => {
      const result = validateProductDates(new Date('invalid'), validUpdatedAt);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.field === 'createdAt')).toBe(true);
    });

    it('rejects invalid updated date', () => {
      const result = validateProductDates(validCreatedAt, new Date('invalid'));
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.field === 'updatedAt')).toBe(true);
    });

    it('rejects updated date before created date', () => {
      const result = validateProductDates(validUpdatedAt, validCreatedAt);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_DATE_ORDER');
    });

    it('rejects future created date', () => {
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 1);
      const result = validateProductDates(futureDate, validUpdatedAt);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.code === 'FUTURE_DATE')).toBe(true);
    });
  });

  describe('validateInstagramPostId', () => {
    it('validates correct Instagram post ID', () => {
      const result = validateInstagramPostId('C1234567890');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('validates undefined Instagram post ID', () => {
      const result = validateInstagramPostId(undefined);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects invalid Instagram post ID format', () => {
      const result = validateInstagramPostId('invalid-id');
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_FORMAT');
    });
  });

  describe('validateProduct', () => {
    it('validates complete valid product', () => {
      const result = validateProduct(validProduct);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('collects all validation errors', () => {
      const invalidProduct = {
        id: '',
        title: '',
        description: '',
        price: -1,
        images: [],
        category: 'invalid',
        tags: [],
        availability: 'invalid',
        createdAt: new Date('invalid'),
        updatedAt: new Date('invalid')
      };

      const result = validateProduct(invalidProduct);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(5);
    });
  });

  describe('validateProducts', () => {
    it('validates array of valid products', () => {
      const products = [validProduct, { ...validProduct, id: 'prod_002' }];
      const result = validateProducts(products);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects non-array input', () => {
      const result = validateProducts('not-an-array' as any);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('INVALID_TYPE');
    });

    it('rejects products with duplicate IDs', () => {
      const products = [validProduct, validProduct];
      const result = validateProducts(products);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].code).toBe('DUPLICATE_IDS');
    });

    it('includes product index in error field names', () => {
      const invalidProduct = { ...validProduct, title: '' };
      const products = [validProduct, invalidProduct];
      const result = validateProducts(products);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].field).toContain('products[1]');
    });
  });

  describe('sanitizeProduct', () => {
    it('trims string fields', () => {
      const dirtyProduct = {
        title: '  Test Product  ',
        description: '  Test description  ',
        tags: ['  tag1  ', '  tag2  '],
        images: [{
          url: 'https://example.com/image.jpg',
          altText: '  Test alt text  ',
          isPrimary: true,
          cloudinaryId: '  test/image  '
        }]
      };

      const sanitized = sanitizeProduct(dirtyProduct);
      expect(sanitized.title).toBe('Test Product');
      expect(sanitized.description).toBe('Test description');
      expect(sanitized.tags).toEqual(['tag1', 'tag2']);
      expect(sanitized.images![0].altText).toBe('Test alt text');
      expect(sanitized.images![0].cloudinaryId).toBe('test/image');
    });

    it('converts tags to lowercase', () => {
      const product = {
        tags: ['TAG1', 'Tag2', 'tAg3']
      };

      const sanitized = sanitizeProduct(product);
      expect(sanitized.tags).toEqual(['tag1', 'tag2', 'tag3']);
    });

    it('filters out empty tags', () => {
      const product = {
        tags: ['tag1', '', '  ', 'tag2']
      };

      const sanitized = sanitizeProduct(product);
      expect(sanitized.tags).toEqual(['tag1', 'tag2']);
    });
  });

  describe('getValidationRules', () => {
    it('returns validation rules object', () => {
      const rules = getValidationRules();
      expect(rules).toBeDefined();
      expect(rules.title).toBeDefined();
      expect(rules.description).toBeDefined();
      expect(rules.price).toBeDefined();
      expect(rules.images).toBeDefined();
    });
  });
});