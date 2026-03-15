import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import logoUrl from '../assets/logo.png';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '#projects', label: 'Projects' },
  { path: '#about', label: 'About' },
  { path: '#contact', label: 'Contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const overlayRef = useRef(null);
  const linksRef = useRef([]);
  const lenis = useLenis();
  const navigate = useNavigate();
  const location = useLocation();

  let lastScrollY = window.scrollY;

  const handleNavClick = (e, path) => {
    e.preventDefault();
    setMenuOpen(false);

    if (path.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate('/');
        // Wait for navigation before scrolling
        setTimeout(() => {
          lenis?.scrollTo(path, { offset: 0, duration: 1.5 });
        }, 100);
      } else {
        lenis?.scrollTo(path, { offset: 0, duration: 1.5 });
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) return;
      const currentScrollY = window.scrollY;
      
      // bg color change
      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Auto-hide logic GSAP
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // scrolling down
        gsap.to(navRef.current, { y: -100, duration: 0.4, ease: 'power2.out' });
      } else {
        // scrolling up
        gsap.to(navRef.current, { y: 0, duration: 0.4, ease: 'power2.out' });
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    const validLinks = linksRef.current.filter(Boolean);
    
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      // Animate overlay in
      gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' });
      gsap.fromTo(validLinks, 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.2, overwrite: 'auto' }
      );
    } else {
      document.body.style.overflow = '';
      // Animate out
      gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.4, ease: 'power2.in' });
      // Reset links for next time
      gsap.set(validLinks, { opacity: 0, y: 40 });
    }
  }, [menuOpen]);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[92vw] max-w-[1200px] rounded-full transition-colors duration-500 ease-out border border-white/5 ${
          scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-xl shadow-lg shadow-black/50' : 'bg-white/4 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <NavLink to="/" className="flex flex-col items-center group overflow-hidden" data-cursor="hover">
            <span className="font-serif text-xl tracking-[0.1em] text-white flex items-center gap-2">
               <img src={logoUrl} alt="Lumina Estates Logo" className="h-6 w-auto drop-shadow-md brightness-150" />
               Lumina Estates
            </span>
          </NavLink>

          <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
            {navLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className={`px-5 py-2 rounded-full text-[13px] uppercase tracking-wider transition-all duration-300 relative font-sans ${
                  (item.path.startsWith('#') && location.hash === item.path) || (location.pathname === item.path)
                    ? 'text-gold bg-white/15' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA / Right Actions */}
          <div className="hidden md:flex gap-4 items-center">
            <button 
              className="text-[12px] uppercase tracking-widest text-[#0a0a0a] bg-gradient-to-tr from-gold to-[#e6cf99] px-6 py-2.5 rounded-full font-bold hover:shadow-[0_0_20px_rgba(196,162,101,0.4)] transition-shadow duration-300"
              data-cursor="hover"
            >
              Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden relative z-[101] text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 z-99 bg-[#0a0a0a]/98 backdrop-blur-2xl invisible opacity-0 flex flex-col justify-start pt-32 px-10 overflow-y-auto"
      >
        <div className="flex flex-col gap-8">
          {navLinks.map((item, idx) => (
            <div key={item.label} className="overflow-hidden">
               <a
                ref={(el) => (linksRef.current[idx] = el)}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className="inline-block font-serif text-[clamp(40px,8vw,64px)] text-white/95 hover:text-gold transition-colors duration-300"
              >
                {item.label}
              </a>
            </div>
          ))}
          
          <div className="mt-8 overflow-hidden">
            <button 
              ref={(el) => (linksRef.current[navLinks.length] = el)}
              className="group flex items-center justify-between w-full max-w-sm px-8 py-5 bg-gradient-to-r from-gold to-[#e6cf99] text-[#0a0a0a] rounded-full uppercase tracking-widest text-sm font-bold shadow-[0_0_30px_rgba(196,162,101,0.2)]"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        <div 
          ref={(el) => (linksRef.current[navLinks.length + 1] = el)}
          className="mt-auto pb-12 flex flex-col gap-4 text-white/40 text-xs font-sans tracking-[0.2em] uppercase border-t border-white/5 pt-8"
        >
           <div className="flex justify-between items-center">
             <span>+971 4 123 4567</span>
             <span>Dubai, UAE</span>
           </div>
        </div>
      </div>
    </>
  );
}
