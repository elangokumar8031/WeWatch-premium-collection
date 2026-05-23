import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Battery, Compass, ShieldAlert, Activity } from 'lucide-react';

function AnimatedCounter({ value, duration = 1.5, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
      }
    }, { threshold: 0.1 });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = parseFloat(value);
    if (isNaN(end)) return;
    
    const startTime = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * end);
      
      setCount(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    requestAnimationFrame(animate);
  }, [inView, value, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

const specData = [
  {
    icon: Battery,
    title: "Battery Life",
    value: "168",
    suffix: " Hrs",
    desc: "A full week of non-stop active use. Micro-silicon anode batteries optimize discharge rate depending on sleep states.",
    glow: "hover:shadow-[0_0_30px_rgba(41,151,255,0.15)] hover:border-brand-electricBlue/30"
  },
  {
    icon: Compass,
    title: "GPS Precision",
    value: "99.8",
    suffix: "%",
    desc: "Dual-frequency L1 and L5 tracking. Advanced antennas lock in coordinates even inside deep mountain ranges or skyscrapers.",
    glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] hover:border-white/20"
  },
  {
    icon: ShieldAlert,
    title: "Water Resistance",
    value: "100",
    suffix: "m",
    desc: "Dive up to 100 meters depth. Deep-sea pressure seal system automatically logs scuba metrics, temperatures, and ascent rates.",
    glow: "hover:shadow-[0_0_30px_rgba(41,151,255,0.15)] hover:border-brand-electricBlue/30"
  },
  {
    icon: Activity,
    title: "Sensor Channels",
    value: "12",
    suffix: " Array",
    desc: "12 distinct photodiode networks measuring ECG, oxygenation, hydration levels, temperature, and dermal electrical activity.",
    glow: "hover:shadow-[0_0_30px_rgba(255,224,130,0.1)] hover:border-yellow-500/20"
  }
];

export default function Specs() {
  return (
    <section id="specs" className="relative w-full bg-brand-black py-28 px-6 overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-glowBlue/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Title */}
        <div className="text-left mb-16 md:mb-24">
          <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3">Specifications</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 uppercase">
            Power in <br />
            <span className="text-gradient-silver">Details.</span>
          </h2>
          <div className="w-16 h-[2px] bg-brand-electricBlue mt-6"></div>
        </div>

        {/* Specs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {specData.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.01 }}
                className={`bg-glass-card p-8 md:p-10 rounded-2xl transition-all duration-500 text-left flex flex-col justify-between min-h-[280px] group border border-white/5 ${spec.glow}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-brand-electricBlue/10 group-hover:text-brand-electricBlue transition-all duration-300">
                      <Icon className="w-6 h-6 text-white group-hover:text-brand-electricBlue transition-colors duration-300" />
                    </div>
                    <span className="text-xs uppercase tracking-widest text-brand-gray font-semibold group-hover:text-white/80 transition-colors duration-300">
                      SYSTEM INTEGRATION
                    </span>
                  </div>
                  <h3 className="text-brand-gray text-sm uppercase tracking-widest font-bold mb-2">{spec.title}</h3>
                  <div className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                    <AnimatedCounter value={spec.value} suffix={spec.suffix} />
                  </div>
                </div>
                <p className="text-brand-gray group-hover:text-white/80 text-sm md:text-base leading-relaxed transition-colors duration-300">
                  {spec.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
