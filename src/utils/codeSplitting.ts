import { lazy, ComponentType } from 'react';

// Route-based code splitting utilities

interface LazyRouteOptions {
  fallback?: ComponentType;
  preload?: boolean;
  timeout?: number;
}

// Create a lazy-loaded route component with error boundary
export function createLazyRoute<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  options: LazyRouteOptions = {}
): T {
  const { preload = false, timeout = 10000 } = options;

  // Create the lazy component
  const LazyComponent = lazy(() => {
    const importPromise = importFunc();
    
    // Add timeout to prevent hanging
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => {
        reject(new Error(`Component import timed out after ${timeout}ms`));
      }, timeout);
    });

    return Promise.race([importPromise, timeoutPromise]);
  });

  // Preload the component if requested
  if (preload) {
    importFunc().catch(console.error);
  }

  return LazyComponent as T;
}

// Preload a route component
export function preloadRoute(importFunc: () => Promise<{ default: ComponentType<any> }>) {
  return importFunc().catch(console.error);
}

// Create a higher-order component for route-based splitting
export function withRouteSplitting<P extends object>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  options: LazyRouteOptions = {}
) {
  return createLazyRoute(importFunc, options);
}

// Utility to create multiple lazy routes
export function createLazyRoutes<T extends Record<string, () => Promise<{ default: ComponentType<any> }>>>(
  routes: T,
  options: LazyRouteOptions = {}
): { [K in keyof T]: ComponentType<any> } {
  const lazyRoutes = {} as { [K in keyof T]: ComponentType<any> };

  for (const [key, importFunc] of Object.entries(routes)) {
    lazyRoutes[key as keyof T] = createLazyRoute(importFunc, options);
  }

  return lazyRoutes;
}

// Component-based code splitting for heavy components
export function createLazyComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  options: LazyRouteOptions = {}
): T {
  return createLazyRoute(importFunc, options);
}

// Utility for conditional loading based on device capabilities
export function createConditionalLazyComponent<T extends ComponentType<any>>(
  heavyImport: () => Promise<{ default: T }>,
  lightImport: () => Promise<{ default: T }>,
  condition: () => boolean = () => {
    // Default condition: load heavy component on desktop, light on mobile
    return window.innerWidth >= 1024 && navigator.hardwareConcurrency >= 4;
  }
): T {
  const importFunc = condition() ? heavyImport : lightImport;
  return createLazyRoute(importFunc);
}

// Preload components based on user interaction
export function preloadOnInteraction(
  element: Element,
  importFunc: () => Promise<{ default: ComponentType<any> }>,
  events: string[] = ['mouseenter', 'focus']
) {
  let hasPreloaded = false;

  const preload = () => {
    if (!hasPreloaded) {
      hasPreloaded = true;
      importFunc().catch(console.error);
      
      // Remove event listeners after preloading
      events.forEach(event => {
        element.removeEventListener(event, preload);
      });
    }
  };

  events.forEach(event => {
    element.addEventListener(event, preload, { once: true });
  });

  return () => {
    events.forEach(event => {
      element.removeEventListener(event, preload);
    });
  };
}

// Preload components when they're likely to be needed
export function preloadOnIdle(
  importFunc: () => Promise<{ default: ComponentType<any> }>,
  timeout: number = 2000
) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      importFunc().catch(console.error);
    }, { timeout });
  } else {
    setTimeout(() => {
      importFunc().catch(console.error);
    }, timeout);
  }
}

// Bundle analysis utilities
export function logBundleSize(componentName: string, startTime: number) {
  const loadTime = performance.now() - startTime;
  console.log(`Component "${componentName}" loaded in ${loadTime.toFixed(2)}ms`);
  
  // Send to analytics if needed
  // analytics.track('component_load_time', { componentName, loadTime });
}

// Error boundary for lazy components
export class LazyComponentErrorBoundary extends Error {
  constructor(message: string, public componentName?: string) {
    super(message);
    this.name = 'LazyComponentError';
  }
}

// Retry mechanism for failed lazy loads
export function createRetryableLazyComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  maxRetries: number = 3,
  retryDelay: number = 1000
): T {
  let retryCount = 0;

  const retryableImport = async (): Promise<{ default: T }> => {
    try {
      return await importFunc();
    } catch (error) {
      if (retryCount < maxRetries) {
        retryCount++;
        console.warn(`Lazy component load failed, retrying (${retryCount}/${maxRetries})...`);
        
        await new Promise(resolve => setTimeout(resolve, retryDelay * retryCount));
        return retryableImport();
      }
      
      throw new LazyComponentErrorBoundary(
        `Failed to load component after ${maxRetries} retries`,
        'unknown'
      );
    }
  };

  return lazy(retryableImport) as T;
}