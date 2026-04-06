'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-setup';

interface FloatingShape {
  id: number;
  clipPath: string;
  size: number;
  top: string;
  left: string;
  yRange: number;
  duration: number;
  delay: number;
  opacity: number;
  bg: string;
  rotationRange: number;
}

const shapes: FloatingShape[] = [
  {
    id: 1,
    clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
    size: 48,
    top: '18%',
    left: '62%',
    yRange: 12,
    duration: 4.5,
    delay: 0,
    opacity: 0.12,
    bg: '#5E17EB',
    rotationRange: 8,
  },
  {
    id: 2,
    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
    size: 32,
    top: '55%',
    left: '72%',
    yRange: 10,
    duration: 5.2,
    delay: 0.8,
    opacity: 0.1,
    bg: '#7B3FFF',
    rotationRange: 12,
  },
  {
    id: 3,
    clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
    size: 24,
    top: '70%',
    left: '55%',
    yRange: 8,
    duration: 6,
    delay: 1.4,
    opacity: 0.08,
    bg: '#5E17EB',
    rotationRange: 6,
  },
  {
    id: 4,
    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
    size: 20,
    top: '28%',
    left: '80%',
    yRange: 14,
    duration: 4,
    delay: 0.4,
    opacity: 0.09,
    bg: '#7B3FFF',
    rotationRange: 15,
  },
  {
    id: 5,
    clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
    size: 36,
    top: '42%',
    left: '88%',
    yRange: 10,
    duration: 5.8,
    delay: 1.8,
    opacity: 0.07,
    bg: '#5E17EB',
    rotationRange: 10,
  },
  {
    id: 6,
    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
    size: 28,
    top: '12%',
    left: '75%',
    yRange: 16,
    duration: 3.8,
    delay: 2.2,
    opacity: 0.08,
    bg: '#7B3FFF',
    rotationRange: 20,
  },
];

export function FloatingTechIcons() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shapeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    shapes.forEach((shape, i) => {
      const el = shapeRefs.current[i];
      if (!el) return;

      // Fade in staggered
      gsap.fromTo(el,
        { opacity: 0 },
        {
          opacity: shape.opacity,
          duration: 0.8,
          delay: shape.delay * 0.5 + 0.3,
          ease: 'power2.out',
        }
      );

      // Continuous Y float
      gsap.to(el, {
        y: -shape.yRange,
        duration: shape.duration,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: shape.delay,
      });

      // Slow subtle rotation
      gsap.to(el, {
        rotation: `+=${shape.rotationRange}`,
        duration: shape.duration * 1.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: shape.delay,
      });
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {shapes.map((shape, i) => (
        <div
          key={shape.id}
          ref={(el) => { shapeRefs.current[i] = el; }}
          className="absolute will-change-transform"
          style={{
            top: shape.top,
            left: shape.left,
            width: shape.size,
            height: shape.size,
            clipPath: shape.clipPath,
            background: shape.bg,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
