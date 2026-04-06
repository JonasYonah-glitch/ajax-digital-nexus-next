'use client';

import { SolarIcon } from '@/components/ui/Icon';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServicePageSchema, BreadcrumbSchema, FAQSchema } from '@/components/StructuredData';
import { SERVICE_PAGES_SEO } from '@/config/seo';
import { analytics } from '@/hooks/useAnalytics';

const seoConfig = SERVICE_PAGES_SEO.websiteDevelopment;

const features = seoConfig.features;

const technologies = [
  { name: 'React', description: 'Interface moderna e interativa' },
  { name: 'Next.js', description: 'Performance e SEO otimizados' },
  { name: 'TypeScript', description: 'Código seguro e escalável' },
  { name: 'Tailwind CSS', description: 'Design responsivo e elegante' },
];

export default function WebsiteDevelopment() {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        url={seoConfig.path}
      />
      <ServicePageSchema
        name="Criação de Sites Profissionais"
        description={seoConfig.description}
        url={seoConfig.path}
        features={features}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Início', url: '/' },
          { name: 'Serviços', url: '/#services' },
          { name: 'Criação de Sites', url: seoConfig.path },
        ]}
      />
      <FAQSchema
        faqs={[
          { question: 'Quanto custa criar um site em Florianópolis?', answer: 'O investimento varia de R$ 2.000 a R$ 15.000 dependendo da complexidade. Sites institucionais simples custam menos, enquanto e-commerces e sistemas personalizados têm valores maiores. Oferecemos consultoria gratuita para orçamento.' },
          { question: 'Quanto tempo leva para criar um site profissional?', answer: 'O prazo médio é de 2 a 6 semanas, dependendo do projeto. Landing pages podem ficar prontas em 1 semana, sites institucionais em 2-3 semanas, e e-commerces em 4-6 semanas.' },
          { question: 'O site será responsivo e funcionará no celular?', answer: 'Sim! Todos os nossos sites são desenvolvidos com design mobile-first, garantindo experiência perfeita em smartphones, tablets e desktops.' },
          { question: 'O site terá boa posição no Google?', answer: 'Sim! Aplicamos técnicas de SEO on-page, otimização de performance e structured data para garantir boa indexação e posicionamento no Google.' },
        ]}
      />

      <div className="min-h-screen bg-ajax-white dark:bg-ajax-black">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-64 h-64 bg-ajax-purple/10 filter blur-[80px]" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-ajax-purple/5 filter blur-[80px]" />
        </div>

        <main className="relative z-10 pt-8 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            {/* Breadcrumbs */}
            <PageBreadcrumbs
              items={[
                { label: 'Serviços', href: '/#services' },
                { label: 'Criação de Sites' },
              ]}
              className="mb-8"
            />

            {/* Hero Section */}
            <section className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-ajax-purple/10 dark:bg-ajax-purple/20 px-4 py-2 text-ajax-purple dark:text-[#7B3FFF] text-sm font-medium mb-6">
                <SolarIcon name="globe" className="w-4 h-4" />
                Criação de Sites
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-ajax-black dark:text-ajax-white">
                Sites Profissionais que{' '}
                <span className="text-ajax-purple">
                  Convertem
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-3xl mx-auto mb-8">
                Desenvolvemos sites modernos, responsivos e otimizados para SEO que transformam visitantes em clientes.
                Presença digital profissional para sua empresa em Florianópolis e região.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/agendamento" onClick={() => analytics.ctaClick('website_solicitar_orcamento', '/agendamento')}>
                  <Button size="lg" className="bg-ajax-purple hover:bg-ajax-purple/90 text-white px-8">
                    Solicitar Orçamento
                    <SolarIcon name="arrow-right" className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => analytics.ctaClick('website_falar_especialista', '/contact')}>
                  <Button size="lg" variant="outline" className="px-8">
                    Falar com Especialista
                  </Button>
                </Link>
              </div>
            </section>

            {/* Features Grid */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                O que está incluso
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                      <SolarIcon name="check" className="w-4 h-4 text-ajax-purple" />
                    </div>
                    <span className="text-ajax-black/70 dark:text-ajax-white/70 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Technologies */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                Tecnologias Utilizadas
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="p-6 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth text-center transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="w-12 h-12 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center mx-auto mb-3">
                      <SolarIcon name="code" className="w-6 h-6 text-ajax-purple" />
                    </div>
                    <h3 className="font-semibold text-ajax-black dark:text-ajax-white mb-2">{tech.name}</h3>
                    <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60">{tech.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="text-center p-8 bg-ajax-purple">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Pronto para ter um site profissional?
              </h2>
              <p className="text-ajax-white/80 mb-6 max-w-2xl mx-auto">
                Agende uma consultoria gratuita e descubra como podemos transformar sua presença digital.
              </p>
              <Link href="/agendamento" onClick={() => analytics.ctaClick('website_agendar_consultoria', '/agendamento')}>
                <Button size="lg" variant="secondary" className="px-8">
                  Agendar Consultoria Gratuita
                  <SolarIcon name="arrow-right" className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
