import React from 'react';

export default function ScrollReveal() {
  return (
    <div className="scroll-reveal-container relative w-full bg-transparent">
      
      {/* AMOLED Display Section */}
      <section id="display" className="reveal-section relative w-full min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-24 py-20">
        <div className="max-w-xl z-20 relative text-left">
          <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">AMOLED Display</span>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
            Infinite <span className="text-gradient-silver">Brilliance.</span>
          </h2>
          <p className="text-brand-gray text-base md:text-xl leading-relaxed">
            A stunning 2,000-nits Always-On Retina display. Perfect clarity in direct sunlight, blending seamlessly into the bezel under dark skies. Colors pop, blacks are absolute, and responses are instantaneous.
          </p>
        </div>
        {/* Watch Spacer on the Right */}
        <div className="hidden md:block pointer-events-none"></div>
      </section>

      {/* AI Health Tracking Section */}
      <section id="health" className="reveal-section relative w-full min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-24 py-20">
        {/* Watch Spacer on the Left */}
        <div className="hidden md:block pointer-events-none"></div>
        
        <div className="max-w-xl z-20 relative text-left">
          <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">AI Health Tracking</span>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
            Under Your <span className="text-gradient-blue">Skin.</span>
          </h2>
          <p className="text-brand-gray text-base md:text-xl leading-relaxed">
            Advanced biometric sensors paired with high-performance machine learning. Continuously maps your heart-rate variability, blood oxygen level, and stress indicators to predict health events before they occur.
          </p>
        </div>
      </section>

      {/* Titanium Body Section */}
      <section id="design" className="reveal-section relative w-full min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-24 py-20">
        <div className="max-w-xl z-20 relative text-left">
          <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">Titanium Body</span>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
            Aerospace <span className="text-gradient-silver">Forged.</span>
          </h2>
          <p className="text-brand-gray text-base md:text-xl leading-relaxed">
            Forged in grade-5 titanium, offering an exceptional strength-to-weight ratio. Engineered to endure extreme pressures, underwater environments, and accidental impacts, all while maintaining a featherlight presence on your wrist.
          </p>
        </div>
        {/* Watch Spacer on the Right */}
        <div className="hidden md:block pointer-events-none"></div>
      </section>

      {/* 7-Day Battery Section */}
      <section id="battery" className="reveal-section relative w-full min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-24 py-20">
        {/* Watch Spacer on the Left */}
        <div className="hidden md:block pointer-events-none"></div>
        
        <div className="max-w-xl z-20 relative text-left">
          <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">7-Day Battery</span>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
            Non-Stop <span className="text-gradient-gold">Power.</span>
          </h2>
          <p className="text-brand-gray text-base md:text-xl leading-relaxed">
            A breakthrough in silicon-anode cell chemistry. WE Watch delivers a full week of heavy health telemetry and cellular connection on a single charge. Recharge to 80% in just 18 minutes.
          </p>
        </div>
      </section>
    </div>
  );
}
