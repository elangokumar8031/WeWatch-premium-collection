import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollReveal from './components/ScrollReveal';
import ColorVariants from './components/ColorVariants';
import Specs from './components/Specs';
import VideoShowcase from './components/VideoShowcase';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeColor, setActiveColor] = useState('black');
  const watchContainerRef = useRef(null);
  const watchImgRef = useRef(null);

  // 1. Initializing Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    // Synchronize ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // 2. Setting up GSAP Scroll-triggered animations for the Smartwatch
  useEffect(() => {
    const watchContainer = watchContainerRef.current;
    const mm = gsap.matchMedia();

    // Fade and scale out watch when arriving at the Interactive Colors section
    gsap.to(watchContainer, {
      opacity: 0,
      scale: 0.6,
      pointerEvents: 'none',
      scrollTrigger: {
        trigger: '#colors',
        start: 'top 85%',
        end: 'top 45%',
        scrub: true,
      }
    });

    // Desktop Layout (min-width: 768px): Coordinates the watch in a perfect zig-zag layout side-by-side with text
    mm.add('(min-width: 768px)', () => {
      // Hero Initial State: watch is on the left side of the viewport
      gsap.set(watchContainer, { x: '-25vw', rotation: -5, scale: 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: 'main', // Start animating as soon as we scroll from the top of the page
          start: 'top top',
          endTrigger: '.scroll-reveal-container',
          end: 'bottom bottom',
          scrub: 0.8,
        }
      });

      // 1. Hero scroll resting state (stay on left for a moment)
      tl.to(watchContainer, { x: '-25vw', rotation: 5, scale: 0.95, duration: 1 })
      
      // 2. AMOLED Display section: watch moves to right quickly, tilts left (text is on left)
      .to(watchContainer, {
        x: '25vw',
        rotation: -35,
        scale: 0.9,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      // 3. AMOLED Display resting state (settle/stay on the right while reading)
      .to(watchContainer, {
        x: '25vw',
        rotation: -35,
        scale: 0.9,
        duration: 2.4,
      })
      
      // 4. AI Health tracking section: watch moves to left quickly, tilts right (text is on right)
      .to(watchContainer, {
        x: '-25vw',
        rotation: 35,
        scale: 0.9,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      // 5. AI Health resting state (settle/stay on the left while reading)
      .to(watchContainer, {
        x: '-25vw',
        rotation: 35,
        scale: 0.9,
        duration: 2.4,
      })
      
      // 6. Titanium body: watch returns to right quickly, zooms close, tilts left (text is on left)
      .to(watchContainer, {
        x: '25vw',
        rotation: -15,
        scale: 1.35,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      // 7. Titanium body resting state (settle/stay zoomed on the right)
      .to(watchContainer, {
        x: '25vw',
        rotation: -15,
        scale: 1.35,
        duration: 2.4,
      })
      
      // 8. 7-day battery: watch moves to left quickly, tilts right (text is on right)
      .to(watchContainer, {
        x: '-25vw',
        rotation: 15,
        scale: 0.85,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      // 9. 7-day battery resting state (settle/stay on the left)
      .to(watchContainer, {
        x: '-25vw',
        rotation: 15,
        scale: 0.85,
        duration: 1.5,
      });
    });

    // Mobile Layout (max-width: 767px): Center-aligned, offsets vertically to make room for copy
    mm.add('(max-width: 767px)', () => {
      gsap.set(watchContainer, { x: '0vw', y: '-10vh', rotation: 0, scale: 0.65 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: 'main',
          start: 'top top',
          endTrigger: '.scroll-reveal-container',
          end: 'bottom bottom',
          scrub: 0.8,
        }
      });

      tl.to(watchContainer, { rotation: 0, scale: 0.65, y: '-10vh', duration: 1 })
      
      .to(watchContainer, {
        rotation: 20,
        scale: 0.55,
        y: '22vh',
        duration: 0.6,
        ease: 'power2.inOut',
      })
      .to(watchContainer, {
        rotation: 20,
        scale: 0.55,
        y: '22vh',
        duration: 2.4,
      })
      
      .to(watchContainer, {
        rotation: -20,
        scale: 0.55,
        y: '22vh',
        duration: 0.6,
        ease: 'power2.inOut',
      })
      .to(watchContainer, {
        rotation: -20,
        scale: 0.55,
        y: '22vh',
        duration: 2.4,
      })
      
      .to(watchContainer, {
        rotation: 10,
        scale: 0.8,
        y: '22vh',
        duration: 0.6,
        ease: 'power2.inOut',
      })
      .to(watchContainer, {
        rotation: 10,
        scale: 0.8,
        y: '22vh',
        duration: 2.4,
      })
      
      .to(watchContainer, {
        rotation: 0,
        scale: 0.65,
        y: '22vh',
        duration: 0.6,
        ease: 'power2.inOut',
      })
      .to(watchContainer, {
        rotation: 0,
        scale: 0.65,
        y: '22vh',
        duration: 1.5,
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Map active colors to image assets
  const getWatchImage = () => {
    switch (activeColor) {
      case 'black': return '/watch_black.png';
      case 'silver': return '/watch_silver.png';
      case 'blue': return '/watch_blue.png';
      case 'gold': return '/watch_gold.png';
      default: return '/watch_black.png';
    }
  };

  return (
    <div className="relative w-full bg-brand-black overflow-hidden select-none">
      <Navbar />

      {/* Global Animated Smartwatch Canvas (Fixed Background Layer - z-10) */}
      <div className="fixed inset-0 w-full h-screen pointer-events-none z-10 flex items-center justify-center">
        <div 
          ref={watchContainerRef}
          className="w-[280px] h-[280px] md:w-[480px] md:h-[480px] flex items-center justify-center transition-opacity duration-300"
        >
          <img 
            ref={watchImgRef}
            src={getWatchImage()} 
            alt="WE Watch Premium Smartwatch" 
            className="w-full h-full object-contain animate-float-watch filter brightness-[1.05] contrast-[1.1] mix-blend-screen"
            style={{
              maskImage: 'radial-gradient(circle, black 45%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(circle, black 45%, transparent 72%)'
            }}
          />
        </div>
      </div>

      {/* Page Content (Foreground Layer - z-20) */}
      <main className="relative z-20">
        <Hero />
        
        {/* Scroll Storytelling Section */}
        <ScrollReveal />
        
        {/* Interactive Finishes */}
        <ColorVariants 
          activeColor={activeColor} 
          onChangeColor={setActiveColor} 
        />
        
        {/* Tech Specs */}
        <Specs />
        
        {/* Cinematic Video Showcase */}
        <VideoShowcase />
        
        {/* Models & Pricing */}
        <Pricing />
      </main>

      <Footer />
    </div>
  );
}
