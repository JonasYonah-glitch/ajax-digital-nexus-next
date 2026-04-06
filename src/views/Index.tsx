'use client';


import { lazy, Suspense } from 'react';
import { Hero } from '@/components/hero';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SEO } from '@/components/SEO';
import { LocalBusinessSchema, ServicesSchema, HowToSchema } from '@/components/StructuredData';
import { PAGE_SEO } from '@/config/seo';
import { SectionTransition } from '@/components/backgrounds';
import { LazySection } from '@/components/LazySection';
import { ScrollProgress } from '@/components/ScrollProgress';
import { SectionSkeleton } from '@/components/SectionSkeleton';

// Lazy load below-the-fold sections for faster initial render
const Services = lazy(() => import('@/components/services').then(m => ({ default: m.Services })));
const Pricing = lazy(() => import('@/components/Pricing').then(m => ({ default: m.Pricing })));
const WhyChooseUs = lazy(() => import('@/components/why-choose-us').then(m => ({ default: m.WhyChooseUs })));
const Guarantees = lazy(() => import('@/components/Guarantees').then(m => ({ default: m.Guarantees })));
const Team = lazy(() => import('@/components/Team').then(m => ({ default: m.Team })));
const About = lazy(() => import('@/components/about').then(m => ({ default: m.About })));
const AIChatSection = lazy(() => import('@/components/AIChatSection').then(m => ({ default: m.AIChatSection })));
const SlantStripe = lazy(() => import('@/components/SlantStripe').then(m => ({ default: m.SlantStripe })));

const Index = () => {
  return (
    <>
      <SEO
        title={PAGE_SEO.home.title}
        description={PAGE_SEO.home.description}
        keywords={PAGE_SEO.home.keywords}
        url={PAGE_SEO.home.path}
      />
      <LocalBusinessSchema />
      <ServicesSchema />
      <HowToSchema
        name="Como Contratar a Ajax Hub - Processo de Desenvolvimento"
        description="Conheça o processo de contratação e desenvolvimento de projetos digitais da Ajax Hub em Florianópolis. Da consulta gratuita até a entrega do projeto."
        steps={[
          { name: 'Consulta Gratuita', text: 'Agende uma reunião gratuita para discutir suas necessidades e objetivos de negócio.' },
          { name: 'Análise e Proposta', text: 'Analisamos seu projeto e elaboramos uma proposta personalizada com escopo, prazo e investimento.' },
          { name: 'Design e Prototipação', text: 'Criamos protótipos e designs para validação antes do desenvolvimento.' },
          { name: 'Desenvolvimento', text: 'Desenvolvemos seu projeto com as melhores tecnologias e práticas do mercado.' },
          { name: 'Testes e Ajustes', text: 'Realizamos testes rigorosos e ajustes para garantir qualidade e performance.' },
          { name: 'Entrega e Suporte', text: 'Entregamos o projeto com treinamento e oferecemos suporte técnico contínuo.' },
        ]}
      />

      <div className="min-h-screen relative">
        <ScrollProgress />
        <Header />
        <main id="main-content" className="relative">
          <Hero />
          <Suspense fallback={null}>
            <SlantStripe />
          </Suspense>
          <LazySection id="services">
            <Suspense fallback={<SectionSkeleton />}>
              <Services />
            </Suspense>
          </LazySection>
          <SectionTransition variant="parallelogram-wipe" />
          <LazySection>
            <Suspense fallback={<SectionSkeleton />}>
              <WhyChooseUs />
            </Suspense>
          </LazySection>
          <SectionTransition variant="geometric-dots" />
          <LazySection>
            <Suspense fallback={<SectionSkeleton />}>
              <Guarantees />
            </Suspense>
          </LazySection>
          <SectionTransition variant="block" />
          <LazySection>
            <Suspense fallback={<SectionSkeleton />}>
              <Team />
            </Suspense>
          </LazySection>
          <LazySection>
            <Suspense fallback={<SectionSkeleton />}>
              <AIChatSection />
            </Suspense>
          </LazySection>
          <SectionTransition variant="line" />
          <LazySection id="about">
            <Suspense fallback={<SectionSkeleton />}>
              <About />
            </Suspense>
          </LazySection>
          <SectionTransition variant="gradient" />
          <LazySection id="pricing">
            <Suspense fallback={<SectionSkeleton />}>
              <Pricing />
            </Suspense>
          </LazySection>
        </main>
        <div style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 400px' } as React.CSSProperties}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Index;
