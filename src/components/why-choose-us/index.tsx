'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { GSAPReveal } from '@/components/motion/GSAPReveal';
import { InteractiveDashboard } from './InteractiveDashboard';
import { FeaturesList } from './FeaturesList';

export function WhyChooseUs() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <section id="why-us" className="py-24 lg:py-32 relative overflow-hidden bg-ajax-black">
      {/* Geometric Grid */}
      <div className="absolute inset-0 tech-grid opacity-15" />

      {/* Architectural accent - angled stripe */}
      <div className="absolute top-0 right-0 w-[40%] h-full opacity-[0.03]"
        style={{ clipPath: 'polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)', background: '#5E17EB' }}
      />

      {/* Geometric lines */}
      <div className="absolute top-[20%] left-0 w-[100px] h-px bg-ajax-purple/20" />
      <div className="absolute bottom-[30%] left-0 w-[60px] h-px bg-ajax-purple/15" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
          {/* Content Column */}
          <GSAPReveal animation="fadeLeft" className="order-2 lg:order-1">
            <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-wider uppercase bg-ajax-purple/20 border border-ajax-purple/30 text-ajax-purple mb-6"
              style={{ clipPath: 'polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)' }}
            >
              {t('whyus.badge')}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-white leading-tight">
              {t('whyus.title')}{' '}
              <span className="gradient-text">
                {t('whyus.titleHighlight')}
              </span>
            </h2>

            <p className="text-lg text-ajax-white/60 leading-relaxed mb-10">
              {t('whyus.description')}
            </p>

            <FeaturesList />

            <Button
              onClick={() => router.push('/agendamento')}
              className="btn-cta-geo px-8 py-6 text-base"
            >
              {t('whyus.cta')}
            </Button>
          </GSAPReveal>

          {/* Dashboard Column */}
          <GSAPReveal animation="fadeRight" className="order-1 lg:order-2">
            <div className="relative">
              {/* Geometric accent instead of blurred circles */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-ajax-purple/15" />
              <InteractiveDashboard />
            </div>
          </GSAPReveal>
        </div>
      </div>
    </section>
  );
}
