import { Product, ProductCategory, ProductAvailability } from '../types/product';

// Helper function to generate product IDs
const generateId = (index: number): string => `prod_${String(index).padStart(3, '0')}`;

// Helper function to create product images with placeholder system
const createProductImages = (productId: string, imageCount: number = 3) => {
  return Array.from({ length: imageCount }, (_, index) => ({
    url: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=800&h=800&fit=crop&crop=center`,
    altText: `Product image ${index + 1} for ${productId}`,
    isPrimary: index === 0,
    cloudinaryId: `thrift-store/${productId}/image_${index + 1}`
  }));
};

// Sample product data for development and testing
export const mockProducts: Product[] = [
  // Clothing Items
  {
    id: generateId(1),
    title: "Vintage Black Leather Jacket",
    description: "A timeless black leather jacket with silver hardware. Perfect for channeling your inner rebel while maintaining sophisticated elegance. Features asymmetrical zipper, quilted shoulders, and a fitted silhouette that flatters every figure.",
    price: 189.99,
    images: createProductImages("vintage-leather-jacket", 4),
    category: 'clothing' as ProductCategory,
    tags: ['vintage', 'leather', 'jacket', 'black', 'edgy', 'classic'],
    instagramPostId: 'C1234567890',
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-01-15T10:30:00Z'),
    updatedAt: new Date('2024-01-15T10:30:00Z')
  },
  {
    id: generateId(2),
    title: "Blush Pink Silk Blouse",
    description: "Ethereal silk blouse in the softest blush pink. This piece embodies angelic elegance with its flowing fabric and delicate button details. Perfect for romantic dinners or sophisticated office looks.",
    price: 89.99,
    images: createProductImages("blush-silk-blouse", 3),
    category: 'clothing' as ProductCategory,
    tags: ['silk', 'blouse', 'pink', 'romantic', 'elegant', 'feminine'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-01-20T14:15:00Z'),
    updatedAt: new Date('2024-01-20T14:15:00Z')
  },
  {
    id: generateId(3),
    title: "Velvet Noir Evening Dress",
    description: "Luxurious velvet dress in deep midnight black. This show-stopping piece features a fitted bodice and flowing skirt that moves like liquid shadow. Perfect for making a dramatic entrance at any evening event.",
    price: 299.99,
    images: createProductImages("velvet-evening-dress", 5),
    category: 'clothing' as ProductCategory,
    tags: ['velvet', 'dress', 'evening', 'black', 'luxury', 'dramatic'],
    instagramPostId: 'C2345678901',
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-01-25T16:45:00Z'),
    updatedAt: new Date('2024-01-25T16:45:00Z')
  },
  {
    id: generateId(4),
    title: "Cosmic Print Midi Skirt",
    description: "Celestial-inspired midi skirt featuring a mesmerizing cosmic print with stars and galaxies. The flowing fabric creates beautiful movement while the high waist flatters your silhouette. Perfect for channeling your mystical side.",
    price: 79.99,
    images: createProductImages("cosmic-midi-skirt", 3),
    category: 'clothing' as ProductCategory,
    tags: ['midi', 'skirt', 'cosmic', 'print', 'mystical', 'flowing'],
    availability: 'sold' as ProductAvailability,
    createdAt: new Date('2024-02-01T09:20:00Z'),
    updatedAt: new Date('2024-02-01T09:20:00Z')
  },

  // Accessories
  {
    id: generateId(5),
    title: "Rose Gold Chain Necklace",
    description: "Delicate rose gold chain necklace that catches the light beautifully. This versatile piece can be layered or worn alone for a subtle touch of elegance. The perfect complement to both casual and formal looks.",
    price: 45.99,
    images: createProductImages("rose-gold-necklace", 2),
    category: 'jewelry' as ProductCategory,
    tags: ['necklace', 'rose-gold', 'chain', 'delicate', 'layering', 'elegant'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-05T11:30:00Z'),
    updatedAt: new Date('2024-02-05T11:30:00Z')
  },
  {
    id: generateId(6),
    title: "Black Velvet Choker",
    description: "Gothic-inspired black velvet choker with silver charm detail. This piece adds an edge to any outfit while maintaining an air of mystery and sophistication. Adjustable length for perfect fit.",
    price: 29.99,
    images: createProductImages("black-velvet-choker", 2),
    category: 'jewelry' as ProductCategory,
    tags: ['choker', 'velvet', 'black', 'gothic', 'edgy', 'adjustable'],
    instagramPostId: 'C3456789012',
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-08T13:45:00Z'),
    updatedAt: new Date('2024-02-08T13:45:00Z')
  },

  // Bags
  {
    id: generateId(7),
    title: "Pink Leather Crossbody Bag",
    description: "Soft pink leather crossbody bag with gold hardware accents. Compact yet spacious enough for essentials, this bag is perfect for day-to-night transitions. Features adjustable strap and multiple compartments.",
    price: 129.99,
    images: createProductImages("pink-crossbody-bag", 4),
    category: 'bags' as ProductCategory,
    tags: ['crossbody', 'leather', 'pink', 'gold-hardware', 'compact', 'versatile'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-10T15:20:00Z'),
    updatedAt: new Date('2024-02-10T15:20:00Z')
  },
  {
    id: generateId(8),
    title: "Vintage Black Clutch",
    description: "Timeless black clutch with art deco-inspired beading. This vintage piece adds glamour to any evening look. Features a secure clasp closure and optional chain strap for versatile carrying options.",
    price: 89.99,
    images: createProductImages("vintage-black-clutch", 3),
    category: 'bags' as ProductCategory,
    tags: ['clutch', 'vintage', 'black', 'beading', 'art-deco', 'evening'],
    availability: 'reserved' as ProductAvailability,
    createdAt: new Date('2024-02-12T10:15:00Z'),
    updatedAt: new Date('2024-02-12T10:15:00Z')
  },

  // Shoes
  {
    id: generateId(9),
    title: "Black Patent Leather Heels",
    description: "Classic black patent leather heels with a comfortable 3-inch heel. These timeless shoes are perfect for both professional and evening wear. Features cushioned insole and non-slip sole for all-day comfort.",
    price: 159.99,
    images: createProductImages("black-patent-heels", 3),
    category: 'shoes' as ProductCategory,
    tags: ['heels', 'patent-leather', 'black', 'classic', 'comfortable', 'professional'],
    instagramPostId: 'C4567890123',
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-15T12:30:00Z'),
    updatedAt: new Date('2024-02-15T12:30:00Z')
  },
  {
    id: generateId(10),
    title: "Pink Suede Ankle Boots",
    description: "Soft pink suede ankle boots with a slight heel and side zipper. These boots add a feminine touch to any outfit while providing comfort and style. Perfect for transitional seasons.",
    price: 139.99,
    images: createProductImages("pink-suede-boots", 4),
    category: 'shoes' as ProductCategory,
    tags: ['boots', 'ankle', 'suede', 'pink', 'feminine', 'comfortable'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-18T14:45:00Z'),
    updatedAt: new Date('2024-02-18T14:45:00Z')
  },

  // Home Decor
  {
    id: generateId(11),
    title: "Cosmic Crystal Set",
    description: "Curated set of healing crystals including amethyst, rose quartz, and black tourmaline. Each crystal is carefully selected for its beauty and metaphysical properties. Comes with a velvet storage pouch.",
    price: 69.99,
    images: createProductImages("cosmic-crystal-set", 3),
    category: 'home-decor' as ProductCategory,
    tags: ['crystals', 'healing', 'amethyst', 'rose-quartz', 'metaphysical', 'spiritual'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-20T16:00:00Z'),
    updatedAt: new Date('2024-02-20T16:00:00Z')
  },
  {
    id: generateId(12),
    title: "Black & Pink Throw Pillow",
    description: "Luxurious velvet throw pillow in black with pink embroidered details. This accent piece perfectly embodies the brand's aesthetic and adds a touch of elegance to any space. Includes premium down insert.",
    price: 49.99,
    images: createProductImages("black-pink-pillow", 2),
    category: 'home-decor' as ProductCategory,
    tags: ['pillow', 'velvet', 'black', 'pink', 'embroidered', 'luxury'],
    instagramPostId: 'C5678901234',
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-22T11:15:00Z'),
    updatedAt: new Date('2024-02-22T11:15:00Z')
  },

  // Additional Featured Items
  {
    id: generateId(13),
    title: "Angel Wing Earrings",
    description: "Delicate silver earrings featuring angel wing charms with tiny crystals. These ethereal pieces capture the angelic side of the brand's duality. Hypoallergenic posts suitable for sensitive ears.",
    price: 39.99,
    images: createProductImages("angel-wing-earrings", 2),
    category: 'jewelry' as ProductCategory,
    tags: ['earrings', 'angel-wings', 'silver', 'crystals', 'ethereal', 'hypoallergenic'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-25T09:30:00Z'),
    updatedAt: new Date('2024-02-25T09:30:00Z')
  },
  {
    id: generateId(14),
    title: "Devil Horn Hair Clips",
    description: "Edgy black hair clips shaped like devil horns with gold accents. These playful accessories embrace the devilish side of style while adding a touch of rebellion to any hairstyle. Set of two clips.",
    price: 24.99,
    images: createProductImages("devil-horn-clips", 2),
    category: 'accessories' as ProductCategory,
    tags: ['hair-clips', 'devil-horns', 'black', 'gold', 'edgy', 'playful'],
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-02-28T13:20:00Z'),
    updatedAt: new Date('2024-02-28T13:20:00Z')
  },
  {
    id: generateId(15),
    title: "Mystical Moon Phase Scarf",
    description: "Flowing chiffon scarf featuring a beautiful moon phase print in silver on black. This celestial accessory adds mystery and elegance to any outfit. Lightweight and perfect for layering.",
    price: 59.99,
    images: createProductImages("moon-phase-scarf", 3),
    category: 'accessories' as ProductCategory,
    tags: ['scarf', 'chiffon', 'moon-phases', 'celestial', 'silver', 'mystical'],
    instagramPostId: 'C6789012345',
    availability: 'available' as ProductAvailability,
    createdAt: new Date('2024-03-01T15:45:00Z'),
    updatedAt: new Date('2024-03-01T15:45:00Z')
  }
];

// Helper functions for filtering and searching products
export const getProductsByCategory = (category: ProductCategory): Product[] => {
  return mockProducts.filter(product => product.category === category);
};

export const getAvailableProducts = (): Product[] => {
  return mockProducts.filter(product => product.availability === 'available');
};

export const getFeaturedProducts = (limit: number = 6): Product[] => {
  return mockProducts
    .filter(product => product.availability === 'available')
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, limit);
};

export const getNewArrivals = (limit: number = 8): Product[] => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  return mockProducts
    .filter(product => 
      product.availability === 'available' && 
      product.createdAt >= thirtyDaysAgo
    )
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, limit);
};

export const getSpotlightPieces = (limit: number = 4): Product[] => {
  // Spotlight pieces are higher-priced, unique items
  return mockProducts
    .filter(product => 
      product.availability === 'available' && 
      product.price > 100
    )
    .sort((a, b) => b.price - a.price)
    .slice(0, limit);
};

export const getInstagramProducts = (): Product[] => {
  return mockProducts.filter(product => product.instagramPostId);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(product =>
    product.title.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

// Statistics and analytics helpers
export const getProductStats = () => {
  const totalProducts = mockProducts.length;
  const availableProducts = getAvailableProducts().length;
  const soldProducts = mockProducts.filter(p => p.availability === 'sold').length;
  const reservedProducts = mockProducts.filter(p => p.availability === 'reserved').length;
  
  const categoryBreakdown = mockProducts.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {} as Record<ProductCategory, number>);
  
  const averagePrice = mockProducts.reduce((sum, product) => sum + product.price, 0) / totalProducts;
  
  return {
    totalProducts,
    availableProducts,
    soldProducts,
    reservedProducts,
    categoryBreakdown,
    averagePrice: Math.round(averagePrice * 100) / 100
  };
};