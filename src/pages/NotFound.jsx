import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      
      {/* Decorative Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <h1 className="font-serif italic text-gold text-[clamp(6rem,15vw,12rem)] leading-none drop-shadow-[0_0_50px_rgba(196,162,101,0.2)]">
          404
        </h1>
        
        <div className="flex flex-col gap-2">
          <h2 className="text-white font-serif text-3xl md:text-5xl font-light">Lost in the blueprint?</h2>
          <p className="text-white/40 font-sans tracking-wider text-sm md:text-base max-w-md">
            The structure you're looking for doesn't exist yet, or it's been relocated to a different domain.
          </p>
        </div>

        <NavLink 
          to="/" 
          data-cursor="hover"
          className="mt-8 px-10 py-4 bg-gradient-to-r from-gold to-[#e6cf99] text-[#0a0a0a] rounded-full uppercase tracking-widest text-xs font-bold shadow-[0_10px_40px_rgba(196,162,101,0.3)] hover:shadow-[0_15px_50px_rgba(196,162,101,0.4)] hover:-translate-y-1 transition-all duration-300"
        >
          Return to Home
        </NavLink>
      </div>
    </main>
  );
}
