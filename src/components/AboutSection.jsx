import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutImg from '../assets/about.png';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const textContainerRef = useRef(null);
  const lineRef = useRef(null);
  const imageRef = useRef(null);
  
  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);

  useEffect(() => {
    // Text Stagger Reveal
    const textEls = textContainerRef.current.children;
    gsap.fromTo(textEls, 
      { y: 60, opacity: 0 },
      {
        y: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.15, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Accent Line
    gsap.fromTo(lineRef.current,
      { width: 0 },
      { 
        width: 60, 
        duration: 0.8, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );

    // Image Clip-path Curtain Reveal
    gsap.fromTo(imageRef.current,
      { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
      {
        clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
        duration: 1.5,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 85%',
        }
      }
    );

    // Sub-Image Parallax
    gsap.fromTo(imageRef.current.querySelector('img'),
      { scale: 1.2, y: 50 },
      { 
        scale: 1, 
        y: 0, 
        duration: 2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 85%',
          scrub: 1
        }
      }
    );

    // Counters
    const startCounter = (ref, target) => {
      let obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.5,
        ease: 'expo.out',
        onUpdate: () => {
          if (ref.current) ref.current.innerText = Math.floor(obj.val) + '+';
        },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 90%',
          once: true
        }
      });
    };

    startCounter(stat1Ref, 25);
    startCounter(stat2Ref, 500);
    startCounter(stat3Ref, 50);

    // Cleanup
    const killTriggers = ScrollTrigger.getAll().filter(t => t.vars.trigger === sectionRef.current || t.vars.trigger === imageRef.current || t.vars.trigger === stat1Ref.current);
    return () => killTriggers.forEach(t => t.kill());
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative z-10 bg-[#0a0a0a] w-full min-h-screen pt-16 pb-10 px-6 lg:px-16 overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left: Text */}
        <div className="flex flex-col justify-center max-w-xl">
          <div ref={lineRef} className="h-1 bg-gradient-to-r from-gold to-[#e6cf99] mb-8" />
          
          <div ref={textContainerRef} className="flex flex-col gap-6 text-white/80">
            <h2 className="font-serif text-[clamp(40px,5vw,64px)] font-light leading-tight text-white m-0">
              Forging the Next Era of <span className="text-gold italic">Luxury Living</span>
            </h2>
            <p className="font-sans font-light text-[15px] leading-[1.8] text-white/60">
              For over two decades, Lumina Estates has stood at the intersection of architectural brilliance and lifestyle innovation. We don't just build structures; we curate living experiences that echo sophistication.
            </p>
            <p className="font-sans font-light text-[15px] leading-[1.8] text-white/60">
              Our award-winning portfolio spans continents—from sky-piercing modern penthouses to serene waterfront mansons—each crafted with relentless precision, sustainable materials, and an uncompromising dedication to perfection.
            </p>
            
            <div className="mt-8">
              <button data-cursor="hover" className="group relative overflow-hidden bg-transparent border border-white/20 text-white px-8 py-3 rounded-full uppercase tracking-widest text-xs font-bold hover:border-gold hover:text-gold transition-colors duration-500">
                Discover Our Story
              </button>
            </div>
          </div>
        </div>

        {/* Right: Image & Stats */}
        <div className="relative flex flex-col gap-12 lg:pl-12">
          {/* Main Image */}
          <div 
            ref={imageRef} 
            className="w-full h-[60vh] lg:h-[70vh] relative overflow-hidden flex items-center justify-center bg-white/5 rounded-sm"
          >
            <div className="absolute inset-0 bg-[#0A1628]/20 mix-blend-multiply z-10" />
            <img 
              src={aboutImg} 
              alt="Construction Crane Silhouette" 
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Statistics Row */}
          <div className="grid grid-cols-3 gap-4 lg:gap-8 divide-x divide-white/10">
            {/* Stat 1 */}
            <div className="flex flex-col pl-0 lg:pl-4 first:pl-0">
              <span ref={stat1Ref} className="font-serif text-3xl lg:text-5xl text-gold font-light">0</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 mt-2">Years of Excellence</span>
            </div>
            {/* Stat 2 */}
            <div className="flex flex-col pl-4 lg:pl-8">
              <span ref={stat2Ref} className="font-serif text-3xl lg:text-5xl text-gold font-light">0</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 mt-2">Projects Completed</span>
            </div>
            {/* Stat 3 */}
            <div className="flex flex-col pl-4 lg:pl-8">
              <span ref={stat3Ref} className="font-serif text-3xl lg:text-5xl text-gold font-light">0</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 mt-2">Global Awards</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
