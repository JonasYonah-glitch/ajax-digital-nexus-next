'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-setup';

export function ScrollIndicator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    const el = document.getElementById('services');
    if (el) {
      const pos = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  useGSAP(() => {
    // Continuous pulse animation
    gsap.to(pulseRef.current, {
      y: '100%',
      duration: 0.8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: false,
      repeatDelay: 0.2,
    });

    // Fade out on scroll
    gsap.to(containerRef.current, {
      opacity: 0,
      y: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: '+=150',
        scrub: true,
      },
    });
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="absolute bottom-8 left-8 sm:left-12 flex items-center gap-3 group cursor-pointer"
      onClick={handleClick}
    >
      {/* Vertical pulsing line */}
      <div className="relative w-[2px] h-12 bg-ajax-black/10 dark:bg-ajax-white/10 overflow-hidden">
        <div
          ref={pulseRef}
          className="absolute left-0 top-[-100%] w-full h-full bg-ajax-purple"
        />
      </div>
      {/* Text label */}
      <span
        className="text-[10px] font-bold uppercase tracking-[0.3em] text-ajax-black/40 dark:text-ajax-white/40 group-hover:text-ajax-purple transition-colors duration-300 writing-mode-vertical"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        Scroll
      </span>
    </div>
  );
}
