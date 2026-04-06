'use client';

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { ThemeToggle } from './ThemeToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from 'next-themes';
import { useAuth } from '@/hooks/useAuth';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { analytics } from '@/hooks/useAnalytics';

const LanguageSelector = lazy(() => import('./LanguageSelector').then(m => ({ default: m.LanguageSelector })));
const UserDropdown = lazy(() => import('./UserDropdown').then(m => ({ default: m.UserDropdown })));

function MobileMenu({
  isOpen,
  onClose,
  navItems,
  user,
  isActive,
  onNavClick,
  onSignOut,
  isAdmin,
  t,
  onNavigate,
}: {
  isOpen: boolean;
  onClose: () => void;
  navItems: { href: string; label: string; isSection: boolean }[];
  user: any;
  isActive: (href: string) => boolean;
  onNavClick: (href: string, isSection: boolean) => void;
  onSignOut: () => void;
  isAdmin: boolean;
  t: (key: string) => string;
  onNavigate: (path: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const menuContent = (
    <div
      className={`fixed inset-0 z-[99999] transition-all duration-300 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ajax-black/90 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 overflow-y-auto bg-ajax-black transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <button
          onClick={onClose}
          aria-label="Fechar menu"
          className="fixed top-6 right-6 p-3.5 bg-ajax-depth border border-white/10 text-white/90 cursor-pointer z-[100000] hover:bg-ajax-purple hover:border-ajax-purple transition-colors duration-200 min-w-[44px] min-h-[44px]"
        >
          <SolarIcon name="x" className="w-6 h-6" />
        </button>

        <div
          className={`mb-8 flex flex-col items-center transition-all duration-300 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
          style={{ transitionDelay: isOpen ? '100ms' : '0ms' }}
        >
          <div className="w-16 h-16 flex items-center justify-center p-3 mb-3 border-2 border-ajax-purple">
            <img src="/img/BRANCO.svg" alt="Ajax Hub" className="w-full h-full" width="64" height="64" />
          </div>
          <span className="text-2xl font-extrabold text-white uppercase tracking-wider">Ajax Hub</span>
        </div>

        {navItems.map((item, i) => (
          <button
            key={item.href}
            onClick={() => onNavClick(item.href, item.isSection)}
            style={{ transitionDelay: isOpen ? `${150 + i * 50}ms` : '0ms' }}
            className={`text-lg font-semibold uppercase tracking-wider py-4 px-6 w-full max-w-[16rem] text-center cursor-pointer transition-all duration-300 hover:-translate-x-1
              ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}
              ${isActive(item.href)
                ? 'text-white bg-ajax-purple border-2 border-ajax-purple'
                : 'text-white/80 bg-transparent border-2 border-white/10 hover:border-ajax-purple hover:text-ajax-purple'
              }`}
          >
            {item.label}
          </button>
        ))}

        <div
          className={`w-32 h-0.5 bg-ajax-purple my-4 transition-transform duration-500 origin-left ${isOpen ? 'scale-x-100' : 'scale-x-0'}`}
          style={{ transitionDelay: isOpen ? '400ms' : '0ms' }}
        />

        {user ? (
          <>
            {isAdmin && (
              <button
                onClick={() => onNavClick('/admin/noticias', false)}
                className="text-lg font-semibold uppercase tracking-wider text-white py-4 px-6 w-full max-w-[16rem] text-center bg-ajax-purple/20 border-2 border-ajax-purple/50 cursor-pointer flex items-center justify-center gap-2 transition-all duration-300 hover:bg-ajax-purple/30"
              >
                <SolarIcon name="shield" className="w-5 h-5" />
                Admin
              </button>
            )}
            <button
              onClick={() => onNavClick('/cliente', false)}
              className="text-lg font-semibold uppercase tracking-wider text-white/80 py-4 px-6 w-full max-w-[16rem] text-center bg-transparent border-2 border-white/10 cursor-pointer flex items-center justify-center gap-2 transition-all duration-300 hover:border-ajax-purple"
            >
              <SolarIcon name="user" className="w-5 h-5" />
              {t('client.title') || 'Painel do Cliente'}
            </button>
            <button
              onClick={onSignOut}
              className="text-lg font-semibold uppercase tracking-wider text-red-400 py-4 px-6 w-full max-w-[16rem] text-center bg-red-500/10 border-2 border-red-500/30 cursor-pointer flex items-center justify-center gap-2 transition-all duration-300 hover:bg-red-500/20"
            >
              <SolarIcon name="log-out" className="w-5 h-5" />
              {t('client.logout') || 'Sair'}
            </button>
          </>
        ) : (
          <button
            onClick={() => onNavClick('/auth', false)}
            className="text-lg font-semibold uppercase tracking-wider text-white/80 py-4 px-6 w-full max-w-[16rem] text-center bg-transparent border-2 border-white/10 cursor-pointer flex items-center justify-center gap-2 transition-all duration-300 hover:border-ajax-purple"
          >
            <SolarIcon name="user" className="w-5 h-5" />
            {t('nav.client') || 'Entrar'}
          </button>
        )}

        <div className="mt-4">
          <Suspense fallback={<div className="h-8 w-8" />}>
            <LanguageSelector variant="transparent" />
          </Suspense>
        </div>

        <button
          onClick={() => {
            onClose();
            onNavigate('/agendamento');
          }}
          className="mt-6 py-4 px-8 bg-ajax-purple text-white text-lg font-bold uppercase tracking-wider cursor-pointer border-2 border-ajax-purple flex items-center justify-center gap-2 shadow-hard-purple-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#5E17EB] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-150"
        >
          <SolarIcon name="calendar" className="w-5 h-5" />
          {t('nav.schedule') || 'Agendar Consulta'}
        </button>
      </div>
    </div>
  );

  return createPortal(menuContent, document.body);
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const { user, signOut } = useAuth();
  const { isAdmin } = useIsAdmin();
  const isDark = mounted ? resolvedTheme === 'dark' : true; // default dark until mounted

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => { document.body.classList.remove('overflow-hidden'); };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    header.style.transform = 'translateY(-80px)';
    header.style.transition = 'none';
    void header.offsetHeight;
    header.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    header.style.transform = 'translateY(0)';
  }, []);

  const navItems = [
    { href: '/', label: t('nav.home') || 'Inicio', isSection: false },
    { href: '/#services', label: t('nav.services') || 'Servicos', isSection: true },
    { href: '/#pricing', label: t('nav.pricing') || 'Precos', isSection: true },
    { href: '/#about', label: t('nav.about') || 'Sobre', isSection: true },
    { href: '/noticias', label: t('nav.news') || 'Noticias', isSection: false },
    { href: '/contact', label: t('nav.contact') || 'Contato', isSection: false },
  ];

  const scrollToSection = (sectionId: string) => {
    const headerOffset = 80;
    const doScroll = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        const pos = element.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(doScroll));
    setTimeout(doScroll, 500);
  };

  const handleNavClick = (href: string, isSection: boolean) => {
    setIsMobileMenuOpen(false);
    analytics.navClick(href, 'header');

    if (isSection) {
      const sectionId = href.replace('/#', '').replace('#', '');
      if (pathname !== '/') {
        router.push('/');
        setTimeout(() => scrollToSection(sectionId), 500);
      } else {
        scrollToSection(sectionId);
      }
    } else if (href === '/' && pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push(href);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setIsMobileMenuOpen(false);
    router.push('/');
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(href + '/');
  };

  const logoSrc = isDark
    ? '/img/logo ajax hub branco.svg'
    : '/img/logo ajax hub preto.svg';

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 py-2 bg-ajax-white/[0.98] dark:bg-ajax-black/[0.98] border-b border-ajax-black/15 dark:border-white/15"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <Link href="/" className="logo-container-geo group flex items-center gap-3">
              <img
                src={logoSrc}
                alt="Ajax Hub"
                width={150}
                height={48}
                className="h-10 sm:h-12 w-auto transition-opacity duration-300 group-hover:opacity-80"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href, item.isSection)}
                  className={`nav-link-geo ${isActive(item.href) ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <ThemeToggle />
                <Suspense fallback={<div className="h-8 w-8" />}>
                  <LanguageSelector />
                </Suspense>
              </div>

              {user ? (
                <Suspense fallback={<div className="h-10 w-24" />}>
                  <UserDropdown
                    user={user}
                    isAdmin={isAdmin}
                    onNavClick={handleNavClick}
                    onSignOut={handleSignOut}
                    t={t}
                  />
                </Suspense>
              ) : (
                <button
                  onClick={() => handleNavClick('/auth', false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-ajax-black/70 dark:text-ajax-white/70 border border-ajax-black/15 dark:border-white/15 hover:border-ajax-purple hover:text-ajax-purple transition-all duration-300"
                >
                  <SolarIcon name="user" className="w-4 h-4" />
                  {t('nav.client') || 'Entrar'}
                </button>
              )}

              <Link
                href="/agendamento"
                onClick={() => analytics.ctaClick('header_agendar', '/agendamento')}
                className="btn-cta-geo flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-150"
              >
                <SolarIcon name="calendar" className="w-4 h-4" />
                {t('nav.schedule') || 'Agendar'}
              </Link>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Abrir menu"
                className="action-btn-geo"
              >
                <SolarIcon name="menu" className="w-5 h-5 text-ajax-black dark:text-ajax-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
        user={user}
        isActive={isActive}
        onNavClick={handleNavClick}
        onSignOut={handleSignOut}
        isAdmin={isAdmin}
        t={t}
        onNavigate={(path) => router.push(path)}
      />
    </>
  );
}
