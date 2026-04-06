'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-setup';

export function PageBackground() {
  const diagonalRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (typeof window === "undefined") return;
    gsap.to(diagonalRef.current, {
      backgroundPositionX: '30px',
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2,
      },
    });
  });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" style={{ contain: 'layout paint' }}>
      <div className="dark:hidden absolute inset-0 bg-ajax-white" />
      <div className="hidden dark:block absolute inset-0 bg-ajax-black" />
      <div className="absolute inset-0 tech-grid" />
      <div ref={diagonalRef} className="absolute inset-0 tech-diagonal" />
    </div>
  );
}
