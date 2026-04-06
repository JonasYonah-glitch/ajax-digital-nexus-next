'use client';

import { useRef } from 'react';
import { SolarIcon } from '@/components/ui/Icon';
import { useGSAP } from '@gsap/react';
import { gsap, SplitText } from '@/lib/gsap-setup';
import { Button } from '@/components/ui/button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useRouter } from 'next/navigation';
import { analytics } from '@/hooks/useAnalytics';

export function HeroContent() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const router = useRouter();
  const isDark = theme === 'dark';
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const accentLineRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleGoToBooking = () => {
    analytics.ctaClick('hero_agendar_consulta', '/agendamento');
    router.push('/agendamento');
  };

  const handleViewServices = () => {
    analytics.ctaClick('hero_ver_servicos', '#services');
    const el = document.getElementById('services');
    if (el) {
      const pos = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  const handleSocialClick = (platform: string, url: string) => {
    analytics.externalLink(url);
    analytics.buttonClick(`social_${platform}`, 'hero');
  };

  const logoSrc = isDark
    ? '/img/logo ajax hub branco.svg'
    : '/img/logo ajax hub preto.svg';

  useGSAP(() => {
    // Hide everything initially
    gsap.set([badgeRef.current, subtitleRef.current, ctaRef.current, bottomRef.current], {
      opacity: 0,
    });
    gsap.set(accentLineRef.current, { scaleX: 0, transformOrigin: 'left' });
    gsap.set(badgeRef.current, { x: -30, skewX: -5 });
    gsap.set(subtitleRef.current, {
      clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
    });

    // SplitText
    const titleSplit = new SplitText(titleRef.current!, { type: 'chars,words' });
    const highlightSplit = new SplitText(highlightRef.current!, { type: 'chars,words' });

    gsap.set(titleSplit.chars, { opacity: 0, y: 50, rotationX: -90 });
    gsap.set(highlightSplit.chars, { opacity: 0, y: 50, rotationX: -90, skewX: -8 });

    // Main timeline — orchestrated entrance
    const tl = gsap.timeline({ delay: 0.4 });

    // Badge slides in with skew correction
    tl.to(badgeRef.current, {
      opacity: 1,
      x: 0,
      skewX: 0,
      duration: 0.5,
      ease: 'power3.out',
    });

    // Title chars — 3D flip reveal
    tl.to(titleSplit.chars, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.7,
      stagger: 0.02,
      ease: 'back.out(1.4)',
    }, '-=0.2');

    // Highlight chars — with skew identity
    tl.to(highlightSplit.chars, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      skewX: 0,
      duration: 0.7,
      stagger: 0.025,
      ease: 'back.out(1.4)',
    }, '-=0.4');

    // Accent line extends with overshoot
    tl.to(accentLineRef.current, {
      scaleX: 1,
      duration: 0.7,
      ease: 'elastic.out(1, 0.5)',
    }, '-=0.5');

    // Subtitle wipes in
    tl.to(subtitleRef.current, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      opacity: 1,
      duration: 0.7,
      ease: 'power3.inOut',
    }, '-=0.4');

    // CTA container visible, then buttons pop in
    tl.set(ctaRef.current, { opacity: 1 });
    tl.fromTo(
      ctaRef.current!.children,
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.12,
        ease: 'back.out(1.6)',
      },
      '-=0.3'
    );

    // Bottom row (social + brand) slides up
    tl.fromTo(bottomRef.current, {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
    }, '-=0.2');

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 sm:pt-28 md:pt-32 lg:pt-40 pb-12 sm:pb-16">
      <div className="max-w-3xl">
        {/* Badge */}
        <div ref={badgeRef} className="mb-5 sm:mb-6">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] sm:text-xs font-extrabold tracking-[0.2em] uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 border border-ajax-purple/25 dark:border-ajax-purple/35 text-ajax-purple"
            style={{ clipPath: 'polygon(3% 0%, 100% 0%, 97% 100%, 0% 100%)' }}
          >
            <span className="w-1.5 h-1.5 bg-ajax-purple rounded-full animate-pulse" />
            Florianópolis, SC
          </span>
        </div>

        {/* Title — large, bold, unmissable */}
        <h1 className="text-left mb-4 sm:mb-5" style={{ perspective: '800px' }}>
          <span
            ref={titleRef}
            className="text-ajax-black dark:text-ajax-white block text-[clamp(2rem,6vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
          >
            {t('hero.title')}
          </span>
          <span
            ref={highlightRef}
            className="text-ajax-purple dark:text-[#7B3FFF] block mt-1 sm:mt-2 text-[clamp(2rem,6vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
          >
            {t('hero.title.highlight')}
          </span>
          <span
            ref={accentLineRef}
            className="block w-16 sm:w-24 md:w-32 lg:w-40 h-1 bg-ajax-purple mt-3 sm:mt-4"
          />
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-left text-sm sm:text-base md:text-lg lg:text-xl text-ajax-black/65 dark:text-ajax-white/65 mb-8 sm:mb-10 md:mb-12 max-w-lg lg:max-w-xl leading-relaxed font-medium"
        >
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 mb-10 sm:mb-12">
          <MagneticButton>
            <Button
              onClick={handleGoToBooking}
              size="lg"
              className="group relative overflow-hidden bg-ajax-purple hover:bg-ajax-purple text-white px-6 sm:px-8 py-4 sm:py-5 text-xs sm:text-sm font-bold uppercase tracking-wider border-2 border-ajax-purple shadow-hard-sm hover:shadow-hard hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-300 btn-shimmer"
            >
              <span className="flex items-center gap-2">
                {t('hero.cta')}
                <SolarIcon name="arrow-right" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Button>
          </MagneticButton>

          <Button
            variant="outline"
            size="lg"
            onClick={handleViewServices}
            className="group bg-transparent border-2 border-ajax-black/20 dark:border-ajax-white/20 text-ajax-black dark:text-ajax-white hover:border-ajax-purple hover:text-ajax-purple px-6 sm:px-8 py-4 sm:py-5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-200 hover:shadow-hard-purple-sm hover:translate-x-[-2px] hover:translate-y-[-2px]"
          >
            {t('hero.ctaSecondary')}
          </Button>
        </div>

        {/* Bottom row: social + brand */}
        <div ref={bottomRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 mb-10 sm:mb-12">
          {/* Social */}
          <div className="flex items-center gap-3">
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-ajax-black/50 dark:text-ajax-white/50">
              {t('hero.followUs')}
            </span>
            <a
              href="https://www.instagram.com/ajax_hub/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSocialClick('instagram', 'https://www.instagram.com/ajax_hub/')}
              className="flex items-center justify-center w-11 h-11 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 text-ajax-black/60 dark:text-ajax-white/60 hover:bg-ajax-purple hover:text-white hover:border-ajax-purple transition-colors duration-200"
              aria-label="Instagram"
            >
              <SolarIcon name="instagram" className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/ajax-hub/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSocialClick('linkedin', 'https://www.linkedin.com/company/ajax-hub/')}
              className="flex items-center justify-center w-11 h-11 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 text-ajax-black/60 dark:text-ajax-white/60 hover:bg-ajax-purple hover:text-white hover:border-ajax-purple transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <SolarIcon name="linkedin" className="w-4 h-4" />
            </a>
          </div>

          {/* Brand */}
          <div className="relative group flex items-center gap-3 px-4 py-2.5 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 transition-colors duration-200 hover:border-ajax-purple/30 dark:hover:border-ajax-purple/50">
            <div className="absolute top-0 right-0 w-4 h-4 overflow-hidden">
              <div className="w-0 h-0 border-t-[16px] border-t-ajax-purple/15 dark:border-t-ajax-white/8 border-l-[16px] border-l-transparent" />
            </div>
            <img src={logoSrc} alt="Ajax Hub" className="h-5 sm:h-6 w-auto" width="100" height="24" />
            <div className="w-px h-4 bg-ajax-black/15 dark:bg-white/15" />
            <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] text-ajax-black/50 dark:text-ajax-white/50">
              {t('hero.brandTagline')}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
