'use client';

import { useRef, memo } from 'react';
import type { ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-setup';

type Animation = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'clipReveal' | 'slideGeometric' | 'scaleIn';

interface GSAPRevealProps {
  children: ReactNode;
  animation?: Animation;
  className?: string;
  delay?: number;
  duration?: number;
}

const animationConfigs: Record<Animation, gsap.TweenVars> = {
  fadeUp: { y: 32, opacity: 0 },
  fadeLeft: { x: -40, opacity: 0 },
  fadeRight: { x: 40, opacity: 0 },
  clipReveal: {
    clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
    opacity: 0,
  },
  slideGeometric: { x: -24, skewX: -3, opacity: 0 },
  scaleIn: { scale: 0.9, opacity: 0 },
};

export const GSAPReveal = memo(({
  children,
  animation = 'fadeUp',
  className,
  delay = 0,
  duration = 0.7,
}: GSAPRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const from = animationConfigs[animation];
    gsap.from(ref.current, {
      ...from,
      duration,
      delay,
      ease: animation === 'clipReveal' ? 'power3.inOut' : 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
});

GSAPReveal.displayName = 'GSAPReveal';
