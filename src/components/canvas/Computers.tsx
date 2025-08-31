import React, { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../layout/Loader";

type DeviceType = "mobile" | "tablet" | "laptop" | "desktop";

const Computers: React.FC<{ deviceType: DeviceType }> = ({ deviceType }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");

  const { scale, position } = useMemo(() => {
    switch (deviceType) {
      case "mobile":
        return { scale: 0.67, position: [0, -3.3, -2.2] as [number, number, number] };
      case "tablet":
        return { scale: 0.72, position: [0, -3.1, -1.9] as [number, number, number] };
      case "laptop":
        return { scale: 0.73, position: [0, -3.0, -1.7] as [number, number, number] };
      case "desktop":
      default:
        return { scale: 0.75, position: [0, -2.9, -1.5] as [number, number, number] };
    }
  }, [deviceType]);

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={deviceType === "mobile" ? 256 : 512}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={scale}
        position={position}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [deviceType, setDeviceType] = useState<DeviceType>("desktop");
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getDeviceType = (width: number): DeviceType => {
    if (width <= 640) return "mobile";
    if (width <= 1024) return "tablet";
    if (width <= 1440) return "laptop";
    return "desktop";
  };

  useEffect(() => {
    const updateType = () => setDeviceType(getDeviceType(window.innerWidth));
    updateType();
    window.addEventListener("resize", updateType);
    return () => window.removeEventListener("resize", updateType);
  }, []);

  // Optimize DPR based on device performance
  const getOptimizedDPR = (): [number, number] | number => {
    if (deviceType === "mobile") return 1;
    if (deviceType === "tablet") return [1, 1.5];
    return [1, 2];
  };

  // Error boundary for 3D rendering
  if (hasError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/50">
        <div className="text-center text-white">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#915EFF] to-[#4C1D95] flex items-center justify-center">
            <span className="text-3xl">💻</span>
          </div>
          <p className="text-lg font-semibold">3D Model</p>
          <p className="text-sm text-gray-300">Tap to refresh</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Canvas
        frameloop="demand"
        shadows={deviceType !== "mobile"}
        dpr={getOptimizedDPR()}
        camera={{ 
          position: [20, 3, 5], 
          fov: deviceType === "mobile" ? 30 : deviceType === "tablet" ? 28 : 25 
        }}
        gl={{ 
          preserveDrawingBuffer: true,
          antialias: deviceType !== "mobile",
          powerPreference: deviceType === "mobile" ? "default" : "high-performance",
          failIfMajorPerformanceCaveat: false,
          stencil: false,
          depth: true
        }}
        onCreated={() => setIsLoading(false)}
        onError={() => setHasError(true)}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={deviceType === "mobile" ? 2.0 : deviceType === "tablet" ? 3.0 : 4.0}
          />
          <Computers deviceType={deviceType} />
        </Suspense>
        <Preload all />
      </Canvas>
      
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <div className="text-center text-white">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full border-4 border-[#915EFF] border-t-transparent animate-spin"></div>
            <p className="text-sm">Loading 3D Model...</p>
          </div>
        </div>
      )}
    </>
  );
};

export default ComputersCanvas;
