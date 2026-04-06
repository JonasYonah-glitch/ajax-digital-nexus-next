'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { GSAPReveal } from '@/components/motion/GSAPReveal';
import { GSAPStagger } from '@/components/motion/GSAPStagger';
import { serviceIcons } from './ServiceIcons';

const serviceKeys = ['website', 'ecommerce', 'fullstack', 'whatsapp', 'automation', 'crm'] as const;

export function Services() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const isMobile = useIsMobile();

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with scroll animation */}
        <GSAPReveal className="text-left mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 border border-ajax-purple/20 dark:border-ajax-purple/30 text-ajax-purple mb-6"
            style={{ clipPath: 'polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)' }}
          >
            {t('services.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-ajax-black dark:text-ajax-white">
            {t('services.title')} <span className="gradient-text">{t('services.titleHighlight')}</span>
          </h2>
        </GSAPReveal>

        {/* Services Grid */}
        <GSAPStagger animation="fadeUp" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {serviceKeys.map((key, index) => {
            const IconComponent = serviceIcons[index];
            const isHovered = isMobile || hoveredIndex === index;

            return (
              <div
                key={key}
                className="group relative"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Card - Hard edge geometric */}
                <div className={`relative p-6 lg:p-8 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 transition-all duration-300
                  ${isHovered
                    ? 'border-ajax-purple/40 shadow-hard-purple-sm translate-x-[-2px] translate-y-[-2px] dark:border-ajax-purple dark:shadow-[inset_0_0_0_2px_#5E17EB] dark:translate-x-0 dark:translate-y-0'
                    : ''
                  }`}
                >
                  {/* Corner geometric detail */}
                  <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden">
                    <div className={`w-0 h-0 border-t-[24px] border-l-[24px] border-l-transparent transition-all duration-300
                      ${isHovered
                        ? 'border-t-ajax-purple/40 dark:border-t-ajax-white/20'
                        : 'border-t-ajax-purple/10 dark:border-t-ajax-white/5'
                      }`}
                    />
                  </div>

                  <div className="flex items-start gap-4 relative z-10">
                    {/* Icon with hover rotate + scale */}
                    <div className="w-16 h-16 flex-shrink-0 hover:scale-110 hover:rotate-6 transition-transform duration-300">
                      <IconComponent isHovered={isHovered} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold mb-2 transition-colors duration-300 ${isHovered ? 'text-ajax-purple' : 'text-ajax-black dark:text-ajax-white'}`}>
                        {t(`services.${key}.title`)}
                      </h3>
                      <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60 leading-relaxed">
                        {t(`services.${key}.description`)}
                      </p>
                    </div>
                  </div>

                  {/* Bottom accent bar - solid */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-ajax-purple transform transition-transform duration-500 origin-left ${isHovered ? 'scale-x-100' : 'scale-x-0'}`} />
                </div>
              </div>
            );
          })}
        </GSAPStagger>

      </div>
    </section>
  );
}
