import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: "Standard",
    price: "$399",
    tagline: "Essential future telemetry.",
    features: [
      "Aerospace Aluminum Case",
      "AMOLED Always-On Display",
      "Standard Health Tracker",
      "3-Day Battery Capacity",
      "50m Water Resistant",
      "L1 Frequency GPS"
    ],
    popular: false,
    delay: 0.1
  },
  {
    name: "Pro",
    price: "$699",
    tagline: "The optimal titanium interface.",
    features: [
      "Grade-5 Titanium Case",
      "Sapphire Crystal Glass Cover",
      "Full AI Health Diagnostics",
      "5-Day Battery Capacity",
      "100m Water Resistant",
      "Dual-Frequency L1/L5 GPS"
    ],
    popular: true,
    delay: 0.2
  },
  {
    name: "Ultra",
    price: "$999",
    tagline: "No limits. Peak expedition grade.",
    features: [
      "Forged Carbon + Titanium Case",
      "Advanced 12-Sensor array",
      "Full Scuba Depth computer",
      "7-Day Battery Capacity",
      "200m Water Resistant",
      "Satellite SOS Connection"
    ],
    popular: false,
    delay: 0.3
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative w-full bg-brand-black py-28 px-6 overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-glowBlue/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">Pre-Order Now</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 uppercase">
            Choose Your <span className="text-gradient-silver">Model.</span>
          </h2>
          <p className="text-brand-gray text-base md:text-lg max-w-md mx-auto">
            Order today to get early-access pricing and standard overnight shipping.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: plan.delay, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`rounded-2xl p-8 md:p-10 flex flex-col justify-between transition-all duration-500 relative ${
                plan.popular 
                  ? 'bg-glass border-brand-glowBlue/40 shadow-[0_0_40px_rgba(0,113,227,0.15)] md:scale-105 z-10' 
                  : 'bg-glass-card border-white/5'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-electricBlue text-black font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}

              <div>
                {/* Title and Price */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold uppercase text-white mb-1 tracking-wider">{plan.name}</h3>
                  <p className="text-xs text-brand-gray mb-4 font-medium">{plan.tagline}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-black text-white tracking-tight">{plan.price}</span>
                    <span className="text-xs text-brand-gray uppercase font-semibold">USD</span>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-white/5 my-6"></div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-left">
                      <div className="w-4 h-4 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                        <Check className="w-2.5 h-2.5 text-brand-electricBlue" />
                      </div>
                      <span className="text-xs md:text-sm text-brand-silver/80 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purchase button */}
              <button 
                className={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  plan.popular
                    ? 'bg-brand-electricBlue hover:bg-brand-electricBlue/90 text-white shadow-lg active:scale-95'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 active:scale-95'
                }`}
              >
                Pre-Order
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
