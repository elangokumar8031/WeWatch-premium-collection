import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VideoShowcase() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Zoom out effect on the video as we scroll through
      gsap.fromTo(videoRef.current, 
        { scale: 1.2, filter: 'brightness(0.3) blur(2px)' },
        { 
          scale: 1, 
          filter: 'brightness(0.7) blur(0px)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

      // Fade-in / scale-up text overlay
      gsap.fromTo(textRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "top 20%",
            scrub: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[80vh] md:h-screen overflow-hidden bg-brand-black flex items-center justify-center"
    >
      {/* Autoplay Video Loop (Macro Clockwork Mechanism) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        src="https://videos.pexels.com/video-files/1851190/1851190-hd_1920_1080_25fps.mp4"
      />

      {/* Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black"></div>
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Futuristic Blue Glow Lighting */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-brand-glowBlue/10 blur-[100px] pointer-events-none"></div>

      {/* Text Overlay */}
      <div 
        ref={textRef} 
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <span className="text-brand-electricBlue text-xs md:text-sm font-semibold tracking-widest uppercase block mb-4">
          Micro Mechanical Symphony
        </span>
        <h2 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-none mb-6">
          Designed to be seen. <br />
          <span className="text-gradient-silver">Built to endure.</span>
        </h2>
        <p className="text-brand-gray text-base md:text-lg max-w-xl mx-auto font-medium">
          Every gear, sensor, and optical layer integrates together. Watch the intricate motion of titanium components coming together to form a seamless smart shell.
        </p>
      </div>
    </div>
  );
}
