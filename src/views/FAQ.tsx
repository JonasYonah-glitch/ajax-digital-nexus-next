'use client';


import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';
import { SEO } from '@/components/SEO';
import { FAQSchema } from '@/components/StructuredData';
import { PAGE_SEO } from '@/config/seo';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';

const faqs = [
  {
    id: 1,
    question: "O que é a Ajax Hub?",
    answer: "A Ajax Hub é uma empresa especializada em soluções digitais inovadoras, oferecendo desenvolvimento web, mobile, automação, inteligência artificial e consultoria tecnológica para transformar negócios.",
    category: "Geral",
    icon: 'globe'
  },
  {
    id: 2,
    question: "Quais serviços vocês oferecem?",
    answer: "Oferecemos desenvolvimento web e mobile, soluções de e-commerce, sistemas personalizados (ERP/CRM), cloud computing, automação com IA, consultoria tecnológica e suporte técnico especializado.",
    category: "Serviços",
    icon: 'zap'
  },
  {
    id: 3,
    question: "Como funciona o processo de desenvolvimento?",
    answer: "Nosso processo segue etapas bem definidas: análise de requisitos, planejamento, design, desenvolvimento, testes, implantação e suporte contínuo. Mantemos comunicação transparente durante todo o projeto.",
    category: "Processo",
    icon: 'clock'
  },
  {
    id: 4,
    question: "Quanto tempo leva para desenvolver um projeto?",
    answer: "O prazo varia conforme a complexidade do projeto. Sites simples: 2-4 semanas, aplicações complexas: 2-6 meses, sistemas empresariais: 3-12 meses. Fornecemos cronograma detalhado após análise inicial.",
    category: "Prazo",
    icon: 'clock'
  },
  {
    id: 5,
    question: "Vocês oferecem suporte após a entrega?",
    answer: "Sim! Oferecemos diferentes planos de suporte que incluem manutenção, atualizações, correções de bugs, backup, monitoramento e atendimento técnico especializado 24/7.",
    category: "Suporte",
    icon: 'shield'
  },
  {
    id: 6,
    question: "Como é calculado o valor dos projetos?",
    answer: "O valor é baseado na complexidade, funcionalidades, tecnologias utilizadas, prazo e recursos necessários. Fornecemos orçamento detalhado e transparente após reunião de briefing.",
    category: "Investimento",
    icon: 'message-circle'
  },
  {
    id: 7,
    question: "Trabalham com quais tecnologias?",
    answer: "Utilizamos tecnologias modernas como React, Next.js, Node.js, Python, React Native, Flutter, AWS, Docker, PostgreSQL, MongoDB e ferramentas de IA como OpenAI e automação avançada.",
    category: "Tecnologia",
    icon: 'zap'
  },
  {
    id: 8,
    question: "É possível acompanhar o desenvolvimento do projeto?",
    answer: "Absolutamente! Utilizamos ferramentas de gestão de projetos com acesso do cliente, reuniões periódicas, demonstrações de progresso e comunicação constante via WhatsApp e email.",
    category: "Acompanhamento",
    icon: 'message-circle'
  },
  {
    id: 9,
    question: "Vocês trabalham com empresas de que tamanho?",
    answer: "Atendemos desde startups e pequenas empresas até grandes corporações. Adaptamos nossa abordagem e soluções conforme o porte e necessidades específicas de cada cliente.",
    category: "Público",
    icon: 'globe'
  },
  {
    id: 10,
    question: "Como posso começar um projeto com vocês?",
    answer: "É simples! Entre em contato através do nosso site, WhatsApp ou agende uma consulta gratuita. Faremos uma análise das suas necessidades e apresentaremos a melhor solução para seu negócio.",
    category: "Início",
    icon: 'message-circle'
  }
];

const categories = ["Todos", "Geral", "Serviços", "Processo", "Prazo", "Suporte", "Investimento", "Tecnologia", "Acompanhamento", "Público", "Início"];

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [openItems, setOpenItems] = useState<number[]>([]);
  const { t } = useLanguage();

  const filteredFaqs = selectedCategory === "Todos"
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleItem = (id: number) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  // Prepare FAQ data for structured data
  const faqSchemaData = faqs.map(faq => ({
    question: faq.question,
    answer: faq.answer
  }));

  return (
    <>
      <SEO
        title={PAGE_SEO.faq.title}
        description={PAGE_SEO.faq.description}
        keywords={PAGE_SEO.faq.keywords}
        url={PAGE_SEO.faq.path}
      />
      <FAQSchema faqs={faqSchemaData} />
      <div className="min-h-screen custom-scrollbar bg-ajax-white dark:bg-ajax-black">
        <Header />
      <main className="pt-20 pb-12">
        <div className="container mx-auto container-padding max-w-6xl">
          {/* Breadcrumbs */}
          <PageBreadcrumbs className="mb-6" />

          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <SolarIcon name="help-circle" className="h-8 w-8 text-ajax-purple" />
              <h1 className="responsive-title font-extrabold gradient-text">
                Perguntas Frequentes
              </h1>
            </div>
            <p className="text-ajax-black/60 dark:text-ajax-white/60 responsive-text max-w-3xl mx-auto">
              Encontre respostas para as dúvidas mais comuns sobre nossos serviços e processos
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-ajax-purple text-white shadow-lg'
                      : 'bg-ajax-surface dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/60 hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20 border border-ajax-black/10 dark:border-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4 animate-fade-in" style={{animationDelay: '0.4s'}}>
            {filteredFaqs.map((faq, index) => {
              const isOpen = openItems.includes(faq.id);

              return (
                <Card
                  key={faq.id}
                  className={`border border-ajax-black/10 dark:border-white/10 bg-ajax-white dark:bg-ajax-depth overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in rounded-none ${
                    isOpen ? 'border-l-4 border-l-ajax-purple' : ''
                  }`}
                  style={{animationDelay: `${0.1 * index}s`}}
                >
                  <Collapsible>
                    <CollapsibleTrigger
                      onClick={() => toggleItem(faq.id)}
                      className="w-full"
                    >
                      <CardHeader className="hover:bg-ajax-surface dark:hover:bg-ajax-black/50 transition-colors duration-300 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-ajax-purple flex items-center justify-center">
                              <SolarIcon name={faq.icon} className="h-5 w-5 text-white" />
                            </div>
                            <div className="text-left">
                              <CardTitle className="text-lg sm:text-xl text-ajax-black dark:text-ajax-white">
                                {faq.question}
                              </CardTitle>
                              <CardDescription className="text-sm text-ajax-purple font-medium uppercase tracking-wider">
                                {faq.category}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="flex-shrink-0">
                            {isOpen ? (
                              <SolarIcon name="chevron-up" className="h-5 w-5 text-ajax-purple transform transition-transform duration-300" />
                            ) : (
                              <SolarIcon name="chevron-down" className="h-5 w-5 text-ajax-purple transform transition-transform duration-300" />
                            )}
                          </div>
                        </div>
                      </CardHeader>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <CardContent className="pt-0 pb-6 px-6">
                        <div className="ml-14">
                          <p className="text-ajax-black/60 dark:text-ajax-white/60 leading-relaxed responsive-text">
                            {faq.answer}
                          </p>
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              );
            })}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center animate-fade-in" style={{animationDelay: '0.6s'}}>
            <Card className="border border-ajax-black/10 dark:border-white/10 bg-ajax-white dark:bg-ajax-depth max-w-2xl mx-auto rounded-none">
              <CardContent className="p-8">
                <SolarIcon name="message-circle" className="h-12 w-12 text-ajax-purple mx-auto mb-4" />
                <h3 className="text-xl font-extrabold text-ajax-black dark:text-ajax-white mb-3">
                  Não encontrou sua resposta?
                </h3>
                <p className="text-ajax-black/60 dark:text-ajax-white/60 mb-6">
                  Nossa equipe está pronta para esclarecer todas as suas dúvidas
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => window.location.href = '/contact'}
                    className="bg-ajax-purple hover:bg-ajax-purple/90 text-white px-6 py-3 font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    Entre em Contato
                  </button>
                  <button
                    onClick={() => window.location.href = '/agendamento'}
                    className="bg-ajax-white dark:bg-ajax-depth text-ajax-purple border-2 border-ajax-purple hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20 px-6 py-3 font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105"
                  >
                    Agendar Consulta
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
