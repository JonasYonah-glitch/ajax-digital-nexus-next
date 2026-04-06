'use client';

import { useRef, memo } from 'react';
import type { ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-setup';

type StaggerAnimation = 'fadeUp' | 'fadeLeft' | 'scaleIn' | 'clipWipe' | 'alternateSlide';

interface GSAPStaggerProps {
  children: ReactNode;
  animation?: StaggerAnimation;
  className?: string;
  stagger?: number;
  duration?: number;
  /** CSS selector for direct children to animate. Defaults to '> *' */
  childSelector?: string;
}

const staggerConfigs: Record<StaggerAnimation, gsap.TweenVars> = {
  fadeUp: { y: 32, opacity: 0 },
  fadeLeft: { x: -32, opacity: 0 },
  scaleIn: { scale: 0.92, opacity: 0 },
  clipWipe: {
    clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
    opacity: 0,
  },
  alternateSlide: { x: 0, opacity: 0 }, // handled specially below
};

export const GSAPStagger = memo(({
  children,
  animation = 'fadeUp',
  className,
  stagger = 0.08,
  duration = 0.6,
  childSelector = ':scope > *',
}: GSAPStaggerProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll(childSelector);
    if (!items?.length) return;

    if (animation === 'alternateSlide') {
      // Alternate left/right for each item
      items.forEach((item, i) => {
        gsap.from(item, {
          x: i % 2 === 0 ? -40 : 40,
          opacity: 0,
          duration,
          delay: i * stagger,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      });
      return;
    }

    const from = staggerConfigs[animation];
    gsap.from(items, {
      ...from,
      duration,
      stagger,
      ease: animation === 'clipWipe' ? 'power3.inOut' : 'power2.out',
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

GSAPStagger.displayName = 'GSAPStagger';
