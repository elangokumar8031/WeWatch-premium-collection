import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const variants = [
  {
    id: 'black',
    name: 'Matte Black',
    hex: '#111111',
    accentColor: '#333333',
    glowColor: 'rgba(255, 255, 255, 0.05)',
    description: 'Forged with carbon coating for maximum scratch resistance and a stealthy, light-absorbing finish.',
    image: '/watch_black.png'
  },
  {
    id: 'silver',
    name: 'Metallic Silver',
    hex: '#d1d1d6',
    accentColor: '#e5e5ea',
    glowColor: 'rgba(229, 229, 234, 0.1)',
    description: 'Brushed aerospace-grade titanium in its purest form. Light, bright, and resiliently classic.',
    image: '/watch_silver.png'
  },
  {
    id: 'blue',
    name: 'Titanium Blue',
    hex: '#3f4e60',
    accentColor: '#2997ff',
    glowColor: 'rgba(41, 151, 255, 0.15)',
    description: 'A deep cobalt anodized finish, capturing the dark depths of oceanic trenches.',
    image: '/watch_blue.png'
  },
  {
    id: 'gold',
    name: 'Champagne Gold',
    hex: '#e3c16f',
    accentColor: '#ffe082',
    glowColor: 'rgba(255, 224, 130, 0.12)',
    description: 'A micro-thin vaporized real gold layer, offering supreme opulence with athletic durability.',
    image: '/watch_gold.png'
  }
];

export default function ColorVariants({ activeColor, onChangeColor }) {
  const currentVariant = variants.find(v => v.id === activeColor) || variants[0];

  return (
    <section id="colors" className="relative w-full min-h-screen bg-brand-black flex flex-col justify-center items-center py-24 px-6 overflow-hidden">
      {/* Title */}
      <div className="text-center mb-16 z-10">
        <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">Finishes</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 uppercase">
          Match Your <span className="text-gradient-silver">Aesthetic.</span>
        </h2>
        <p className="text-brand-gray text-base md:text-lg max-w-md mx-auto">
          Choose a titanium shell anodized to match your style. Includes a matching fluoroelastomer sports band.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 w-full max-w-6xl z-10">
        {/* Watch Image Showcase */}
        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
          {/* Animated Glow in background */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={`${activeColor}-glow`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.25, scale: 1.1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8 }}
              className="absolute w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full blur-[80px] pointer-events-none"
              style={{ 
                backgroundColor: currentVariant.accentColor,
                boxShadow: `0 0 100px ${currentVariant.accentColor}`
              }}
            />
          </AnimatePresence>

          {/* Interactive scale and change watch image */}
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeColor}
              src={currentVariant.image}
              alt={`WE Watch in ${currentVariant.name}`}
              initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85, rotate: 5 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-contain filter brightness-110 mix-blend-screen"
              style={{
                maskImage: 'radial-gradient(circle, black 45%, transparent 72%)',
                WebkitMaskImage: 'radial-gradient(circle, black 45%, transparent 72%)'
              }}
            />
          </AnimatePresence>
        </div>

        {/* Control Panel */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-md">
          {/* Color Name */}
          <motion.div
            key={`${activeColor}-name`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4"
          >
            <h3 className="text-2xl md:text-3xl font-bold uppercase text-white">{currentVariant.name}</h3>
          </motion.div>

          {/* Color Dots */}
          <div className="flex gap-4 mb-8">
            {variants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => onChangeColor(variant.id)}
                className={`w-10 h-10 rounded-full border-2 transition-all duration-300 relative flex items-center justify-center hover:scale-110 active:scale-95 ${
                  activeColor === variant.id ? 'border-brand-electricBlue scale-105' : 'border-white/10 hover:border-white/30'
                }`}
                aria-label={`Select ${variant.name}`}
              >
                <span 
                  className="w-7 h-7 rounded-full block shadow-inner"
                  style={{ backgroundColor: variant.hex }}
                />
              </button>
            ))}
          </div>

          {/* Description */}
          <motion.p
            key={`${activeColor}-desc`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-brand-gray text-base leading-relaxed mb-6"
          >
            {currentVariant.description}
          </motion.p>

          <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
            Premium Sports Band Included
          </span>
        </div>
      </div>
    </section>
  );
}
