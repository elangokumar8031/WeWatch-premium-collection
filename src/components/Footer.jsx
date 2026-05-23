import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-brand-black border-t border-white/5 py-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-12 relative z-10">
        
        {/* Footer Top Links */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          <div className="flex gap-8 text-xs text-brand-gray">
            <a href="#overview" className="hover:text-white transition-colors duration-300">Overview</a>
            <a href="#specs" className="hover:text-white transition-colors duration-300">Specifications</a>
            <a href="#colors" className="hover:text-white transition-colors duration-300">Colors</a>
          </div>
          <div className="text-xs text-brand-gray font-medium">
            Designed by WE Watch Inc. All rights reserved. &copy; 2026.
          </div>
        </div>

        {/* Huge Luxury Brand Typography */}
        <div className="w-full text-center py-6 select-none">
          <h2 className="text-[12vw] md:text-[10vw] font-black leading-none text-white/5 tracking-[0.1em] uppercase transition-colors duration-500 hover:text-white/[0.08] cursor-default font-sans">
            WE WATCH
          </h2>
        </div>

        {/* Footer Fine Print */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-brand-gray/50 font-medium">
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Sales Policy</a>
          </div>
          <div>
            Support: support@wewatch.com | (+1) 800-WE-WATCH
          </div>
        </div>
      </div>
    </footer>
  );
}
