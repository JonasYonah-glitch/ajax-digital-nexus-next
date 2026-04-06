'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { GSAPReveal } from '@/components/motion/GSAPReveal';
import { GSAPStagger } from '@/components/motion/GSAPStagger';
import { guaranteeIcons } from './guarantees/GuaranteeIcons';

const guaranteeKeys = ['delivery', 'support', 'noBan', 'training', 'openCode', 'directAccess'] as const;

export function Guarantees() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const isMobile = useIsMobile();

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with scroll animation */}
        <GSAPReveal className="text-left mb-16 lg:mb-20">
          <span
            className="inline-block px-4 py-1.5 text-xs font-extrabold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple mb-6"
            style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
          >
            {t('guarantees.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-ajax-black dark:text-ajax-white">
            {t('guarantees.title')} <span className="gradient-text">{t('guarantees.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-ajax-black/60 dark:text-ajax-white/60 max-w-2xl leading-relaxed">
            {t('guarantees.description')}
          </p>
        </GSAPReveal>

        {/* Guarantees Grid */}
        <GSAPStagger animation="fadeUp" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {guaranteeKeys.map((key, index) => {
            const IconComponent = guaranteeIcons[index];
            const isHovered = isMobile || hoveredIndex === index;

            return (
              <div
                key={key}
                className="group relative hover:scale-[1.02] transition-transform duration-300"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Card - hard edge style */}
                <div className={`relative p-6 lg:p-8
                  bg-ajax-surface dark:bg-ajax-depth
                  border border-ajax-black/15 dark:border-white/15
                  transition-shadow duration-500
                  ${isHovered ? 'shadow-[4px_4px_0px_0px_rgba(94,23,235,0.3)] dark:border-ajax-purple/40' : ''}
                `}>
                  {/* Corner triangle detail */}
                  <div className={`absolute top-0 right-0 w-0 h-0 border-t-[24px] border-t-ajax-purple/20 border-l-[24px] border-l-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-40'}`} />

                  <div className="flex items-start gap-4 relative z-10">
                    {/* Icon - scaleIn on scroll */}
                    <GSAPReveal animation="scaleIn" className="w-16 h-16 flex-shrink-0">
                      <IconComponent isHovered={isHovered} />
                    </GSAPReveal>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className={`text-lg font-extrabold mb-2 ${isHovered ? 'text-ajax-purple' : 'text-ajax-black dark:text-ajax-white'}`}>
                        {t(`guarantees.${key}.title`)}
                      </h3>
                      <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60 leading-relaxed">
                        {t(`guarantees.${key}.description`)}
                      </p>
                    </div>
                  </div>

                  {/* Bottom accent bar - hard edge */}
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
