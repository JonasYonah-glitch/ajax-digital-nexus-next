'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SolarIcon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import { analytics } from '@/hooks/useAnalytics';
import {
  getServiceForCategory,
  ALL_SERVICES,
  type ServiceMapping,
} from '@/config/leadConversion';

// ─────────────────────────────────────────────────────────────────────────────
// 1. ArticleServiceCTA — Contextual in-article CTA based on category
// ─────────────────────────────────────────────────────────────────────────────

interface ArticleServiceCTAProps {
  category: string | null;
}

export function ArticleServiceCTA({ category }: ArticleServiceCTAProps) {
  const service = getServiceForCategory(category);
  const Icon = service.icon;

  return (
    <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-ajax-surface dark:bg-ajax-depth border-l-4 border-ajax-purple transition-shadow hover:shadow-[4px_4px_0px_#5E17EB]">
      <div className="flex items-start gap-4">
        <div className="hidden sm:flex w-12 h-12 bg-ajax-purple/10 dark:bg-ajax-purple/20 items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-ajax-purple" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-ajax-purple mb-1">
            Ajax Hub
          </p>
          <h3 className="text-base sm:text-lg font-bold text-ajax-black dark:text-ajax-white mb-1.5">
            {service.headline}
          </h3>
          <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60 mb-4">
            {service.description}
          </p>
          <Link
            href={service.url}
            onClick={() => analytics.ctaClick(service.analyticsEvent, service.url)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-ajax-purple hover:bg-ajax-purple/90 text-white text-sm font-semibold uppercase tracking-wider transition-all hover:shadow-[4px_4px_0px_#131313] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            {service.ctaText}
            <SolarIcon name="arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. SidebarServiceCTA — Sticky sidebar widget
// ─────────────────────────────────────────────────────────────────────────────

interface SidebarServiceCTAProps {
  category: string | null;
}

export function SidebarServiceCTA({ category }: SidebarServiceCTAProps) {
  const service = getServiceForCategory(category);

  return (
    <div className="p-5 bg-ajax-purple text-white shadow-[4px_4px_0px_#131313]">
      <p className="text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
        Ajax Hub
      </p>
      <h3 className="text-base font-bold mb-3">
        {service.headline}
      </h3>
      <ul className="space-y-2 mb-4">
        {service.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-white/80">
            <SolarIcon name="check" className="w-4 h-4 text-white/60 flex-shrink-0 mt-0.5" />
            {bullet}
          </li>
        ))}
      </ul>
      <Link
        href={service.url}
        onClick={() => analytics.ctaClick(`sidebar_${service.analyticsEvent}`, service.url)}
        className="flex items-center justify-center gap-2 w-full py-2.5 bg-white text-ajax-purple text-sm font-bold uppercase tracking-wider hover:bg-ajax-surface transition-colors"
      >
        {service.ctaText}
        <SolarIcon name="arrow-right" className="w-4 h-4" />
      </Link>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. RelatedServicesStrip — Service cards at end of article
// ─────────────────────────────────────────────────────────────────────────────

interface RelatedServicesStripProps {
  category: string | null;
}

export function RelatedServicesStrip({ category }: RelatedServicesStripProps) {
  const primaryService = getServiceForCategory(category);

  // Build list: primary service first, then others (no duplicates)
  const services: Array<{ id: string } & ServiceMapping> = [];
  const primaryId = ALL_SERVICES.find(s => s.url === primaryService.url)?.id || 'primary';

  services.push({ id: primaryId, ...primaryService });

  for (const s of ALL_SERVICES) {
    if (s.url !== primaryService.url && services.length < 3) {
      services.push(s);
    }
  }

  return (
    <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-ajax-black/10 dark:border-white/10">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-7 bg-ajax-purple" />
        <h3 className="text-base sm:text-lg font-bold text-ajax-black dark:text-ajax-white">
          Serviços Relacionados
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.id}
              href={service.url}
              onClick={() => analytics.ctaClick(`strip_${service.analyticsEvent}`, service.url)}
              className="group p-4 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/5 dark:border-white/5 hover:border-ajax-purple/30 dark:hover:border-ajax-purple/20 transition-all hover:shadow-[4px_4px_0px_#5E17EB]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center group-hover:bg-ajax-purple/20 dark:group-hover:bg-ajax-purple/30 transition-colors">
                  <Icon className="w-4.5 h-4.5 text-ajax-purple" />
                </div>
                <h4 className="text-sm font-bold text-ajax-black dark:text-ajax-white group-hover:text-ajax-purple transition-colors">
                  {service.headline}
                </h4>
              </div>
              <p className="text-xs text-ajax-black/55 dark:text-ajax-white/55 mb-3 line-clamp-2">
                {service.description}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-ajax-purple uppercase tracking-wider group-hover:gap-2 transition-all">
                {service.ctaText}
                <SolarIcon name="arrow-right" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. ScrollTriggeredCTA — Bottom bar that appears at 60% read progress
// ─────────────────────────────────────────────────────────────────────────────

interface ScrollTriggeredCTAProps {
  readProgress: number;
  category: string | null;
}

export function ScrollTriggeredCTA({ readProgress, category }: ScrollTriggeredCTAProps) {
  const [dismissed, setDismissed] = useState(false);
  const service = getServiceForCategory(category);

  // Check sessionStorage on mount
  useEffect(() => {
    try {
      if (sessionStorage.getItem('ajax_scroll_cta_dismissed') === '1') {
        setDismissed(true);
      }
    } catch { /* sessionStorage not available */ }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem('ajax_scroll_cta_dismissed', '1');
    } catch { /* sessionStorage not available */ }
  };

  const isVisible = readProgress > 60 && !dismissed;

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ease-out",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="bg-ajax-black dark:bg-ajax-depth border-t-2 border-ajax-purple">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <p className="hidden sm:block text-sm text-white/80 flex-1 min-w-0">
            Gostou deste conteúdo? <span className="text-white font-medium">Veja como a Ajax Hub pode ajudar seu negócio.</span>
          </p>
          <p className="sm:hidden text-xs text-white/80 flex-1 min-w-0">
            <span className="text-white font-medium">A Ajax Hub pode ajudar seu negócio</span>
          </p>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href={service.url}
              onClick={() => analytics.ctaClick(`scroll_${service.analyticsEvent}`, service.url)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-ajax-purple hover:bg-ajax-purple/90 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              <span className="hidden sm:inline">{service.ctaText}</span>
              <span className="sm:hidden">Consulta Grátis</span>
              <SolarIcon name="arrow-right" className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleDismiss}
              className="p-2 text-white/50 hover:text-white/80 transition-colors"
              aria-label="Fechar"
            >
              <SolarIcon name="x" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
