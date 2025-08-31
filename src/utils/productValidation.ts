import { Product, ProductImage, ProductCategory, ProductAvailability } from '../types/product';

// Validation error types
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Product validation constants
const VALIDATION_RULES = {
  title: {
    minLength: 3,
    maxLength: 100,
    required: true
  },
  description: {
    minLength: 10,
    maxLength: 1000,
    required: true
  },
  price: {
    min: 0.01,
    max: 10000,
    required: true
  },
  images: {
    minCount: 1,
    maxCount: 10,
    required: true
  },
  tags: {
    minCount: 1,
    maxCount: 20,
    maxTagLength: 30
  },
  id: {
    pattern: /^[a-zA-Z0-9_-]+$/,
    minLength: 3,
    maxLength: 50,
    required: true
  }
};

const VALID_CATEGORIES: ProductCategory[] = [
  'clothing',
  'accessories', 
  'shoes',
  'bags',
  'jewelry',
  'home-decor'
];

const VALID_AVAILABILITY: ProductAvailability[] = [
  'available',
  'sold',
  'reserved'
];

/**
 * Validates a product ID
 */
export const validateProductId = (id: string): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!id) {
    errors.push({
      field: 'id',
      message: 'Product ID is required',
      code: 'REQUIRED'
    });
  } else {
    if (id.length < VALIDATION_RULES.id.minLength) {
      errors.push({
        field: 'id',
        message: `Product ID must be at least ${VALIDATION_RULES.id.minLength} characters`,
        code: 'MIN_LENGTH'
      });
    }
    
    if (id.length > VALIDATION_RULES.id.maxLength) {
      errors.push({
        field: 'id',
        message: `Product ID must not exceed ${VALIDATION_RULES.id.maxLength} characters`,
        code: 'MAX_LENGTH'
      });
    }
    
    if (!VALIDATION_RULES.id.pattern.test(id)) {
      errors.push({
        field: 'id',
        message: 'Product ID can only contain letters, numbers, hyphens, and underscores',
        code: 'INVALID_FORMAT'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates a product title
 */
export const validateProductTitle = (title: string): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!title || title.trim().length === 0) {
    errors.push({
      field: 'title',
      message: 'Product title is required',
      code: 'REQUIRED'
    });
  } else {
    const trimmedTitle = title.trim();
    
    if (trimmedTitle.length < VALIDATION_RULES.title.minLength) {
      errors.push({
        field: 'title',
        message: `Title must be at least ${VALIDATION_RULES.title.minLength} characters`,
        code: 'MIN_LENGTH'
      });
    }
    
    if (trimmedTitle.length > VALIDATION_RULES.title.maxLength) {
      errors.push({
        field: 'title',
        message: `Title must not exceed ${VALIDATION_RULES.title.maxLength} characters`,
        code: 'MAX_LENGTH'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates a product description
 */
export const validateProductDescription = (description: string): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!description || description.trim().length === 0) {
    errors.push({
      field: 'description',
      message: 'Product description is required',
      code: 'REQUIRED'
    });
  } else {
    const trimmedDescription = description.trim();
    
    if (trimmedDescription.length < VALIDATION_RULES.description.minLength) {
      errors.push({
        field: 'description',
        message: `Description must be at least ${VALIDATION_RULES.description.minLength} characters`,
        code: 'MIN_LENGTH'
      });
    }
    
    if (trimmedDescription.length > VALIDATION_RULES.description.maxLength) {
      errors.push({
        field: 'description',
        message: `Description must not exceed ${VALIDATION_RULES.description.maxLength} characters`,
        code: 'MAX_LENGTH'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates a product price
 */
export const validateProductPrice = (price: number): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (price === null || price === undefined) {
    errors.push({
      field: 'price',
      message: 'Product price is required',
      code: 'REQUIRED'
    });
  } else {
    if (typeof price !== 'number' || isNaN(price)) {
      errors.push({
        field: 'price',
        message: 'Price must be a valid number',
        code: 'INVALID_TYPE'
      });
    } else {
      if (price < VALIDATION_RULES.price.min) {
        errors.push({
          field: 'price',
          message: `Price must be at least $${VALIDATION_RULES.price.min}`,
          code: 'MIN_VALUE'
        });
      }
      
      if (price > VALIDATION_RULES.price.max) {
        errors.push({
          field: 'price',
          message: `Price must not exceed $${VALIDATION_RULES.price.max}`,
          code: 'MAX_VALUE'
        });
      }
      
      // Check for reasonable decimal places (max 2)
      if (price.toString().includes('.') && price.toString().split('.')[1].length > 2) {
        errors.push({
          field: 'price',
          message: 'Price can have at most 2 decimal places',
          code: 'INVALID_PRECISION'
        });
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates product images
 */
export const validateProductImages = (images: ProductImage[]): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!images || !Array.isArray(images)) {
    errors.push({
      field: 'images',
      message: 'Product images must be an array',
      code: 'INVALID_TYPE'
    });
    return { isValid: false, errors };
  }
  
  if (images.length < VALIDATION_RULES.images.minCount) {
    errors.push({
      field: 'images',
      message: `Product must have at least ${VALIDATION_RULES.images.minCount} image`,
      code: 'MIN_COUNT'
    });
  }
  
  if (images.length > VALIDATION_RULES.images.maxCount) {
    errors.push({
      field: 'images',
      message: `Product can have at most ${VALIDATION_RULES.images.maxCount} images`,
      code: 'MAX_COUNT'
    });
  }
  
  // Check for primary image
  const primaryImages = images.filter(img => img.isPrimary);
  if (primaryImages.length === 0) {
    errors.push({
      field: 'images',
      message: 'Product must have exactly one primary image',
      code: 'NO_PRIMARY_IMAGE'
    });
  } else if (primaryImages.length > 1) {
    errors.push({
      field: 'images',
      message: 'Product can have only one primary image',
      code: 'MULTIPLE_PRIMARY_IMAGES'
    });
  }
  
  // Validate individual images
  images.forEach((image, index) => {
    if (!image.url || typeof image.url !== 'string' || image.url.trim().length === 0) {
      errors.push({
        field: `images[${index}].url`,
        message: 'Image URL is required',
        code: 'REQUIRED'
      });
    } else {
      // Basic URL validation
      try {
        new URL(image.url);
      } catch {
        errors.push({
          field: `images[${index}].url`,
          message: 'Image URL must be a valid URL',
          code: 'INVALID_URL'
        });
      }
    }
    
    if (!image.altText || typeof image.altText !== 'string' || image.altText.trim().length === 0) {
      errors.push({
        field: `images[${index}].altText`,
        message: 'Image alt text is required for accessibility',
        code: 'REQUIRED'
      });
    }
    
    if (!image.cloudinaryId || typeof image.cloudinaryId !== 'string' || image.cloudinaryId.trim().length === 0) {
      errors.push({
        field: `images[${index}].cloudinaryId`,
        message: 'Cloudinary ID is required',
        code: 'REQUIRED'
      });
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates product category
 */
export const validateProductCategory = (category: string): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!category) {
    errors.push({
      field: 'category',
      message: 'Product category is required',
      code: 'REQUIRED'
    });
  } else if (!VALID_CATEGORIES.includes(category as ProductCategory)) {
    errors.push({
      field: 'category',
      message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}`,
      code: 'INVALID_VALUE'
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates product availability
 */
export const validateProductAvailability = (availability: string): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!availability) {
    errors.push({
      field: 'availability',
      message: 'Product availability is required',
      code: 'REQUIRED'
    });
  } else if (!VALID_AVAILABILITY.includes(availability as ProductAvailability)) {
    errors.push({
      field: 'availability',
      message: `Availability must be one of: ${VALID_AVAILABILITY.join(', ')}`,
      code: 'INVALID_VALUE'
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates product tags
 */
export const validateProductTags = (tags: string[]): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!tags || !Array.isArray(tags)) {
    errors.push({
      field: 'tags',
      message: 'Product tags must be an array',
      code: 'INVALID_TYPE'
    });
    return { isValid: false, errors };
  }
  
  if (tags.length < VALIDATION_RULES.tags.minCount) {
    errors.push({
      field: 'tags',
      message: `Product must have at least ${VALIDATION_RULES.tags.minCount} tag`,
      code: 'MIN_COUNT'
    });
  }
  
  if (tags.length > VALIDATION_RULES.tags.maxCount) {
    errors.push({
      field: 'tags',
      message: `Product can have at most ${VALIDATION_RULES.tags.maxCount} tags`,
      code: 'MAX_COUNT'
    });
  }
  
  // Validate individual tags
  tags.forEach((tag, index) => {
    if (!tag || typeof tag !== 'string' || tag.trim().length === 0) {
      errors.push({
        field: `tags[${index}]`,
        message: 'Tag cannot be empty',
        code: 'EMPTY_TAG'
      });
    } else {
      const trimmedTag = tag.trim();
      if (trimmedTag.length > VALIDATION_RULES.tags.maxTagLength) {
        errors.push({
          field: `tags[${index}]`,
          message: `Tag must not exceed ${VALIDATION_RULES.tags.maxTagLength} characters`,
          code: 'MAX_LENGTH'
        });
      }
    }
  });
  
  // Check for duplicate tags
  const uniqueTags = new Set(tags.map(tag => tag.trim().toLowerCase()));
  if (uniqueTags.size !== tags.length) {
    errors.push({
      field: 'tags',
      message: 'Tags must be unique',
      code: 'DUPLICATE_TAGS'
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates product dates
 */
export const validateProductDates = (createdAt: Date, updatedAt: Date): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (!createdAt || !(createdAt instanceof Date) || isNaN(createdAt.getTime())) {
    errors.push({
      field: 'createdAt',
      message: 'Created date must be a valid date',
      code: 'INVALID_DATE'
    });
  }
  
  if (!updatedAt || !(updatedAt instanceof Date) || isNaN(updatedAt.getTime())) {
    errors.push({
      field: 'updatedAt',
      message: 'Updated date must be a valid date',
      code: 'INVALID_DATE'
    });
  }
  
  if (createdAt && updatedAt && createdAt instanceof Date && updatedAt instanceof Date) {
    if (updatedAt < createdAt) {
      errors.push({
        field: 'updatedAt',
        message: 'Updated date cannot be before created date',
        code: 'INVALID_DATE_ORDER'
      });
    }
    
    const now = new Date();
    if (createdAt > now) {
      errors.push({
        field: 'createdAt',
        message: 'Created date cannot be in the future',
        code: 'FUTURE_DATE'
      });
    }
    
    if (updatedAt > now) {
      errors.push({
        field: 'updatedAt',
        message: 'Updated date cannot be in the future',
        code: 'FUTURE_DATE'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates Instagram post ID format
 */
export const validateInstagramPostId = (instagramPostId?: string): ValidationResult => {
  const errors: ValidationError[] = [];
  
  if (instagramPostId) {
    // Instagram post IDs are typically alphanumeric and start with 'C'
    const instagramIdPattern = /^C[A-Za-z0-9_-]+$/;
    if (!instagramIdPattern.test(instagramPostId)) {
      errors.push({
        field: 'instagramPostId',
        message: 'Instagram post ID format is invalid',
        code: 'INVALID_FORMAT'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Comprehensive product validation
 */
export const validateProduct = (product: Partial<Product>): ValidationResult => {
  const allErrors: ValidationError[] = [];
  
  // Validate all fields
  const validations = [
    validateProductId(product.id || ''),
    validateProductTitle(product.title || ''),
    validateProductDescription(product.description || ''),
    validateProductPrice(product.price as number),
    validateProductImages(product.images || []),
    validateProductCategory(product.category || ''),
    validateProductAvailability(product.availability || ''),
    validateProductTags(product.tags || []),
    validateProductDates(product.createdAt as Date, product.updatedAt as Date),
    validateInstagramPostId(product.instagramPostId)
  ];
  
  validations.forEach(validation => {
    allErrors.push(...validation.errors);
  });
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  };
};

/**
 * Validates multiple products
 */
export const validateProducts = (products: Partial<Product>[]): ValidationResult => {
  const allErrors: ValidationError[] = [];
  
  if (!products || !Array.isArray(products)) {
    return {
      isValid: false,
      errors: [{
        field: 'products',
        message: 'Products must be an array',
        code: 'INVALID_TYPE'
      }]
    };
  }
  
  // Check for duplicate IDs
  const ids = products.map(p => p.id).filter(Boolean);
  const uniqueIds = new Set(ids);
  if (uniqueIds.size !== ids.length) {
    allErrors.push({
      field: 'products',
      message: 'Product IDs must be unique',
      code: 'DUPLICATE_IDS'
    });
  }
  
  // Validate each product
  products.forEach((product, index) => {
    const validation = validateProduct(product);
    validation.errors.forEach(error => {
      allErrors.push({
        ...error,
        field: `products[${index}].${error.field}`
      });
    });
  });
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  };
};

/**
 * Sanitizes product data by trimming strings and normalizing values
 */
export const sanitizeProduct = (product: Partial<Product>): Partial<Product> => {
  return {
    ...product,
    title: product.title?.trim(),
    description: product.description?.trim(),
    tags: product.tags?.map(tag => tag.trim().toLowerCase()).filter(Boolean),
    images: product.images?.map(image => ({
      ...image,
      altText: image.altText?.trim(),
      cloudinaryId: image.cloudinaryId?.trim()
    }))
  };
};

/**
 * Gets validation rules for client-side form validation
 */
export const getValidationRules = () => VALIDATION_RULES;