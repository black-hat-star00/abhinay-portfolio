
import { BrowserRouter } from "react-router-dom";
import { Suspense, lazy, useEffect, useState } from "react";
import { config } from "./constants/config";

// Lazy load components for better performance
const About = lazy(() => import("./components/sections/About"));
const Contact = lazy(() => import("./components/sections/Contact"));
const Hero = lazy(() => import("./components/sections/Hero"));
const Navbar = lazy(() => import("./components/layout/Navbar"));
const Tech = lazy(() => import("./components/sections/Tech"));
const Works = lazy(() => import("./components/sections/Works"));
const Certificates = lazy(() => import("./components/sections/Certificates"));
const StarsCanvas = lazy(() => import("./components/canvas/Stars"));
const SparkleCursor = lazy(() => import("./components/layout/SparkleCursor"));
const PerformanceIndicator = lazy(() => import("./components/atoms/PerformanceIndicator"));

// Simple loading component
const SectionLoader = () => (
  <div className="flex items-center justify-center h-32">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#915EFF]"></div>
  </div>
);

const App = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSafeToRender, setIsSafeToRender] = useState(false);

  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }

    // Check device type and safety
    const checkDevice = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      
      // Shorter delay for better user experience
      setTimeout(() => setIsSafeToRender(true), 300);
    };
    
    checkDevice();
    window.addEventListener('resize', checkDevice);
    
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Don't render anything until it's safe
  if (!isSafeToRender) {
    return (
      <div className="bg-primary h-screen w-full flex items-center justify-center">
        <div className="text-center text-white">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#915EFF] to-[#4C1D95] flex items-center justify-center animate-pulse">
            <span className="text-2xl">🚀</span>
          </div>
          <p className="text-lg font-semibold">Loading Portfolio...</p>
          <p className="text-sm text-gray-300 mt-2">Optimizing for your device</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0">
        {/* Performance Monitor (Development Only) */}
        <Suspense fallback={null}>
          <PerformanceIndicator />
        </Suspense>
        
        {/* Stars background - only on larger screens */}
        {!isMobile && (
          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
        )}
        
        <Suspense fallback={null}>
          <SparkleCursor />
        </Suspense>
        
        <div className="bg-hero-pattern hero-bg relative bg-cover bg-center bg-no-repeat">
          <Suspense fallback={<SectionLoader />}>
            <Navbar />
          </Suspense>
          
          <Suspense fallback={<SectionLoader />}>
            <Hero />
          </Suspense>
          
          <div className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-40" />
        </div>
        
        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Tech />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Works />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Certificates />
        </Suspense>
        
        <div className="relative z-0">
          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
