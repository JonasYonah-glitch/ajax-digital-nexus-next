'use client';

import { useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap-setup';

interface SectionTransitionProps {
  variant?: 'line' | 'gradient' | 'slant' | 'block' | 'parallelogram-wipe' | 'geometric-dots';
  className?: string;
}

export function SectionTransition({ variant = 'gradient', className = '' }: SectionTransitionProps) {
  if (variant === 'slant') {
    return (
      <div className={`relative w-full h-24 md:h-32 -my-12 md:-my-16 z-10 overflow-hidden ${className}`}>
        <div
          className="absolute inset-0 bg-ajax-purple/5 dark:bg-ajax-purple/8"
          style={{ transform: 'skewY(-3deg)', transformOrigin: 'top left' }}
        />
      </div>
    );
  }

  if (variant === 'block') {
    return (
      <div className={`relative w-full h-16 md:h-20 -my-8 md:-my-10 z-10 ${className}`}>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[60px] h-1 bg-ajax-purple" />
        <div className="absolute left-[80px] top-1/2 -translate-y-1/2 w-[30px] h-1 bg-ajax-purple/40" />
      </div>
    );
  }

  if (variant === 'line') {
    return (
      <div className={`relative w-full h-8 z-10 ${className}`}>
        <div className="absolute inset-x-0 top-1/2 h-px bg-ajax-black/5 dark:bg-ajax-white/5" />
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-8 h-8 border border-ajax-purple/20 rotate-45" />
      </div>
    );
  }

  if (variant === 'parallelogram-wipe') {
    return <ParallelogramWipe className={className} />;
  }

  if (variant === 'geometric-dots') {
    return <GeometricDots className={className} />;
  }

  // Default: gradient line
  return (
    <div className={`relative w-full h-16 md:h-20 -my-8 md:-my-10 z-10 ${className}`}>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-ajax-purple/20 to-transparent" />
    </div>
  );
}

function ParallelogramWipe({ className = '' }: { className?: string }) {
  const wipeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wipeRef.current;
    const container = containerRef.current;
    if (!el || !container) return;

    // Set initial state
    gsap.set(el, { x: '-110%' });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(el, {
            x: '110%',
            duration: 1.2,
            ease: 'power2.inOut',
          });
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '-20px' }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full h-10 z-10 overflow-hidden ${className}`}>
      {/* Parallelogram that sweeps across the full width */}
      <div
        ref={wipeRef}
        className="absolute top-0 h-full bg-ajax-purple/8 dark:bg-ajax-purple/12"
        style={{ clipPath: 'polygon(0% 0%, 95% 0%, 100% 100%, 5% 100%)' }}
      />
      {/* Static thin line underneath for visual anchoring */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-ajax-purple/15 dark:bg-ajax-purple/20" />
    </div>
  );
}

function GeometricDots({ className = '' }: { className?: string }) {
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dots = dotsRef.current.filter(Boolean) as HTMLDivElement[];
    const container = containerRef.current;
    if (!dots.length || !container) return;

    // Set initial state for all dots
    gsap.set(dots, { opacity: 0, scale: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(dots, {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: 'power1.out',
            stagger: 0.06,
          });
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '-20px' }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(dots);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full h-8 z-10 flex items-center justify-center gap-3 ${className}`}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          ref={(el) => { dotsRef.current[i] = el; }}
          className={`h-1 bg-ajax-purple/40 dark:bg-ajax-purple/50 ${i === 3 ? 'w-4' : 'w-1'}`}
          style={{ clipPath: i === 3 ? 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)' : undefined }}
        />
      ))}
    </div>
  );
}
