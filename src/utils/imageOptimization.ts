// Image optimization utilities for performance

interface ImageOptimizationOptions {
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
}

interface ResponsiveImageSizes {
  mobile: string;
  tablet: string;
  desktop: string;
}

// Generate optimized image URLs (for services like Cloudinary, ImageKit, etc.)
export function generateOptimizedImageUrl(
  baseUrl: string,
  options: ImageOptimizationOptions = {}
): string {
  const {
    quality = 80,
    format = 'webp',
    width,
    height,
    fit = 'cover'
  } = options;

  // If using Cloudinary
  if (baseUrl.includes('cloudinary.com')) {
    const transformations = [];
    
    if (width) transformations.push(`w_${width}`);
    if (height) transformations.push(`h_${height}`);
    transformations.push(`c_${fit}`);
    transformations.push(`f_${format}`);
    transformations.push(`q_${quality}`);
    
    const transformString = transformations.join(',');
    return baseUrl.replace('/upload/', `/upload/${transformString}/`);
  }
  
  // If using ImageKit
  if (baseUrl.includes('imagekit.io')) {
    const params = new URLSearchParams();
    
    if (width) params.append('tr', `w-${width}`);
    if (height) params.append('tr', `h-${height}`);
    params.append('tr', `c-${fit}`);
    params.append('tr', `f-${format}`);
    params.append('tr', `q-${quality}`);
    
    return `${baseUrl}?${params.toString()}`;
  }
  
  // For other services or local images, return as-is
  return baseUrl;
}

// Generate responsive image srcSet
export function generateResponsiveSrcSet(
  baseUrl: string,
  sizes: ResponsiveImageSizes,
  options: Omit<ImageOptimizationOptions, 'width' | 'height'> = {}
): string {
  const breakpoints = [
    { width: 400, size: 'mobile' },
    { width: 768, size: 'tablet' },
    { width: 1200, size: 'desktop' },
    { width: 1600, size: 'desktop' }
  ];

  return breakpoints
    .map(({ width }) => {
      const optimizedUrl = generateOptimizedImageUrl(baseUrl, {
        ...options,
        width
      });
      return `${optimizedUrl} ${width}w`;
    })
    .join(', ');
}

// Generate sizes attribute for responsive images
export function generateSizesAttribute(
  sizes: Partial<ResponsiveImageSizes> = {}
): string {
  const {
    mobile = '100vw',
    tablet = '50vw',
    desktop = '33vw'
  } = sizes;

  return [
    `(max-width: 768px) ${mobile}`,
    `(max-width: 1024px) ${tablet}`,
    desktop
  ].join(', ');
}

// Check WebP support
export function supportsWebP(): Promise<boolean> {
  return new Promise((resolve) => {
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      resolve(webP.height === 2);
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  });
}

// Check AVIF support
export function supportsAVIF(): Promise<boolean> {
  return new Promise((resolve) => {
    const avif = new Image();
    avif.onload = avif.onerror = () => {
      resolve(avif.height === 2);
    };
    avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
  });
}

// Get optimal image format based on browser support
export async function getOptimalImageFormat(): Promise<'avif' | 'webp' | 'jpeg'> {
  if (await supportsAVIF()) {
    return 'avif';
  }
  if (await supportsWebP()) {
    return 'webp';
  }
  return 'jpeg';
}

// Preload critical images
export function preloadImage(src: string, priority: 'high' | 'low' = 'low'): Promise<void> {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    if (priority === 'high') {
      link.setAttribute('fetchpriority', 'high');
    }
    
    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`Failed to preload image: ${src}`));
    
    document.head.appendChild(link);
  });
}

// Lazy load images with Intersection Observer
export function createImageObserver(
  callback: (entry: IntersectionObserverEntry) => void,
  options: IntersectionObserverInit = {}
): IntersectionObserver {
  const defaultOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  };

  return new IntersectionObserver((entries) => {
    entries.forEach(callback);
  }, defaultOptions);
}

// Calculate image dimensions maintaining aspect ratio
export function calculateDimensions(
  originalWidth: number,
  originalHeight: number,
  maxWidth?: number,
  maxHeight?: number
): { width: number; height: number } {
  let { width, height } = { width: originalWidth, height: originalHeight };
  
  if (maxWidth && width > maxWidth) {
    height = (height * maxWidth) / width;
    width = maxWidth;
  }
  
  if (maxHeight && height > maxHeight) {
    width = (width * maxHeight) / height;
    height = maxHeight;
  }
  
  return { width: Math.round(width), height: Math.round(height) };
}

// Generate placeholder image (base64 encoded)
export function generatePlaceholder(
  width: number,
  height: number,
  color: string = '#f0f0f0'
): string {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// Generate blur placeholder from image
export function generateBlurPlaceholder(imageUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }
      
      // Small canvas for blur effect
      canvas.width = 40;
      canvas.height = 40;
      
      // Draw and blur
      ctx.filter = 'blur(2px)';
      ctx.drawImage(img, 0, 0, 40, 40);
      
      resolve(canvas.toDataURL('image/jpeg', 0.1));
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}

// Image compression utility
export function compressImage(
  file: File,
  maxWidth: number = 1200,
  quality: number = 0.8
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }
    
    img.onload = () => {
      const { width, height } = calculateDimensions(
        img.width,
        img.height,
        maxWidth
      );
      
      canvas.width = width;
      canvas.height = height;
      
      ctx.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to compress image'));
          }
        },
        'image/jpeg',
        quality
      );
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
}

// Performance monitoring for images
export function trackImagePerformance(src: string, startTime: number) {
  const loadTime = performance.now() - startTime;
  
  // Log performance data
  console.log(`Image loaded: ${src} in ${loadTime.toFixed(2)}ms`);
  
  // Send to analytics if needed
  // analytics.track('image_load_time', { src, loadTime });
  
  return loadTime;
}