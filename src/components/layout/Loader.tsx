import { Html, useProgress } from "@react-three/drei";
import { useState, useEffect } from "react";

const Loader = () => {
  const { progress } = useProgress();
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // Show fallback if loading takes too long
    const timer = setTimeout(() => {
      setShowFallback(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showFallback) {
    return (
      <Html center>
        <div className="canvas-load text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#915EFF] mx-auto mb-2"></div>
          <p className="text-sm text-gray-300">Loading 3D Model...</p>
          <p className="text-xs text-gray-500 mt-1">This may take a moment</p>
        </div>
      </Html>
    );
  }

  return (
    <Html center>
      <div className="canvas-load text-center">
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>
          <div 
            className="absolute inset-0 rounded-full border-4 border-[#915EFF] border-t-transparent"
            style={{
              transform: `rotate(${progress * 3.6}deg)`,
              transition: 'transform 0.3s ease'
            }}
          ></div>
        </div>
        <p className="text-sm text-gray-300 mt-2">{progress.toFixed(0)}%</p>
      </div>
    </Html>
  );
};

export default Loader;
