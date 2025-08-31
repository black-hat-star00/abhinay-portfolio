import React, { useState } from 'react';
import { usePerformance } from '../../hooks/usePerformance';

const PerformanceIndicator: React.FC = () => {
  const { metrics, getOptimizationTips, isLowEndDevice } = usePerformance();
  const [isVisible, setIsVisible] = useState(false);

  // Only show in development mode
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
    return null;
  }

  const tips = getOptimizationTips();

  return (
    <>
      {/* Performance toggle button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="fixed top-4 right-4 z-50 bg-[#915EFF] text-white px-3 py-1 rounded-md text-xs opacity-70 hover:opacity-100 transition-opacity"
        title="Toggle Performance Monitor"
      >
        {isLowEndDevice ? '📱' : '💻'} Perf
      </button>

      {/* Performance panel */}
      {isVisible && (
        <div className="fixed top-16 right-4 z-50 bg-black/90 text-white p-4 rounded-lg text-xs max-w-64">
          <h3 className="font-bold mb-2 text-[#915EFF]">Performance Monitor</h3>
          
          <div className="space-y-1 mb-3">
            <div>FPS: <span className={metrics.fps < 30 ? 'text-red-400' : 'text-green-400'}>{metrics.fps}</span></div>
            <div>Load Time: <span className="text-blue-400">{metrics.loadTime}ms</span></div>
            {metrics.memoryUsage && (
              <div>Memory: <span className="text-yellow-400">{metrics.memoryUsage}MB</span></div>
            )}
            <div>Device: <span className={isLowEndDevice ? 'text-orange-400' : 'text-green-400'}>
              {isLowEndDevice ? 'Low-end' : 'High-end'}
            </span></div>
          </div>

          {tips.length > 0 && (
            <div className="border-t border-gray-600 pt-2">
              <div className="text-[#915EFF] font-semibold mb-1">Tips:</div>
              <ul className="space-y-1 text-gray-300">
                {tips.map((tip, index) => (
                  <li key={index} className="text-xs">• {tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default PerformanceIndicator;
