import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phrase, setPhrase] = useState('Building Dreams');
  const [showSlowHint, setShowSlowHint] = useState(false);
  const containerRef = useRef(null);
  const stripsRef = useRef([]);
  const textRef = useRef(null);
  const bottomLineRef = useRef(null);

  useEffect(() => {
    let currentProgress = 0;
    let completed = false;
    
    // Safety timeout
    const safetyTimeout = setTimeout(() => {
      if (!completed) finishLoading();
    }, 12000);

    // Slow connection hint
    const slowHintTimeout = setTimeout(() => {
      if (!completed && currentProgress < 100) setShowSlowHint(true);
    }, 5000);

    // Simulated weighted but smooth progress
    // Realistic implementation would tie into document.readyState and image loaded promises
    const interval = setInterval(() => {
      currentProgress += Math.random() * 2.5; // slow steady progress
      if (currentProgress > 99) {
        currentProgress = 100;
      }
      setProgress(Math.floor(currentProgress));

      // Update phrasing
      if (currentProgress >= 0 && currentProgress < 40) {
        setPhrase('Building Dreams');
      } else if (currentProgress >= 40 && currentProgress < 80) {
        setPhrase('Crafting Excellence');
      } else if (currentProgress >= 80) {
        setPhrase('LUMINA ESTATES');
      }

      // Update bottom line
      if (bottomLineRef.current) {
        gsap.to(bottomLineRef.current, {
          scaleX: currentProgress / 100,
          duration: 0.2,
          ease: 'power1.out'
        });
      }

      // Ensure min display time of 3s before triggering out (3000ms / 30ms ~ 100 frames)
      // Actually we'll just check if time elapsed > 3s AND progress === 100
    }, 30);

    // Text reveal animation when phrase changes
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }

    const minTime = Date.now() + 3000;

    const finishLoading = () => {
      if (completed) return;
      completed = true;
      clearInterval(interval);
      clearTimeout(safetyTimeout);
      clearTimeout(slowHintTimeout);

      // Make sure progress shows 100
      setProgress(100);
      gsap.to(bottomLineRef.current, { scaleX: 1, duration: 0.3 });

      // Exit Animation
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        }
      });

      // Fade out textual elements
      tl.to('.preloader-content', {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.inOut'
      }, "+=0.2");

      // Strip curtain reveal
      tl.to(stripsRef.current, {
        xPercent: (i) => (i % 2 === 0 ? -100 : 100),
        duration: 1.2,
        ease: 'expo.inOut',
        stagger: 0.04
      }, "<0.2");
      
      tl.set(containerRef.current, { display: 'none' });
    };

    const checkComplete = setInterval(() => {
      if (currentProgress >= 100 && Date.now() >= minTime) {
        finishLoading();
        clearInterval(checkComplete);
      }
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(checkComplete);
      clearTimeout(safetyTimeout);
      clearTimeout(slowHintTimeout);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-transparent"
    >
      {/* 5 Strips Background */}
      <div className="absolute inset-0 flex flex-col pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            ref={(el) => (stripsRef.current[i] = el)}
            className="flex-1 w-full bg-[#0a0a0a] border-b border-white/5 last:border-0"
            style={{ willChange: 'transform' }}
          ></div>
        ))}
      </div>

      {/* Main Content */}
      <div className="preloader-content relative z-10 flex flex-col items-center">
        {/* Giant Number */}
        <div 
          className="font-serif text-white/5"
          style={{ 
            fontSize: 'clamp(64px, 12vw, 140px)',
            fontWeight: 200,
            lineHeight: 1
          }}
        >
          {String(progress).padStart(3, '0')}
        </div>

        {/* Phrases with mask reveal */}
        <div className="h-8 overflow-hidden mt-4">
          <div ref={textRef} className="text-gold tracking-[0.2em] uppercase text-sm font-sans drop-shadow-[0_0_10px_rgba(196,162,101,0.3)]">
            {phrase}
          </div>
        </div>

        {/* Slow Hint */}
        {showSlowHint && (
          <div className="absolute -bottom-16 text-xs text-white/30 tracking-widest font-sans animate-pulse">
            Loading your experience...
          </div>
        )}
      </div>

      {/* Bottom Progress Line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10 z-10 origin-left">
        <div 
          ref={bottomLineRef}
          className="h-full w-full bg-gradient-to-r from-gold to-navy origin-left scale-x-0"
        />
      </div>
    </div>
  );
}
