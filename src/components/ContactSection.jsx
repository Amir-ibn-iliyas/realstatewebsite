import React from 'react';
import { Phone, Mail, MessageCircle, Linkedin, MapPin, Clock } from 'lucide-react';
import heroImg from '../assets/hero.png'; // Will reuse hero for parallax bg

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-[#0a0a0a] w-full min-h-screen pt-10 pb-16 overflow-hidden border-t border-white/5">
      
      {/* Parallax Background using fixed attachment for simple parallax effect */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none bg-fixed bg-center bg-cover mix-blend-screen"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#0a0a0a] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-16 flex flex-col gap-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4">
           <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-sans">Reach Out</span>
           <h2 className="text-white font-serif text-[clamp(40px,5vw,72px)] leading-none font-light">
             Start a <span className="italic text-white/50">Conversation</span>
           </h2>
        </div>

        {/* 4 Action Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-6">
          {[
            { icon: <Phone size={20} />, title: "Call Us", data: "+971 4 123 4567", href: "tel:+97141234567" },
            { icon: <MessageCircle size={20} />, title: "WhatsApp", data: "Chat with us", href: "#" },
            { icon: <Mail size={20} />, title: "Email", data: "info@lumina.com", href: "mailto:info@lumina.com" },
            { icon: <Linkedin size={20} />, title: "LinkedIn", data: "Lumina Estates", href: "#" }
          ].map((item, i) => (
            <a 
              key={i}
              href={item.href}
              data-cursor="hover"
              className="group relative flex flex-col items-center p-4 gap-4 rounded-xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 hover:border-gold/50 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_15px_30px_rgba(196,162,101,0.1)] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
            >
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-[#0a0a0a] group-hover:scale-110 group-hover:border-transparent transition-all duration-500">
                {item.icon}
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <span className="text-white/40 tracking-widest text-[10px] uppercase font-sans">{item.title}</span>
                <span className="text-white tracking-wider text-sm font-light font-sans">{item.data}</span>
              </div>
            </a>
          ))}
        </div>

        {/* Main Content: Form + Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mt-8">
          
          {/* Consultation Form (8 cols) */}
          <div className="lg:col-span-7 bg-[#111111]/80 backdrop-blur-2xl border border-white/5 rounded-2xl p-2 md:p-12 shadow-2xl relative overflow-hidden">
             {/* Decorative glow */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[100px] rounded-full pointer-events-none" />
             
             <h3 className="font-serif text-3xl text-white mb-2">Request a Consultation</h3>
             <p className="text-white/40 text-sm font-sans mb-10 font-light">Provide your details below and our luxury advisors will contact you shortly.</p>
             
             <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="flex flex-col gap-2">
                   <label className="text-[10px] uppercase tracking-widest text-white/50 font-sans">Full Name</label>
                   <input type="text" className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white font-sans text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all" placeholder="John Doe" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-[10px] uppercase tracking-widest text-white/50 font-sans">Email Address</label>
                   <input type="email" className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white font-sans text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all" placeholder="john@example.com" />
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="flex flex-col gap-2">
                   <label className="text-[10px] uppercase tracking-widest text-white/50 font-sans">Phone Number</label>
                   <input type="tel" className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white font-sans text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all" placeholder="+1 234 567 8900" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-[10px] uppercase tracking-widest text-white/50 font-sans">Interest</label>
                   <select className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white/80 font-sans text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all appearance-none cursor-pointer">
                     <option>Luxury Villa</option>
                     <option>Penthouse</option>
                     <option>Commercial Tower</option>
                     <option>Resort Investment</option>
                   </select>
                 </div>
               </div>

               <div className="flex flex-col gap-2">
                 <label className="text-[10px] uppercase tracking-widest text-white/50 font-sans">Message</label>
                 <textarea rows="4" className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white font-sans text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all resize-none" placeholder="Tell us about your structural requirements..." />
               </div>

               <button data-cursor="hover" className="w-full py-4 mt-2 bg-gradient-to-r from-gold to-[#e6cf99] text-[#0a0a0a] uppercase tracking-[0.2em] font-bold text-xs rounded-sm hover:shadow-[0_0_20px_rgba(196,162,101,0.4)] transition-shadow">
                 Send Inquiry
               </button>
             </form>
          </div>

          {/* Info & Map (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-[#111111]/80 backdrop-blur-2xl border border-white/5 rounded-2xl p-8 flex flex-col gap-6">
               <h4 className="font-serif text-2xl text-white">Visit Us</h4>
               
               <div className="flex gap-4 items-start">
                 <MapPin className="text-gold shrink-0 mt-1" size={20} />
                 <div className="flex flex-col gap-1 text-white/70 font-sans font-light text-sm">
                   <p className="text-white font-normal">Global Headquarters</p>
                   <p>Level 42, Alpha Tower</p>
                   <p>Financial Centre District</p>
                   <p>Dubai, UAE</p>
                 </div>
               </div>
               
               <hr className="border-white/10 my-2" />

               <div className="flex gap-4 items-start">
                 <Clock className="text-gold shrink-0 mt-1" size={20} />
                 <div className="flex flex-col gap-1 text-white/70 font-sans font-light text-sm">
                   <p className="text-white font-normal">Operating Hours</p>
                   <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                   <p>Weekend: Closed</p>
                 </div>
               </div>
            </div>

            {/* Map iframe */}
            <div className="w-full h-full min-h-[250px] rounded-2xl overflow-hidden border border-white/5 relative bg-[#111]">
              <div className="absolute inset-0 bg-[#0a0a0a]/20 mix-blend-overlay pointer-events-none z-10" />
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178510024317!2d55.274288415446056!3d25.19720188389617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e502e1ceb7e2!2sBurj%20Khalifa!5e0!3m2!1sen!2s!4v1683100000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.1) opacity(0.8)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
