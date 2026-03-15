import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroImg from '../assets/hero.png';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const heroImgRef = useRef(null);
  const vignetteRef = useRef(null);
  
  // Phase DOM refs
  const p1Ref = useRef(null);
  const p2Ref = useRef(null);
  const p3Ref = useRef(null);
  const p3LineRef = useRef(null);
  const p4Ref = useRef(null);
  const p5Ref = useRef(null);
  const progressLineRef = useRef(null);
  
  const particles = Array.from({ length: 14 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let w, h;
    const resizeCanvas = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      drawCanvas(0); // initial draw
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function drawCanvas(progress) {
      // Clear
      ctx.clearRect(0, 0, w, h);

      // Phase 1 is 0 to 0.25. Normalize to 0-1 for canvas mask
      const normProgress = Math.min(progress / 0.25, 1);
      
      // If fully scrolled past phase 1, we could just clear canvas to save perf
      if (normProgress > 0.99) {
        return; 
      }

      // Draw dark overlay
      ctx.globalCompositeOperation = 'source-over';
      const opacity = 1 - Math.pow(normProgress, 2); // Accelerate fade out
      ctx.fillStyle = `rgba(10, 10, 10, ${opacity})`;
      ctx.fillRect(0, 0, w, h);

      // Punch hole with text
      ctx.globalCompositeOperation = 'destination-out';
      
      const baseSize = w > 768 ? Math.max(80, w * 0.08) : 40;
      // Exponential scale as it approaches 1
      const scale = 1 + Math.pow(normProgress * 8, 3);
      const size = baseSize * scale;
      
      ctx.font = `600 ${size}px 'Cormorant Garamond'`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'white';
      
      // Draw text
      const letterSpacing = w > 768 ? 20 * (1 + normProgress * 2) : 10;
      ctx.letterSpacing = `${letterSpacing}px`; // only works in modern browsers, graceful degredation
      ctx.fillText('LUMINA', w / 2, h / 2);
    }

    // GSAP ScrollTrigger
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;

        // 1. Update Canvas Mask
        drawCanvas(p);
        
        // 2. Parallax Image Zoom (ken burns)
        const zoom = 1 + (p * 0.2); // zooms 20% over 300vh
        gsap.set(heroImgRef.current, { scale: zoom, y: p * 100 });
        
        // 3. Vignette intensity
        const vInt = 0.3 + (Math.sin(p * Math.PI) * 0.5); // Peaks in middle
        gsap.set(vignetteRef.current, { opacity: vInt });

        // 4. Progress bar
        gsap.set(progressLineRef.current, { scaleY: p });

        // Phase 1: 0-25%
        gsap.set(p1Ref.current, { 
          opacity: p < 0.25 ? 1 - (p/0.25) : 0,
          y: p * -100 
        });

        // Phase 2: 20-36%
        const p2a = Math.max(0, (p - 0.2) / 0.16); 
        const p2Opacity = p >= 0.2 && p < 0.36 ? Math.sin(p2a * Math.PI) : 0;
        gsap.set(p2Ref.current, { opacity: p2Opacity, scale: 0.95 + (p2a * 0.1), y: (1 - p2a) * 50 });

        // Phase 3: 31-62%
        const p3a = Math.max(0, (p - 0.31) / 0.31);
        const p3Opacity = p >= 0.31 && p < 0.62 ? Math.sin(p3a * Math.PI) : 0;
        gsap.set(p3Ref.current, { opacity: p3Opacity, y: (1 - p3a) * -40 });
        gsap.set(p3LineRef.current, { width: p >= 0.31 && p < 0.62 ? `${(Math.min(1, p3a * 2)) * 100}px` : 0 });

        // Phase 4: 58-76%
        const p4a = Math.max(0, (p - 0.58) / 0.18);
        const p4Opacity = p >= 0.58 && p < 0.76 ? Math.sin(p4a * Math.PI) : 0;
        gsap.set(p4Ref.current, { opacity: p4Opacity, scale: 0.9 + (p4a * 0.2) });

        // Phase 5: 80-100%
        const p5a = Math.max(0, (p - 0.8) / 0.2);
        const p5Opacity = p >= 0.8 ? p5a : 0;
        gsap.set(p5Ref.current, { opacity: p5Opacity, scale: 0.9 + (p5a * 0.1), y: (1 - p5a) * 30 });
      }
    });

    // Mouse Parallax Effect on Hero Image
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 32; // ±16px
      const y = (e.clientY / window.innerHeight - 0.5) * 20; // ±10px
      gsap.to(heroImgRef.current, { x, y, duration: 1, ease: 'power2.out', overwrite: 'auto' });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      st.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] bg-[#0a0a0a]">
      {/* Sticky Checkpoint */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex items-center justify-center">
        
        {/* Parallax Image */}
        <div className="absolute inset-0 z-0">
           <img 
            ref={heroImgRef}
            src={heroImg} 
            alt="Luxury Skyscraper at Golden Hour" 
            className="w-full h-full object-cover object-center scale-105 will-change-transform"
           />
           {/* Film Grain overlay */}
           <div className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none">
             <svg width="100%" height="100%">
               <filter id="noise">
                 <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
               </filter>
               <rect width="100%" height="100%" filter="url(#noise)" />
             </svg>
           </div>
        </div>

        {/* Decorative Particles */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden mix-blend-screen">
          {particles.map((_, i) => (
            <div 
              key={i}
              className="absolute w-[3px] h-[3px] rounded-full bg-gold/60 hidden md:block"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${80 + Math.random() * 40}%`,
                animation: `drift ${5 + Math.random() * 10}s linear infinite`,
                animationDelay: `-${Math.random() * 5}s`,
                opacity: 0,
                boxShadow: '0 0 10px 2px rgba(196,162,101,0.4)'
              }}
            />
          ))}
        </div>

        {/* Dynamic Vignette */}
        <div 
          ref={vignetteRef}
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, transparent 30%, #0a0a0a 100%)',
            opacity: 0.3
          }}
        />

        {/* Canvas text mask */}
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 z-20 pointer-events-none"
        />

        {/* Typography Phases Container */}
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none text-center px-4">
          
          {/* Phase 1 */}
          <div ref={p1Ref} className="absolute mt-32 text-white/70 font-sans tracking-[0.3em] uppercase text-xs sm:text-sm">
            Where Vision Becomes Reality
          </div>

          {/* Phase 2 */}
          <div ref={p2Ref} className="absolute flex flex-col items-center opacity-0 -translate-y-10">
             <span className="text-white/40 tracking-widest font-sans text-xs mb-4 uppercase shadow-black drop-shadow-lg">— Chapter I</span>
             <h2 className="font-serif text-[clamp(40px,6vw,90px)] font-light leading-none text-white drop-shadow-2xl">Building</h2>
             <h2 className="font-serif text-[clamp(42px,6vw,92px)] italic leading-none bg-gradient-to-r from-gold via-[#e6cf99] to-gold bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(196,162,101,0.5)]">Tomorrow</h2>
          </div>

          {/* Phase 3 */}
          <div ref={p3Ref} className="absolute flex flex-col items-center opacity-0">
             <div ref={p3LineRef} className="h-[1px] bg-gold mb-8 shadow-[0_0_10px_rgba(196,162,101,0.8)]" style={{ width: 0 }}></div>
             <p className="font-serif italic text-[clamp(24px,4vw,56px)] max-w-2xl text-white/90 drop-shadow-2xl leading-tight">
               Crafted with Heritage,<br/>Built with Innovation
             </p>
          </div>

          {/* Phase 4 */}
          <div ref={p4Ref} className="absolute flex flex-col items-center opacity-0 scale-90">
             <span className="font-sans text-white/50 tracking-[0.2em] uppercase text-sm mb-2">The Pinnacle</span>
             <h2 className="font-serif text-[clamp(48px,8vw,120px)] text-white font-light drop-shadow-2xl leading-none">Your Dream Home</h2>
             <h2 className="font-serif text-[clamp(52px,8vw,124px)] italic text-gold drop-shadow-[0_0_30px_rgba(196,162,101,0.4)] leading-none">Awaits</h2>
          </div>

          {/* Phase 5 (CTA) */}
          <div ref={p5Ref} className="absolute flex flex-col items-center opacity-0 scale-90 pointer-events-auto">
             <button 
                data-cursor="hover"
                className="group relative overflow-hidden bg-[#0a0a0a]/80 backdrop-blur-md border border-gold/50 text-white px-10 py-5 rounded-full uppercase tracking-[0.2em] text-xs font-bold hover:bg-gold hover:text-[#0a0a0a] transition-all duration-500 hover:shadow-[0_0_40px_rgba(196,162,101,0.5)]"
             >
                <div className="relative z-10 flex items-center gap-3">
                  Discover Projects
                </div>
                {/* Embedded clip-path hover animation via pseudo is handled in global css usually, but we keep it simple here */}
             </button>
          </div>
        </div>

        {/* Global Progress Indicator (Vertical line) */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-[2px] h-32 bg-white/10 hidden md:block z-40">
           <div 
             ref={progressLineRef}
             className="w-full bg-gold origin-top"
             style={{ transform: 'scaleY(0)' }}
           />
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-40 opacity-50 mix-blend-difference">
          <span className="text-[10px] tracking-[0.3em] font-sans text-white uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>

      </div>

      {/* Internal CSS for particles since it's a one-off keyframe */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes drift {
          0% { transform: translateY(0) scale(1.5); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-70vh) scale(0.5); opacity: 0; }
        }
      `}} />
    </section>
  );
}
