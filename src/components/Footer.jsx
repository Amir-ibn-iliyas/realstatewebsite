import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';
import logoUrl from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-white pt-14 pb-8 overflow-hidden z-10 border-t border-[#111]">
      {/* Top Gradient Accent Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        {/* Brand Column */}
        <div className="col-span-3 md:col-span-5 flex flex-col items-start gap-8">
          <div className="flex items-center gap-3">
             <img src={logoUrl} alt="Lumina Estates Logo" className="h-10 w-auto brightness-150" />
             <span className="font-serif text-3xl tracking-widest">LUMINA</span>
          </div>
          <p className="text-white/40 font-sans max-w-sm font-light text-sm leading-relaxed">
            Crafting architectural masterpieces and redefining luxury living in prime locations across the globe. Where vision becomes reality.
          </p>
          
          <div className="flex items-center gap-4 mt-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:border-transparent transition-colors duration-300" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#E1306C] hover:border-transparent transition-colors duration-300" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#0077b5] hover:border-transparent transition-colors duration-300" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div className="col-span-2 md:col-span-2 flex flex-col gap-6">
          <h4 className="font-serif text-xl text-gold">Explore</h4>
          <nav className="flex flex-col gap-4 text-white/60 font-sans text-[13px] uppercase tracking-widest">
            <NavLink to="/" className="hover:text-white hover:translate-x-1 transition-all w-fit">Home</NavLink>
            <NavLink to="#projects" className="hover:text-white hover:translate-x-1 transition-all w-fit">Portfolio</NavLink>
            <NavLink to="#about" className="hover:text-white hover:translate-x-1 transition-all w-fit">Company</NavLink>
            <NavLink to="#contact" className="hover:text-white hover:translate-x-1 transition-all w-fit">Contact</NavLink>
          </nav>
        </div>

        {/* Address Column */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
          <h4 className="font-serif text-xl text-gold">Headquarters</h4>
          <div className="flex flex-col gap-2 text-white/50 text-sm font-light leading-relaxed font-sans">
            <p>Level 42, Alpha Tower</p>
            <p>Financial Centre District</p>
            <p>Dubai, United Arab Emirates</p>
            <a href="#" className="text-gold uppercase tracking-widest text-xs mt-4 hover:opacity-70 inline-flex items-center gap-2" data-cursor="hover">
              Get Directions <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Contact direct */}
        <div className="col-span-3 md:col-span-2 flex flex-col gap-6">
          <h4 className="font-serif text-xl text-gold">Inquiries</h4>
          <div className="flex flex-col gap-4 text-white/70 font-sans">
            <a href="mailto:info@luminaestates.com" className="text-sm hover:text-gold transition-colors" data-cursor="hover">info@luminaestates.com</a>
            <a href="tel:+971550000000" className="opacity-90 tracking-wider  hover:text-gold transition-colors font-light" data-cursor="hover">+971 55 000 0000</a>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-white/40 tracking-wider">
        <p>&copy; {new Date().getFullYear()} LUMINA ESTATES. ALL RIGHTS RESERVED.</p>
        <p>AWARDS FOR INTERIOR & EXTERIOR EXCELLENCE</p>
      </div>
    </footer>
  );
}

// Just wrapping in case we need ArrowUpRight here
import { ArrowUpRight } from 'lucide-react';
