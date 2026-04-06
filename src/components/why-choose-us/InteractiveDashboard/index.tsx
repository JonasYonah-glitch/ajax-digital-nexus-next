'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { DashboardSVG } from './DashboardSVG';

export function InteractiveDashboard() {
  const [activeBar, setActiveBar] = useState<number | null>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const isMobile = useIsMobile();
  const autoAnimateRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isMobile) {
      autoAnimateRef.current = setInterval(() => {
        setActiveBar(prev => (prev === null ? 0 : (prev + 1) % 8));
        setActiveCard(prev => (prev === null ? 0 : prev === 0 ? 1 : null));
      }, 2500);
    }
    return () => {
      if (autoAnimateRef.current) clearInterval(autoAnimateRef.current);
    };
  }, [isMobile]);

  const handleBarHover = useCallback((index: number | null) => {
    if (!isMobile) setActiveBar(index);
  }, [isMobile]);

  const handleCardHover = useCallback((index: number | null) => {
    if (!isMobile) setActiveCard(index);
  }, [isMobile]);

  return (
    <div className="relative bg-ajax-depth p-4 sm:p-6 lg:p-8 shadow-hard border border-ajax-purple/15">
      <DashboardSVG
        activeBar={activeBar}
        activeCard={activeCard}
        onBarHover={handleBarHover}
        onCardHover={handleCardHover}
      />

      {/* Corner badge — brand style */}
      <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-8 h-8 sm:w-10 sm:h-10 bg-ajax-purple flex items-center justify-center shadow-hard-purple-sm">
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5">
          <path d="M12 3 L3 9 L12 15 L21 9 Z" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M3 14 L12 20 L21 14" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>

      {/* Interaction hint */}
      <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] text-ajax-purple/60 pointer-events-none bg-ajax-purple/10 px-3 py-1 uppercase tracking-wider font-semibold">
        {isMobile ? 'Toque para interagir' : 'Passe o mouse para interagir'}
      </div>
    </div>
  );
}
