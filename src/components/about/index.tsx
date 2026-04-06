'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { differentialIcons, CheckIcon } from './DifferentialIcons';
import { useIsMobile } from '@/hooks/use-mobile';
import { GSAPStagger } from '@/components/motion/GSAPStagger';
import { GSAPReveal } from '@/components/motion/GSAPReveal';

const differentialKeys = ['experience', 'technology', 'client', 'support'] as const;
const highlightKeys = ['agile', 'cleanCode', 'testing', 'continuous', 'transparent', 'deadlines'] as const;

export function About() {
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
            {t('about.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-ajax-black dark:text-ajax-white">
            <span className="gradient-text">{t('about.title')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-3xl leading-relaxed">
            {t('about.subtitle')}
          </p>
        </GSAPReveal>

        {/* Differentials Grid - stagger entrance */}
        <GSAPStagger animation="alternateSlide" className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto mb-20">
          {differentialKeys.map((key, index) => {
            const IconComponent = differentialIcons[index];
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
                    {/* Icon */}
                    <div className={`w-16 h-16 flex-shrink-0 transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}>
                      <IconComponent isHovered={isHovered} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className={`text-lg font-extrabold mb-2 ${isHovered ? 'text-ajax-purple' : 'text-ajax-black dark:text-ajax-white'}`}>
                        {t(`about.differentials.${key}.title`)}
                      </h3>
                      <p className="text-sm text-ajax-black/60 dark:text-ajax-white/60 leading-relaxed">
                        {t(`about.differentials.${key}.description`)}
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

        {/* Approach Section */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-6 text-ajax-black dark:text-ajax-white">
                {t('about.approach.title')} <span className="gradient-text">{t('about.approach.titleHighlight')}</span>
              </h3>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="text-xl font-extrabold mb-3 text-ajax-black dark:text-ajax-white flex items-center gap-2">
                    <span className="w-2 h-2 bg-ajax-purple"></span>
                    {t('about.approach.passion.title')}
                  </h4>
                  <p className="text-ajax-black/60 dark:text-ajax-white/60 leading-relaxed pl-4">
                    {t('about.approach.passion.description')}
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-extrabold mb-3 text-ajax-black dark:text-ajax-white flex items-center gap-2">
                    <span className="w-2 h-2 bg-ajax-purple"></span>
                    {t('about.approach.commitment.title')}
                  </h4>
                  <p className="text-ajax-black/60 dark:text-ajax-white/60 leading-relaxed pl-4">
                    {t('about.approach.commitment.description')}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Highlights Card */}
            <div className="relative">
              <div className="relative bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 p-8">
                {/* Corner triangle detail */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[32px] border-t-ajax-purple/20 border-l-[32px] border-l-transparent" />

                <h4 className="text-lg font-extrabold mb-6 text-ajax-black dark:text-ajax-white uppercase tracking-wider">
                  {t('about.highlights.title')}
                </h4>

                {/* Highlight items - stagger */}
                <div className="space-y-4">
                  {highlightKeys.map((key) => (
                    <div key={key} className="flex items-center gap-3 group">
                      <div className="w-6 h-6 flex-shrink-0 transition-all duration-300">
                        <CheckIcon />
                      </div>
                      <span className="text-ajax-black/70 dark:text-ajax-white/70 group-hover:text-ajax-black dark:group-hover:text-ajax-white transition-colors">{t(`about.highlights.${key}`)}</span>
                    </div>
                  ))}
                </div>

                {/* Stats - scaleIn on scroll */}
                <div className="mt-8 pt-6 border-t border-ajax-black/15 dark:border-white/15">
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                    {[
                      { value: '34', label: t('about.stats.projects') },
                      { value: '2024', label: t('about.stats.founded') },
                      { value: '<2h', label: t('about.stats.response') },
                    ].map(({ value, label }) => (
                      <div key={label} className="group">
                        <div className="text-2xl font-extrabold gradient-text">{value}</div>
                        <div className="text-xs text-ajax-black/55 dark:text-ajax-white/55 uppercase tracking-wider">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
