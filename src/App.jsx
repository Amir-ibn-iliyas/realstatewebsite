import { ReactLenis, useLenis } from 'lenis/react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Suspense, lazy, useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import ScrollToTop from './components/ScrollToTop'
import './App.css'

gsap.registerPlugin(ScrollTrigger);

const Home = lazy(() => import('./pages/Home.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function PageTransition({ children }) {
  const location = useLocation();
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!wrapperRef.current) return;
    
    gsap.fromTo(wrapperRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }, [location]);

  return <div ref={wrapperRef}>{children}</div>;
}

function App() {
  const [loading, setLoading] = useState(true);
  const lenis = useLenis();

  // Unified Scroll Sync
  useEffect(() => {
    if (!lenis) return;
    
    // Add ticker for Lenis
    const ticker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    
    // Sync ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.off('scroll', ScrollTrigger.update);
    };
  }, [lenis]);

  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-charcoal text-white flex items-center justify-center">Loading...</div>}>
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </BrowserRouter>
    </ReactLenis>
  )
}

export default App
