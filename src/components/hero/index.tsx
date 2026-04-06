'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-setup';
import { HeroBackground } from './HeroBackground';
import { HeroContent } from './HeroContent';
import { FloatingTechIcons } from './FloatingTechIcons';
import { ScrollIndicator } from './ScrollIndicator';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' }
    );
  });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ opacity: 0 }}
    >
      <HeroBackground />
      <FloatingTechIcons />
      <HeroContent />
      <ScrollIndicator />
    </section>
  );
}

export { HeroBackground, HeroContent, FloatingTechIcons, ScrollIndicator };
