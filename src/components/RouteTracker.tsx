'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageView, analytics } from '@/hooks/useAnalytics';

// Map routes to page titles
const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/contact': 'Contato',
  '/auth': 'Login',
  '/reset-password': 'Redefinir Senha',
  '/agendamento': 'Agendamento',
  '/faq': 'FAQ',
  '/cliente': 'Área do Cliente',
  '/cliente/agendamentos': 'Meus Agendamentos',
  '/cliente/whatsapp': 'WhatsApp Chat',
  '/terms': 'Termos de Uso',
  '/privacy': 'Política de Privacidade',
  '/servicos/criacao-de-sites': 'Criação de Sites',
  '/servicos/automacao-ia': 'Automação com IA',
  '/servicos/ecommerce': 'E-commerce',
  '/noticias': 'Notícias',
};

// Sections to observe on the homepage
const OBSERVED_SECTIONS = ['services', 'about', 'pricing', 'team', 'guarantees', 'ai-chat'];

// Scroll depth milestones
const SCROLL_MILESTONES = [25, 50, 75, 100];

export function RouteTracker() {
  const pathname = usePathname();
  const firedScrollRef = useRef<Set<number>>(new Set());
  const firedSectionsRef = useRef<Set<string>>(new Set());

  // Page view tracking + scroll to top on route change
  useEffect(() => {
    const pageTitle = pageTitles[pathname] || document.title || 'Ajax Hub';
    trackPageView(pathname, pageTitle);

    // Scroll to top on route change (skip hash-based navigation)
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    // Reset scroll/section tracking on route change
    firedScrollRef.current.clear();
    firedSectionsRef.current.clear();
  }, [pathname]);

  // Scroll depth tracking (throttled with rAF)
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
          const pct = Math.round((scrollTop / docHeight) * 100);
          for (const milestone of SCROLL_MILESTONES) {
            if (pct >= milestone && !firedScrollRef.current.has(milestone)) {
              firedScrollRef.current.add(milestone);
              analytics.scrollDepth(milestone);
            }
          }
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Section visibility tracking (homepage)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = OBSERVED_SECTIONS
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !firedSectionsRef.current.has(entry.target.id)) {
            firedSectionsRef.current.add(entry.target.id);
            analytics.sectionView(entry.target.id);
          }
        }
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
