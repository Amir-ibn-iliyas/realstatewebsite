import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const textRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check if it's a touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    
    // Set initial GSAP quickTo properties
    let xToDot = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3" });
    let yToDot = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3" });
    let xToRing = gsap.quickTo(ring, "x", { duration: 0.3, ease: "power3" });
    let yToRing = gsap.quickTo(ring, "y", { duration: 0.3, ease: "power3" });

    const moveCursor = (e) => {
      // Center the physical position via quickTo
      xToDot(e.clientX);
      yToDot(e.clientY);
      xToRing(e.clientX);
      yToRing(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);

    // Hide on leave, show on enter
    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };
    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    };
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Event Delegation: much more performance-friendly than individual bindings
    const onMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      if (target) {
        applyHoverState(target);
      }
    };

    const onMouseOut = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      if (target) {
        // Only reset if we are truly moving out of the interactive element, not into a child
        if (!e.relatedTarget || !target.contains(e.relatedTarget)) {
          resetState();
        }
      }
    };

    const applyHoverState = (el) => {
      const type = el.getAttribute('data-cursor') || el.tagName.toLowerCase();
      
      switch(type) {
        case 'a':
        case 'button':
        case 'hover':
          gsap.to(dot, { scale: 2.5, backgroundColor: '#C4A265', duration: 0.3, overwrite: 'auto' });
          gsap.to(ring, { scale: 0.5, borderColor: 'rgba(196,162,101,0.5)', duration: 0.3, overwrite: 'auto' });
          break;
        case 'view':
          gsap.to(dot, { scale: 7, backgroundColor: '#C4A265', duration: 0.4, ease: 'back.out(1.5)', overwrite: 'auto' });
          gsap.to(ring, { scale: 1.6, borderColor: 'rgba(255,255,255,0)', duration: 0.4, overwrite: 'auto' });
          if(textRef.current) gsap.to(textRef.current, { opacity: 1, scale: 0.14, duration: 0.3, delay: 0.1, overwrite: 'auto' });
          break;
        case 'drag':
          gsap.to(dot, { scale: 4, backgroundColor: 'transparent', border: '1px solid #fff', duration: 0.3, overwrite: 'auto' });
          gsap.to(ring, { scale: 0, duration: 0.3, overwrite: 'auto' });
          if (textRef.current) {
            textRef.current.innerText = '← →';
            gsap.to(textRef.current, { opacity: 1, scale: 0.25, duration: 0.3, overwrite: 'auto' });
          }
          break;
        default:
          resetState();
      }
    };

    const resetState = () => {
      gsap.to(dot, { scale: 1, backgroundColor: '#fff', border: 'none', duration: 0.3, overwrite: 'auto' });
      gsap.to(ring, { scale: 1, borderColor: 'rgba(255,255,255,0.3)', duration: 0.3, overwrite: 'auto' });
      if(textRef.current) {
        gsap.to(textRef.current, { opacity: 0, duration: 0.2, overwrite: 'auto', onComplete: () => {
          if(textRef.current) textRef.current.innerText = 'EXPLORE';
        }});
      }
    };

    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-9999 overflow-hidden mix-blend-difference">
      {/* DOT */}
      <div 
        ref={dotRef}
        className="absolute top-0 left-0 w-2 h-2 bg-white rounded-full flex items-center justify-center -translate-x-1/2 -translate-y-1/2 origin-center"
      >
        <span 
          ref={textRef} 
          className="opacity-0 text-charcoal font-sans font-bold tracking-[0.2em] text-[8px] whitespace-nowrap absolute"
        >
          EXPLORE
        </span>
      </div>
      
      {/* RING */}
      <div 
        ref={ringRef}
        className="absolute top-0 left-0 w-10 h-10 border-[1.5px] border-white/30 rounded-full -translate-x-1/2 -translate-y-1/2 origin-center"
      ></div>
    </div>
  );
}
