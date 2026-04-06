'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-setup';

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const darkParaRef = useRef<HTMLDivElement>(null);
  const lightParaRef = useRef<HTMLDivElement>(null);
  const darkGridRef = useRef<HTMLDivElement>(null);
  const lightGridRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Parallelogram builds itself — clip-path reveal from right
    const paraTargets = [darkParaRef.current, lightParaRef.current].filter(Boolean);
    gsap.fromTo(paraTargets, {
      clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
    }, {
      clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1.2,
      ease: 'power3.inOut',
      delay: 0.1,
    });

    // 2. Scan line sweeps across the parallelogram
    if (scanLineRef.current) {
      gsap.fromTo(scanLineRef.current, {
        x: '-10%',
        opacity: 0,
      }, {
        x: '110%',
        opacity: 1,
        duration: 1.4,
        ease: 'power2.inOut',
        delay: 0.3,
        onComplete: () => {
          gsap.to(scanLineRef.current, { opacity: 0, duration: 0.3 });
        },
      });
    }

    // 3. Grid fades in with slight delay
    const gridTargets = [darkGridRef.current, lightGridRef.current].filter(Boolean);
    gsap.fromTo(gridTargets, { opacity: 0 }, {
      opacity: 0.06,
      duration: 1,
      ease: 'power2.out',
      delay: 0.4,
    });

    // 4. Accent lines draw in staggered
    gsap.fromTo(
      [line1Ref.current, line2Ref.current, line3Ref.current],
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.8,
      }
    );

    // 5. Glow pulse on parallelogram edge
    if (glowRef.current) {
      gsap.fromTo(glowRef.current, {
        opacity: 0,
      }, {
        opacity: 0.4,
        duration: 0.8,
        delay: 1.2,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(glowRef.current, {
            opacity: 0.1,
            duration: 2,
            ease: 'power2.inOut',
            repeat: -1,
            yoyo: true,
          });
        },
      });
    }

    // 6. ScrollTrigger parallax
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    tl.to(paraTargets, { y: -120, ease: 'none', force3D: true }, 0);
    tl.to(gridTargets, { opacity: 0.14, ease: 'none' }, 0);
    tl.to([line1Ref.current, line2Ref.current, line3Ref.current], { scaleX: 0, ease: 'none', force3D: true }, 0);
    tl.to(paraTargets, { rotation: 2, ease: 'none', force3D: true }, 0);
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Dark mode */}
      <div className="hidden dark:block absolute inset-0">
        <div className="absolute inset-0 bg-ajax-black" />
        <div ref={darkGridRef} className="absolute inset-0 tech-grid" style={{ opacity: 0 }} />
        <div
          ref={darkParaRef}
          className="absolute top-0 right-0 w-[45%] h-full will-change-transform"
          style={{
            clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
            background: 'linear-gradient(135deg, #5E17EB, #7B3FFF)',
          }}
        />
        {/* Depth overlay */}
        <div
          className="absolute top-0 right-0 w-[45%] h-full opacity-25"
          style={{
            clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)',
            background: 'linear-gradient(180deg, transparent 0%, #131313 100%)',
          }}
        />
        {/* Glow on parallelogram edge */}
        <div
          ref={glowRef}
          className="absolute top-0 right-[25%] w-[3px] h-full opacity-0"
          style={{
            background: 'linear-gradient(180deg, transparent 10%, #7B3FFF 50%, transparent 90%)',
            filter: 'blur(6px)',
          }}
        />
      </div>

      {/* Light mode */}
      <div className="dark:hidden absolute inset-0">
        <div className="absolute inset-0 bg-ajax-white" />
        <div ref={lightGridRef} className="absolute inset-0 tech-grid" style={{ opacity: 0 }} />
        <div
          ref={lightParaRef}
          className="absolute top-0 right-0 w-[45%] h-full will-change-transform"
          style={{
            clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
            background: '#5E17EB',
          }}
        />
      </div>

      {/* Scan line — sweeps across on load */}
      <div
        ref={scanLineRef}
        className="absolute top-0 right-0 w-[2px] h-full opacity-0"
        style={{
          background: 'linear-gradient(180deg, transparent 5%, #A855F7 30%, #FFFFFF 50%, #A855F7 70%, transparent 95%)',
          filter: 'blur(1px)',
          boxShadow: '0 0 12px 4px rgba(168, 85, 247, 0.3)',
        }}
      />

      {/* Accent lines */}
      <div ref={line1Ref} className="absolute bottom-0 left-0 w-full h-px bg-ajax-purple/25 origin-left" />
      <div ref={line2Ref} className="absolute top-[30%] left-0 w-[200px] h-px bg-ajax-purple/15 origin-left hidden lg:block" />
      <div ref={line3Ref} className="absolute top-[60%] left-0 w-[120px] h-px bg-ajax-purple/15 origin-left hidden lg:block" />
    </div>
  );
}
