import { useEffect, useState } from 'react';

interface PerformanceMetrics {
  fps: number;
  memoryUsage?: number;
  loadTime: number;
  isLowEndDevice: boolean;
}

export const usePerformance = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    loadTime: 0,
    isLowEndDevice: false
  });

  useEffect(() => {
    // Check if device is low-end
    const checkDeviceCapabilities = () => {
      const isLowEnd = 
        navigator.hardwareConcurrency <= 4 || 
        (navigator as any).deviceMemory <= 4 ||
        window.innerWidth <= 480;
      
      return isLowEnd;
    };

    // Measure initial load time
    const measureLoadTime = () => {
      if (performance && performance.timing) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        return loadTime;
      }
      return 0;
    };

    // FPS monitoring
    let frameCount = 0;
    let lastTime = performance.now();
    
    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setMetrics(prev => ({ ...prev, fps }));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measureFPS);
    };

    // Memory usage monitoring (if available)
    const checkMemoryUsage = () => {
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        const usageMB = Math.round(memory.usedJSHeapSize / 1024 / 1024);
        setMetrics(prev => ({ ...prev, memoryUsage: usageMB }));
      }
    };

    // Initialize performance monitoring
    const isLowEnd = checkDeviceCapabilities();
    const loadTime = measureLoadTime();
    
    setMetrics({
      fps: 60,
      loadTime,
      isLowEndDevice: isLowEnd
    });

    // Start FPS monitoring
    requestAnimationFrame(measureFPS);

    // Check memory usage periodically
    const memoryInterval = setInterval(checkMemoryUsage, 5000);

    // Performance recommendations
    if (isLowEnd) {
      console.log('🚀 Performance: Low-end device detected. Optimizations applied.');
    }

    return () => {
      clearInterval(memoryInterval);
    };
  }, []);

  // Performance optimization suggestions
  const getOptimizationTips = () => {
    const tips = [];
    
    if (metrics.fps < 30) {
      tips.push('Consider reducing 3D model complexity');
    }
    
    if (metrics.isLowEndDevice) {
      tips.push('Stars background disabled for better performance');
      tips.push('Reduced animation complexity');
    }
    
    if (metrics.loadTime > 5000) {
      tips.push('Consider optimizing 3D model file sizes');
    }
    
    return tips;
  };

  return {
    metrics,
    getOptimizationTips,
    isLowEndDevice: metrics.isLowEndDevice
  };
};
