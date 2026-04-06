'use client';

import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-setup';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'button' | 'div';
  strength?: number;
  range?: number;
}

export function MagneticButton({
  children,
  className,
  onClick,
  as: Tag = 'div',
  strength = 15,
  range = 100,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (typeof window === "undefined") return;
    const el = ref.current;
    if (!el) return;

    // Skip magnetic effect on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'elastic.out(1, 0.3)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'elastic.out(1, 0.3)' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < range) {
        const pull = (1 - dist / range) * strength;
        xTo((dx / dist) * pull * 0.3);
        yTo((dy / dist) * pull * 0.3);
      }
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, { scope: ref });

  return (
    <Tag
      ref={ref as any}
      className={className}
      onClick={onClick}
      style={{ display: 'inline-block', willChange: 'transform' }}
    >
      {children}
    </Tag>
  );
}
