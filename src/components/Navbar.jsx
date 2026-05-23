import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:rotate-180">
            <div className="w-2.5 h-2.5 rounded-full bg-black"></div>
          </div>
          <span className="font-semibold text-sm tracking-widest text-white uppercase">WE WATCH</span>
        </a>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Overview', 'Specs', 'Colors', 'Health', 'Design', 'Pricing'].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              className="text-xs text-brand-gray hover:text-white transition-colors duration-300 font-medium tracking-wide"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a 
          href="#pricing" 
          className="bg-white text-black hover:bg-white/90 text-[11px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full transition-all duration-300 hover:scale-105 shadow-sm active:scale-95"
        >
          Pre-Order
        </a>
      </div>
    </motion.nav>
  );
}
