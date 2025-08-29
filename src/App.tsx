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

const SectionLoader = () => (
  <div className="flex items-center justify-center h-32">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#915EFF]"></div>
  </div>
);

const App = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }

    // Check device type
    const checkDevice = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkDevice();
    window.addEventListener('resize', checkDevice);
    
    // Set loaded state after initial render
    const timer = setTimeout(() => setIsLoaded(true), 100);
    
    return () => {
      window.removeEventListener('resize', checkDevice);
      clearTimeout(timer);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0">
        {/* Performance Monitor (Development Only) */}
        <Suspense fallback={null}>
          <PerformanceIndicator />
        </Suspense>
        
        <Suspense fallback={null}>
          <StarsCanvas />
        </Suspense>
        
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
