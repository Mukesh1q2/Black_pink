import { useEffect, useState, useCallback } from 'react';
import { isLowEndDevice, getNetworkInfo } from '../utils/serviceWorker';

interface PerformanceMetrics {
  fps: number;
  memoryUsage?: number;
  networkType?: string;
  isLowEnd: boolean;
  loadTime?: number;
}

interface PerformanceConfig {
  enableFPSMonitoring?: boolean;
  enableMemoryMonitoring?: boolean;
  fpsThreshold?: number;
  memoryThreshold?: number;
}

export const usePerformance = (config: PerformanceConfig = {}) => {
  const {
    enableFPSMonitoring = true,
    enableMemoryMonitoring = true,
    fpsThreshold = 30,
    memoryThreshold = 50 * 1024 * 1024 // 50MB
  } = config;

  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    isLowEnd: isLowEndDevice()
  });

  const [isPerformancePoor, setIsPerformancePoor] = useState(false);

  // FPS monitoring
  useEffect(() => {
    if (!enableFPSMonitoring) return;

    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        
        setMetrics(prev => ({ ...prev, fps }));
        setIsPerformancePoor(fps < fpsThreshold);
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(measureFPS);
    };

    animationId = requestAnimationFrame(measureFPS);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [enableFPSMonitoring, fpsThreshold]);

  // Memory monitoring
  useEffect(() => {
    if (!enableMemoryMonitoring) return;

    const measureMemory = () => {
      // @ts-ignore
      if (performance.memory) {
        // @ts-ignore
        const memoryUsage = performance.memory.usedJSHeapSize;
        
        setMetrics(prev => ({ ...prev, memoryUsage }));
        
        if (memoryUsage > memoryThreshold) {
          setIsPerformancePoor(true);
        }
      }
    };

    const interval = setInterval(measureMemory, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, [enableMemoryMonitoring, memoryThreshold]);

  // Network monitoring
  useEffect(() => {
    const networkInfo = getNetworkInfo();
    if (networkInfo) {
      setMetrics(prev => ({ 
        ...prev, 
        networkType: networkInfo.effectiveType 
      }));
    }

    // Listen for network changes
    // @ts-ignore
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection) {
      const handleNetworkChange = () => {
        const updatedNetworkInfo = getNetworkInfo();
        if (updatedNetworkInfo) {
          setMetrics(prev => ({ 
            ...prev, 
            networkType: updatedNetworkInfo.effectiveType 
          }));
        }
      };

      connection.addEventListener('change', handleNetworkChange);
      
      return () => {
        connection.removeEventListener('change', handleNetworkChange);
      };
    }
  }, []);

  // Page load time
  useEffect(() => {
    const measureLoadTime = () => {
      if (performance.getEntriesByType) {
        const navigationEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
        if (navigationEntries.length > 0) {
          const loadTime = navigationEntries[0].loadEventEnd - navigationEntries[0].navigationStart;
          setMetrics(prev => ({ ...prev, loadTime }));
        }
      }
    };

    if (document.readyState === 'complete') {
      measureLoadTime();
    } else {
      window.addEventListener('load', measureLoadTime);
      return () => window.removeEventListener('load', measureLoadTime);
    }
  }, []);

  // Performance optimization suggestions
  const getOptimizationSuggestions = useCallback(() => {
    const suggestions: string[] = [];

    if (metrics.fps < fpsThreshold) {
      suggestions.push('Consider reducing animations or using CSS transforms');
    }

    if (metrics.memoryUsage && metrics.memoryUsage > memoryThreshold) {
      suggestions.push('Memory usage is high, consider lazy loading or component cleanup');
    }

    if (metrics.networkType === 'slow-2g' || metrics.networkType === '2g') {
      suggestions.push('Slow network detected, consider reducing image quality');
    }

    if (metrics.isLowEnd) {
      suggestions.push('Low-end device detected, consider disabling heavy animations');
    }

    return suggestions;
  }, [metrics, fpsThreshold, memoryThreshold]);

  // Force garbage collection (if available)
  const forceGarbageCollection = useCallback(() => {
    // @ts-ignore
    if (window.gc) {
      // @ts-ignore
      window.gc();
    }
  }, []);

  return {
    metrics,
    isPerformancePoor,
    getOptimizationSuggestions,
    forceGarbageCollection
  };
};

// Hook for monitoring component render performance
export const useRenderPerformance = (componentName: string) => {
  const [renderTime, setRenderTime] = useState<number>(0);
  const [renderCount, setRenderCount] = useState<number>(0);

  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      setRenderTime(duration);
      setRenderCount(prev => prev + 1);
      
      if (duration > 16) { // More than one frame at 60fps
        console.warn(`Slow render detected in ${componentName}: ${duration.toFixed(2)}ms`);
      }
    };
  });

  return { renderTime, renderCount };
};

// Hook for measuring custom performance metrics
export const useCustomMetric = (metricName: string) => {
  const [value, setValue] = useState<number>(0);

  const startMeasurement = useCallback(() => {
    performance.mark(`${metricName}-start`);
  }, [metricName]);

  const endMeasurement = useCallback(() => {
    performance.mark(`${metricName}-end`);
    performance.measure(metricName, `${metricName}-start`, `${metricName}-end`);
    
    const measures = performance.getEntriesByName(metricName, 'measure');
    if (measures.length > 0) {
      const latestMeasure = measures[measures.length - 1];
      setValue(latestMeasure.duration);
    }
  }, [metricName]);

  const clearMeasurements = useCallback(() => {
    performance.clearMarks(`${metricName}-start`);
    performance.clearMarks(`${metricName}-end`);
    performance.clearMeasures(metricName);
  }, [metricName]);

  return {
    value,
    startMeasurement,
    endMeasurement,
    clearMeasurements
  };
};