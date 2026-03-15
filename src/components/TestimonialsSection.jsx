import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Working with Lumina Estates was a revelation in luxury development. Their attention to detail and commitment to sustainable architecture is unparalleled in the industry.",
    name: "Alexander Vance",
    project: "The Zenith Tower",
    rating: 5
  },
  {
    id: 2,
    quote: "Our waterfront mansion exceeded every expectation. The team masterfully blended innovative smart home technology with timeless, elegant design.",
    name: "Sophia Rossi",
    project: "Echo Mansion",
    rating: 5
  },
  {
    id: 3,
    quote: "From blueprint to final handover, the absolute professionalism and visionary approach made our luxury resort project a resounding global success.",
    name: "Hiroshi Tanaka",
    project: "Azure Resort",
    rating: 5
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const textRef = useRef(null);
  const authorRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      // Animate out
      gsap.to([textRef.current, authorRef.current], {
        opacity: 0,
        x: -30,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.in',
        onComplete: () => {
          // Change state
          setCurrentIndex((prev) => (prev + 1) % testimonials.length);
          
          // Reset position for animate in
          gsap.set([textRef.current, authorRef.current], { x: 30 });
          
          // Animate in
          gsap.to([textRef.current, authorRef.current], {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out'
          });
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section className="relative bg-[#0a0a0a] min-h-[60vh] flex flex-col justify-center py-4 px-6 lg:px-16 overflow-hidden border-t border-white/5">
      
      {/* Decorative large quotation mark */}
      <div className="absolute top-10 left-10 md:top-20 md:left-24 font-serif text-[clamp(120px,25vw,300px)] leading-none text-gold/5 select-none pointer-events-none">
        "
      </div>

      <div className="max-w-4xl mx-auto relative z-10 w-full flex flex-col items-center text-center gap-12">
        <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-sans">Client Voices</span>
        
        {/* Quote Content */}
        <div className="min-h-[150px] md:min-h-[120px] flex items-center">
          <p 
            ref={textRef}
            className="font-serif italic text-white/90 text-[clamp(20px,3vw,36px)] leading-[1.4]"
          >
            "{current.quote}"
          </p>
        </div>

        {/* Author & Project */}
        <div 
          ref={authorRef}
          className="flex flex-col items-center gap-4"
        >
          {/* Stars */}
          <div className="flex gap-1">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} size={14} className="fill-gold text-gold" />
            ))}
          </div>
          
          <div className="flex flex-col gap-1">
            <span className="text-white font-sans tracking-widest uppercase text-xs font-bold">{current.name}</span>
            <span className="text-white/40 font-sans tracking-widest uppercase text-[10px]">{current.project}</span>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex gap-3 mt-4">
          {testimonials.map((_, i) => (
            <button 
              key={i}
              className={`h-[2px] transition-all duration-500 rounded-full ${i === currentIndex ? 'w-8 bg-gold' : 'w-4 bg-white/20'}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
