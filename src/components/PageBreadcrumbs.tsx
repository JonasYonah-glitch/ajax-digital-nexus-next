'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
}

// Mapeamento de rotas para labels SEO-friendly
const routeLabels: Record<string, { pt: string; en: string }> = {
  '/': { pt: 'Início', en: 'Home' },
  '/contact': { pt: 'Contato', en: 'Contact' },
  '/agendamento': { pt: 'Agendar Consultoria', en: 'Book Consultation' },
  '/faq': { pt: 'Perguntas Frequentes', en: 'FAQ' },
  '/terms': { pt: 'Termos de Uso', en: 'Terms of Use' },
  '/privacy': { pt: 'Política de Privacidade', en: 'Privacy Policy' },
  '/cliente': { pt: 'Painel do Cliente', en: 'Client Panel' },
  '/cliente/agendamentos': { pt: 'Meus Agendamentos', en: 'My Bookings' },
};

export function PageBreadcrumbs({ items, className = '' }: PageBreadcrumbsProps) {
  const pathname = usePathname();
  const { language } = useLanguage();

  // Se items não fornecidos, gerar automaticamente baseado na rota
  const breadcrumbItems: BreadcrumbItem[] = items || (() => {
    const pathSegments = pathname.split('/').filter(Boolean);
    const generatedItems: BreadcrumbItem[] = [];

    let currentPath = '';
    for (const segment of pathSegments) {
      currentPath += `/${segment}`;
      const routeLabel = routeLabels[currentPath];
      if (routeLabel) {
        generatedItems.push({
          label: language === 'pt' ? routeLabel.pt : routeLabel.en,
          href: currentPath,
        });
      }
    }

    // Remover href do último item (página atual)
    if (generatedItems.length > 0) {
      generatedItems[generatedItems.length - 1].href = undefined;
    }

    return generatedItems;
  })();

  // Não mostrar breadcrumbs na home
  if (pathname === '/' || breadcrumbItems.length === 0) {
    return null;
  }

  // Schema.org BreadcrumbList para SEO
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: language === 'pt' ? 'Início' : 'Home',
        item: 'https://ajax.dev.br',
      },
      ...breadcrumbItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.label,
        ...(item.href ? { item: `https://ajax.dev.br${item.href}` } : {}),
      })),
    ],
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Visual Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className={`py-3 px-4 ${className}`}
      >
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ajax-black/55 dark:text-ajax-white/55">
          {/* Home */}
          <li className="inline-flex items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-ajax-purple dark:hover:text-[#7B3FFF] transition-colors"
              aria-label={language === 'pt' ? 'Ir para página inicial' : 'Go to homepage'}
            >
              <SolarIcon name="home" className="w-4 h-4" />
              <span className="sr-only sm:not-sr-only">
                {language === 'pt' ? 'Início' : 'Home'}
              </span>
            </Link>
          </li>

          {/* Separator after Home */}
          <li role="presentation" aria-hidden="true">
            <SolarIcon name="chevron-right" className="w-4 h-4 text-ajax-black/50 dark:text-ajax-white/50" />
          </li>

          {/* Dynamic Items */}
          {breadcrumbItems.map((item, index) => (
            <li key={index} className="inline-flex items-center gap-1.5">
              {item.href ? (
                <>
                  <Link
                    href={item.href}
                    className="hover:text-ajax-purple dark:hover:text-[#7B3FFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                  {index < breadcrumbItems.length - 1 && (
                    <SolarIcon name="chevron-right" className="w-4 h-4 text-ajax-black/50 dark:text-ajax-white/50" />
                  )}
                </>
              ) : (
                <span
                  className="font-medium text-ajax-black dark:text-ajax-white"
                  aria-current="page"
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
