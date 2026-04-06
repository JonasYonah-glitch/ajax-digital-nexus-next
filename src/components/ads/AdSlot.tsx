'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Ad slot positions and standard sizes (IAB).
 */
export type AdPosition =
  | 'header-banner'      // 728x90 — top of page
  | 'in-article-1'       // 300x250 — after first paragraphs
  | 'in-article-2'       // 336x280 — mid-article
  | 'sidebar-sticky'     // 300x600 — sidebar
  | 'footer-banner';     // 728x90 — bottom of page

const AD_SIZES: Record<AdPosition, { width: number; height: number; mobileWidth?: number; mobileHeight?: number }> = {
  'header-banner':   { width: 728, height: 90, mobileWidth: 320, mobileHeight: 50 },
  'in-article-1':    { width: 300, height: 250 },
  'in-article-2':    { width: 336, height: 280 },
  'sidebar-sticky':  { width: 300, height: 600 },
  'footer-banner':   { width: 728, height: 90, mobileWidth: 320, mobileHeight: 50 },
};

interface AdSlotProps {
  /** Position identifier — determines size and behavior */
  position: AdPosition;
  /** Optional custom class */
  className?: string;
  /** Whether to lazy load (default: true for below-fold) */
  lazy?: boolean;
}

/**
 * AdSlot component with CLS prevention.
 * Renders a placeholder div with fixed dimensions so the ad script can fill it
 * without causing layout shift. Lazy loads ads below the fold.
 *
 * Usage:
 * 1. AdSense/Ezoic/Mediavine will inject ads into the div via their script
 * 2. The div ID follows pattern: ajax-ad-{position}
 * 3. Fixed width/height prevents CLS (Core Web Vital)
 *
 * Integration with ad providers:
 * - AdSense: Add data-ad-slot and data-ad-client attributes
 * - Ezoic: Ezoic's script auto-detects divs with ezoic IDs
 * - Mediavine: Mediavine's script wraps content and injects automatically
 */
export function AdSlot({ position, className, lazy = true }: AdSlotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(!lazy);
  const size = AD_SIZES[position];
  const isBanner = position.includes('banner');

  // Lazy load via IntersectionObserver
  useEffect(() => {
    if (!lazy || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' } // Start loading 200px before entering viewport
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [lazy]);

  return (
    <div
      ref={ref}
      id={`ajax-ad-${position}`}
      data-ad-position={position}
      className={cn(
        'relative mx-auto overflow-hidden',
        // Fixed dimensions for CLS prevention
        isBanner ? 'hidden sm:block' : '',
        className
      )}
      style={{
        width: '100%',
        maxWidth: size.width,
        minHeight: size.height,
        aspectRatio: `${size.width}/${size.height}`,
      }}
      aria-label="Publicidade"
      role="complementary"
    >
      {isVisible ? (
        // Ad content will be injected here by the ad provider's script
        <div
          className="w-full h-full flex items-center justify-center bg-ajax-surface/50 dark:bg-ajax-depth/50 border border-ajax-black/5 dark:border-white/5"
          data-ad-ready="true"
        >
          <span className="text-[10px] uppercase tracking-wider text-ajax-black/20 dark:text-ajax-white/20 font-medium">
            Publicidade
          </span>
        </div>
      ) : (
        // Placeholder while waiting for intersection
        <div
          className="w-full h-full bg-ajax-surface/30 dark:bg-ajax-depth/30"
          style={{ minHeight: size.height }}
        />
      )}
    </div>
  );
}

/**
 * Mobile-responsive ad wrapper.
 * Shows different ad size on mobile vs desktop.
 * Only shows 1 ad visible at a time on mobile (UX rule).
 */
export function ResponsiveAdSlot({ position, className }: { position: AdPosition; className?: string }) {
  return (
    <div className={cn('my-6 flex justify-center', className)}>
      <AdSlot position={position} />
    </div>
  );
}
