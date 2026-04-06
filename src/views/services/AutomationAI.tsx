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

const seoConfig = SERVICE_PAGES_SEO.automationAI;

const benefits = [
  {
    icon: 'clock',
    title: 'Economia de Tempo',
    description: 'Automatize tarefas repetitivas e libere sua equipe para atividades estratégicas.',
  },
  {
    icon: 'trending-up',
    title: 'Aumento de Produtividade',
    description: 'Processos mais rápidos e eficientes com menos erros humanos.',
  },
  {
    icon: 'message-square',
    title: 'Atendimento 24/7',
    description: 'Chatbots inteligentes que atendem seus clientes a qualquer hora.',
  },
  {
    icon: 'database',
    title: 'Integração de Sistemas',
    description: 'Conecte suas ferramentas e unifique seus dados automaticamente.',
  },
];

const solutions = [
  'Chatbots inteligentes para atendimento ao cliente',
  'Automação de WhatsApp Business',
  'Integração com CRM e ERP',
  'Automação de processos de vendas',
  'Análise de dados com IA',
  'Geração de relatórios automáticos',
  'Automação de e-mail marketing',
  'Workflows personalizados',
];

const useCases = [
  {
    title: 'E-commerce',
    description: 'Automação de atendimento, rastreamento de pedidos e recomendações personalizadas.',
  },
  {
    title: 'Clínicas e Consultórios',
    description: 'Agendamento automático, lembretes de consulta e gestão de prontuários.',
  },
  {
    title: 'Imobiliárias',
    description: 'Qualificação de leads, envio de imóveis compatíveis e follow-up automático.',
  },
  {
    title: 'Escritórios de Advocacia',
    description: 'Triagem de clientes, gestão de prazos processuais e geração de documentos.',
  },
];

export default function AutomationAI() {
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
        name="Automação com Inteligência Artificial"
        description={seoConfig.description}
        url={seoConfig.path}
        features={seoConfig.features}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Início', url: '/' },
          { name: 'Serviços', url: '/#services' },
          { name: 'Automação com IA', url: seoConfig.path },
        ]}
      />
      <FAQSchema
        faqs={[
          { question: 'Quanto custa implementar automação com IA na minha empresa?', answer: 'O investimento varia de R$ 3.000 a R$ 30.000 dependendo da complexidade. Chatbots simples custam menos, enquanto integrações completas com CRM/ERP têm valores maiores. Oferecemos consultoria gratuita.' },
          { question: 'Quanto tempo leva para implementar um chatbot?', answer: 'Chatbots básicos ficam prontos em 1-2 semanas. Soluções com IA conversacional avançada e integrações levam de 3-6 semanas dependendo da complexidade.' },
          { question: 'A automação funciona com WhatsApp Business?', answer: 'Sim! Integramos com WhatsApp Business API oficial, permitindo automação de atendimento, envio de notificações, qualificação de leads e muito mais.' },
          { question: 'Quanto posso economizar com automação?', answer: 'Empresas relatam economia de 40-70% em custos operacionais de atendimento, além de aumento de 30% em conversão de leads com atendimento 24/7.' },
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
                { label: 'Automação com IA' },
              ]}
              className="mb-8"
            />

            {/* Hero Section */}
            <section className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-ajax-purple/10 dark:bg-ajax-purple/20 px-4 py-2 text-ajax-purple dark:text-[#7B3FFF] text-sm font-medium mb-6">
                <SolarIcon name="bot" className="w-4 h-4" />
                Automação com IA
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-ajax-black dark:text-ajax-white">
                Automatize seu Negócio com{' '}
                <span className="text-ajax-purple">
                  Inteligência Artificial
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-3xl mx-auto mb-8">
                Transforme processos manuais em fluxos automatizados inteligentes.
                Reduza custos, elimine erros e escale seu negócio em Florianópolis com soluções de IA.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/agendamento" onClick={() => analytics.ctaClick('automation_quero_automatizar', '/agendamento')}>
                  <Button size="lg" className="bg-ajax-purple hover:bg-ajax-purple/90 text-white px-8">
                    Quero Automatizar
                    <SolarIcon name="arrow-right" className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => analytics.ctaClick('automation_falar_especialista', '/contact')}>
                  <Button size="lg" variant="outline" className="px-8">
                    Falar com Especialista
                  </Button>
                </Link>
              </div>
            </section>

            {/* Benefits Grid */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                Por que automatizar?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="p-6 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth text-center transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="w-12 h-12 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center mx-auto mb-4">
                      <SolarIcon name={benefit.icon} className="w-6 h-6 text-ajax-purple" />
                    </div>
                    <h3 className="font-semibold text-ajax-black dark:text-ajax-white mb-2">{benefit.title}</h3>
                    <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Solutions List */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                Soluções que oferecemos
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {solutions.map((solution, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                      <SolarIcon name="zap" className="w-4 h-4 text-ajax-purple" />
                    </div>
                    <span className="text-ajax-black/70 dark:text-ajax-white/70">{solution}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Use Cases */}
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-ajax-black dark:text-ajax-white">
                Casos de uso por segmento
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className="p-6 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth transition-all duration-300 hover:border-ajax-purple/30"
                  >
                    <h3 className="font-semibold text-lg text-ajax-black dark:text-ajax-white mb-2">{useCase.title}</h3>
                    <p className="text-ajax-black/60 dark:text-ajax-white/60">{useCase.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="text-center p-8 bg-ajax-purple">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Pronto para automatizar seu negócio?
              </h2>
              <p className="text-ajax-white/80 mb-6 max-w-2xl mx-auto">
                Agende uma consultoria gratuita e descubra como a IA pode transformar sua empresa.
              </p>
              <Link href="/agendamento" onClick={() => analytics.ctaClick('automation_agendar_consultoria', '/agendamento')}>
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
