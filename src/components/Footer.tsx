'use client';

import { lazy, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';
import { analytics } from '@/hooks/useAnalytics';

const LanguageSelector = lazy(() => import('./LanguageSelector').then(m => ({ default: m.LanguageSelector })));

const FooterLink = ({ href, children, className, ariaLabel }: { href: string, children: React.ReactNode, className?: string, ariaLabel?: string }) => {
  const router = useRouter();
  const pathname = usePathname();

  const defaultClassName = "text-xs text-ajax-white/60 hover:text-ajax-purple transition-colors duration-300 cursor-pointer uppercase tracking-wider font-semibold";

  if (href.startsWith('#') || href.startsWith('/#')) {
    const sectionId = href.replace('/#', '').replace('#', '');
    const handleClick = (e: React.MouseEvent) => {
      e.preventDefault();
      analytics.navClick(href, 'footer');
      if (pathname !== '/') {
        router.push('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    return (
      <button onClick={handleClick} className={`${defaultClassName} ${className || ''}`} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }

  return (
    <Link
      href={href}
      onClick={() => analytics.navClick(href, 'footer')}
      className={`${defaultClassName} ${className || ''}`}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
};

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const logoSrc = '/img/logo ajax hub branco.svg';

  const mainLinks = [
    { href: '/noticias', labelKey: 'footer.news', defaultLabel: 'Noticias', ariaKey: 'footer.aria.newsLink' },
    { href: '/contact', labelKey: 'footer.contact', defaultLabel: 'Contato', ariaKey: 'footer.aria.contact' },
    { href: '/#services', labelKey: 'footer.services', defaultLabel: 'Servicos', ariaKey: 'footer.aria.servicesLink' },
    { href: '/#about', labelKey: 'footer.about', defaultLabel: 'Sobre Nos', ariaKey: 'footer.aria.aboutLink' },
  ];

  const legalLinks = [
    { href: '/terms', labelKey: 'footer.terms', defaultLabel: 'Termos', ariaKey: 'footer.aria.terms' },
    { href: '/privacy', labelKey: 'footer.privacy', defaultLabel: 'Privacidade', ariaKey: 'footer.aria.privacy' },
  ];

  const contactMethods = [
    {
      href: 'mailto:contato@ajax.dev.br',
      iconName: 'mail',
      ariaKey: 'footer.aria.email',
      defaultAria: 'Enviar email para Ajax Hub',
      target: undefined as string | undefined,
    },
    {
      href: 'https://wa.me/554896249916?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ajax%20Hub.',
      iconName: 'message-circle',
      target: '_blank' as string | undefined,
      ariaKey: 'footer.aria.whatsapp',
      defaultAria: 'Contatar Ajax Hub via WhatsApp',
    },
  ];

  const socialLinks = [
    {
      href: 'https://www.instagram.com/ajax_hub/',
      iconName: 'instagram',
      ariaKey: 'footer.aria.instagram',
      defaultAria: 'Visitar Instagram da Ajax Hub',
    },
    {
      href: 'https://www.linkedin.com/company/ajax-hub/',
      iconName: 'linkedin',
      ariaKey: 'footer.aria.linkedin',
      defaultAria: 'Visitar LinkedIn da Ajax Hub',
    },
  ];

  return (
    <footer className="bg-ajax-black text-ajax-white/60 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-ajax-purple" />
      <div className="absolute top-1 left-0 w-[200px] h-px bg-ajax-purple/30" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6 sm:mb-8">
          <Link href="/" aria-label={t('footer.aria.goHome') || 'Ir para a pagina inicial Ajax Hub'} className="inline-flex items-center space-x-3 group">
            <img
              src={logoSrc}
              alt={t('footer.logoAlt') || 'Ajax Hub'}
              width={150}
              height={48}
              className="h-10 sm:h-12 w-auto transition-opacity duration-300 group-hover:opacity-80"
              loading="lazy"
            />
          </Link>

          <p className="text-xs text-center sm:text-left text-ajax-white/70 hidden md:block lg:max-w-xs uppercase tracking-wider font-semibold">
            {t('footer.slogan') || 'Inovacao digital ao seu alcance.'}
          </p>

          <div className="flex items-center space-x-2">
            {contactMethods.map((method) => (
              <a
                key={method.href}
                href={method.href}
                target={method.target}
                rel={method.target ? 'noopener noreferrer' : undefined}
                aria-label={t(method.ariaKey) || method.defaultAria}
                className="p-2.5 text-ajax-white/60 hover:text-ajax-purple hover:bg-ajax-purple/10 border border-transparent hover:border-ajax-purple/30 hover:-translate-y-0.5 transition-all duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
                onClick={() => {
                  if (method.href.includes('wa.me')) analytics.whatsappClick('footer');
                  else analytics.buttonClick('contact_email', 'footer');
                }}
              >
                <SolarIcon name={method.iconName} className="w-4 h-4" />
              </a>
            ))}
            {socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(social.ariaKey) || social.defaultAria}
                className="p-2.5 text-ajax-white/60 hover:text-ajax-purple hover:bg-ajax-purple/10 border border-transparent hover:border-ajax-purple/30 hover:-translate-y-0.5 transition-all duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
                onClick={() => analytics.externalLink(social.href)}
              >
                <SolarIcon name={social.iconName} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-y-4 gap-x-6 pt-6 border-t border-ajax-white/15">
          <p className="text-xs text-ajax-white/70 text-center md:text-left uppercase tracking-wider">
            &copy; {currentYear} {t('footer.brandName') || 'Ajax Hub'}. {t('footer.rights') || 'Todos os direitos reservados.'}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 sm:gap-x-4 gap-y-2">
            {mainLinks.map(link => (
              <FooterLink key={link.href} href={link.href} ariaLabel={t(link.ariaKey) || link.defaultLabel}>
                {t(link.labelKey) || link.defaultLabel}
              </FooterLink>
            ))}
            <span className="text-ajax-white/20 hidden sm:inline">|</span>
            {legalLinks.map(link => (
              <FooterLink key={link.href} href={link.href} ariaLabel={t(link.ariaKey) || link.defaultLabel}>
                {t(link.labelKey) || link.defaultLabel}
              </FooterLink>
            ))}
            <div className="sm:border-l border-ajax-white/15 sm:pl-3 sm:ml-1">
              <Suspense fallback={<div className="h-8 w-8" />}>
                <LanguageSelector />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
