import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="overview" className="relative w-full h-screen flex flex-col justify-between items-center overflow-hidden pt-20 pb-10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-glowBlue/10 blur-[120px] pointer-events-none animate-glow-pulse"></div>

      {/* Top spacing placeholder */}
      <div></div>

      {/* Hero Content Grid */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 items-center h-full relative z-20">
        
        {/* Left Side: Empty spacer on desktop to host the fixed/animated smartwatch */}
        <div className="h-[30vh] md:h-full flex items-center justify-center pointer-events-none">
          {/* Mobile-only watch space placeholder */}
        </div>

        {/* Right Side: Copy/Text content */}
        <div className="text-left md:pl-8 flex flex-col justify-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs md:text-sm font-semibold tracking-widest text-brand-electricBlue uppercase mb-4 block"
          >
            Introducing WE Watch Series 1
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-4xl md:text-7xl font-black tracking-tight text-white mb-6 uppercase leading-tight"
          >
            Engineered <br />
            <span className="text-gradient-silver">For The Future</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-sm md:text-lg text-brand-gray max-w-md font-medium mb-2"
          >
            Aerospace-grade titanium. Brilliant AMOLED display. AI-powered diagnostics. 
            The ultimate interface between machine and you.
          </motion.p>
        </div>
      </div>

      {/* Apple-style Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[9px] uppercase tracking-widest text-brand-gray">Scroll to discover</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center p-1.5">
          <motion.div 
            animate={{ 
              y: [0, 10, 0],
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-1.5 h-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
