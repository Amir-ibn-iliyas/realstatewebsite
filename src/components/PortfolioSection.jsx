import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

import portVilla from '../assets/port_villa.png';
import portPenthouse from '../assets/port_penthouse.png';
import portTower from '../assets/port_tower.png';
import portMansion from '../assets/port_mansion.png';
import portResort from '../assets/port_resort.png';
import portSmart from '../assets/port_smart.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: 'The Zenith', location: 'Dubai, UAE', type: 'Tower', img: portTower },
  { id: 2, title: 'Aura Villas', location: 'Malibu, USA', type: 'Villa', img: portVilla },
  { id: 3, title: 'Skyline Penthouse', location: 'New York, USA', type: 'Penthouse', img: portPenthouse },
  { id: 4, title: 'Azure Resort', location: 'Maldives', type: 'Resort', img: portResort },
  { id: 5, title: 'Echo Mansion', location: 'Lake Como, IT', type: 'Mansion', img: portMansion },
  { id: 6, title: 'Nova Hub', location: 'Tokyo, JP', type: 'Smart', img: portSmart },
];

const categories = ['All', 'Tower', 'Villa', 'Penthouse', 'Resort', 'Mansion', 'Smart'];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const cardsRef = useRef([]);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.type === activeCategory);

  const setCardRef = (el, idx) => {
    if (el) cardsRef.current[idx] = el;
  };

  useLayoutEffect(() => {
    const container = scrollContainerRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    cardsRef.current = cardsRef.current.slice(0, filteredProjects.length);

    const initScrollAnimation = () => {
      const horizontalDist = container.scrollWidth - window.innerWidth;

      if (horizontalDist <= 0) {
        // Not enough content to need horizontal scroll
        section.style.height = '100vh';
        gsap.set(container, { x: 0 });
        gsap.set(cardsRef.current, { opacity: 1, y: 0 });
        return;
      }

      // KEY: Make the section tall enough so native scroll covers the horizontal distance.
      // The sticky inner div stays fixed at the top naturally — no GSAP pin needed.
      section.style.height = `${window.innerHeight + horizontalDist}px`;

      const ctx = gsap.context(() => {
        // Reveal cards
        gsap.set(cardsRef.current, { opacity: 1, y: 0 });

        // Horizontal scroll animation — NO pin: true
        gsap.to(container, {
          x: -horizontalDist,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true, // Direct 1:1 mapping, no lag
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              // Recalculate section height on refresh
              const newDist = container.scrollWidth - window.innerWidth;
              if (newDist > 0) {
                section.style.height = `${window.innerHeight + newDist}px`;
              }
            }
          },
        });
      }, sectionRef);

      return ctx;
    };

    // Wait for images before calculating widths
    const images = Array.from(container.querySelectorAll('img'));
    let loaded = 0;
    let ctx;

    const onImageReady = () => {
      loaded++;
      if (loaded >= images.length) {
        ctx = initScrollAnimation();
        ScrollTrigger.refresh();
      }
    };

    if (images.length === 0) {
      ctx = initScrollAnimation();
      ScrollTrigger.refresh();
    } else {
      images.forEach(img => {
        if (img.complete) onImageReady();
        else {
          img.addEventListener('load', onImageReady, { once: true });
          img.addEventListener('error', onImageReady, { once: true });
        }
      });
    }

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      if (ctx) ctx.revert();
      section.style.height = '';
      window.removeEventListener('resize', handleResize);
    };
  }, [filteredProjects, activeCategory]);

  return (
    <section 
      id="projects" 
      ref={sectionRef} 
      className="relative bg-[#0a0a0a] w-full z-10"
    >
      {/* Sticky wrapper — CSS handles the "pinning", NOT GSAP */}
      <div 
        ref={stickyRef}
        className="sticky top-0 h-screen flex flex-col justify-center py-12 overflow-hidden"
      >
        <div className="px-6 lg:px-16 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 z-20 relative">
          <div className="flex flex-col gap-2">
            <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-sans">Our Works</span>
            <h2 className="text-white font-serif text-[clamp(40px,6vw,72px)] leading-none font-light">
              Selected <span className="italic text-white/50">Projects</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 md:gap-4 max-w-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-gradient-to-r from-gold to-[#e6cf99] text-[#0a0a0a] shadow-[0_0_15px_rgba(196,162,101,0.3)]' 
                    : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full flex items-center" data-cursor="drag">
          <div 
            ref={scrollContainerRef}
            className="flex h-full gap-8 md:gap-12 pl-6 lg:pl-16 pr-1 lg:pr-16 items-center will-change-transform"
          >
            {filteredProjects.map((project, idx) => (
              <div 
                key={project.id}
                ref={(el) => setCardRef(el, idx)}
                data-cursor="view"
                className="group relative w-[75vw] md:w-[45vw] lg:w-[35vw] h-[55vh] shrink-0 overflow-hidden cursor-none"
              >
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-white/60 font-sans text-xs uppercase tracking-widest">{project.location}</span>
                      <h3 className="text-white font-serif text-3xl md:text-4xl">{project.title}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md md:hidden">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <span className="w-fit border border-gold/50 text-gold px-3 py-1 rounded-full text-[9px] tracking-widest uppercase bg-[#0a0a0a]/50">
                    {project.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
