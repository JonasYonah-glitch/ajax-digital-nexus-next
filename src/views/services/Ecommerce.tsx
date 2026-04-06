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

const seoConfig = SERVICE_PAGES_SEO.ecommerce;

const features = [
  {
    icon: 'credit-card',
    title: 'Pagamentos Integrados',
    description: 'PIX, cartão de crédito, boleto e parcelamento com as principais bandeiras.',
  },
  {
    icon: 'truck',
    title: 'Gestão de Frete',
    description: 'Integração com Correios, transportadoras e cálculo automático de frete.',
  },
  {
    icon: 'bar-chart-3',
    title: 'Dashboard de Vendas',
    description: 'Relatórios completos, métricas de conversão e análise de performance.',
  },
  {
    icon: 'shield',
    title: 'Segurança Total',
    description: 'SSL, proteção contra fraudes e conformidade com LGPD.',
  },
];

const includes = [
  'Design responsivo e mobile-first',
  'Catálogo de produtos ilimitado',
  'Gestão de estoque automatizada',
  'Cupons e promoções',
  'Carrinho abandonado automático',
  'SEO otimizado para vendas',
  'Integração com marketplaces',
  'Painel administrativo completo',
  'Notificações automáticas por e-mail',
  'Relatórios de vendas detalhados',
];

const platforms = [
  { name: 'Shopify', description: 'Para lojas escaláveis' },
  { name: 'WooCommerce', description: 'Flexibilidade total com WordPress' },
  { name: 'Loja Própria', description: 'Desenvolvimento personalizado' },
  { name: 'Nuvemshop', description: 'Solução brasileira completa' },
];

export default function Ecommerce() {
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
        name="Criação de Loja Virtual e E-commerce"
        description={seoConfig.description}
        url={seoConfig.path}
        features={seoConfig.features}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Início', url: '/' },
          { name: 'Serviços', url: '/#services' },
          { name: 'E-commerce', url: seoConfig.path },
        ]}
      />
      <FAQSchema
        faqs={[
          { question: 'Quanto custa criar uma loja virtual em Florianópolis?', answer: 'O investimento varia de R$ 4.000 a R$ 25.000 dependendo da complexidade. Lojas simples custam menos, enquanto e-commerces com múltiplas integrações têm valores maiores. Consultoria gratuita disponível.' },
          { question: 'Quanto tempo leva para criar um e-commerce?', answer: 'O prazo médio é de 4 a 8 semanas. Lojas com catálogo pequeno ficam prontas em 4 semanas, enquanto e-commerces maiores com integrações levam 6-8 semanas.' },
          { question: 'Quais formas de pagamento posso aceitar?', answer: 'Integramos com Pix, cartões de crédito/débito, boleto bancário, e gateways como Mercado Pago, PagSeguro, Stripe e outros. Parcelamento em até 12x disponível.' },
          { question: 'O e-commerce terá cálculo de frete automático?', answer: 'Sim! Integramos com Correios, Melhor Envio, Jadlog e outras transportadoras. O cliente visualiza opções e prazos de entrega automaticamente.' },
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
                { label: 'E-commerce' },
              ]}
              className="mb-8"
            />

            {/* Hero Section */}
            <section className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-ajax-purple/10 dark:bg-ajax-purple/20 px-4 py-2 text-ajax-purple dark:text-[#7B3FFF] text-sm font-medium mb-6">
                <SolarIcon name="shopping-cart" className="w-4 h-4" />
                E-commerce
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-ajax-black dark:text-ajax-white">
                Sua Loja Virtual{' '}
                <span className="text-ajax-purple">
                  Profissional
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-3xl mx-auto mb-8">
                Desenvolva sua loja virtual com todos os recursos para vender online.
                E-commerce completo com pagamentos, frete e gestão integrada para empresas em Florianópolis.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/agendamento" onClick={() => analytics.ctaClick('ecommerce_criar_loja', '/agendamento')}>
                  <Button size="lg" className="bg-ajax-purple hover:bg-ajax-purple/90 text-white px-8">
                    Criar Minha Loja
                    <SolarIcon name="arrow-right" className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => analytics.ctaClick('ecommerce_falar_especialista', '/contact')}>
                  <Button size="lg" variant="outline" className="px-8">
                    Falar com Especialista
                  </Button>
                </Link>
              </div>
            </section>

            {/* Features Grid */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                Recursos essenciais para vender
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="p-6 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth text-center transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="w-12 h-12 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center mx-auto mb-4">
                      <SolarIcon name={feature.icon} className="w-6 h-6 text-ajax-purple" />
                    </div>
                    <h3 className="font-semibold text-ajax-black dark:text-ajax-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* What's Included */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                O que está incluso
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {includes.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                      <SolarIcon name="check" className="w-4 h-4 text-ajax-purple" />
                    </div>
                    <span className="text-ajax-black/70 dark:text-ajax-white/70">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Platforms */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                Plataformas que trabalhamos
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {platforms.map((platform, index) => (
                  <div
                    key={index}
                    className="p-6 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth text-center transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="w-12 h-12 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center mx-auto mb-3">
                      <SolarIcon name="smartphone" className="w-6 h-6 text-ajax-purple" />
                    </div>
                    <h3 className="font-semibold text-ajax-black dark:text-ajax-white mb-2">{platform.name}</h3>
                    <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60">{platform.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="text-center p-8 bg-ajax-purple">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Pronto para vender online?
              </h2>
              <p className="text-ajax-white/80 mb-6 max-w-2xl mx-auto">
                Agende uma consultoria gratuita e descubra a melhor solução de e-commerce para seu negócio.
              </p>
              <Link href="/agendamento" onClick={() => analytics.ctaClick('ecommerce_agendar_consultoria', '/agendamento')}>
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
