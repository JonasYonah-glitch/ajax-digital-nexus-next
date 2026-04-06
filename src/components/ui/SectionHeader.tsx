import { memo } from 'react';
import { GSAPReveal } from '@/components/motion/GSAPReveal';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  centered?: boolean;
}

function SectionHeaderComponent({
  badge,
  title,
  titleHighlight,
  subtitle,
  className = '',
  titleClassName = '',
  subtitleClassName = '',
  centered = true,
}: SectionHeaderProps) {
  return (
    <GSAPReveal
      animation="fadeUp"
      className={`${centered ? 'text-center' : ''} mb-12 lg:mb-16 ${className}`}
    >
      {badge && (
        <span
          className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple mb-6"
          style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-ajax-black dark:text-ajax-white ${titleClassName}`}
      >
        {title}
        {titleHighlight && (
          <>
            {' '}
            <span className="gradient-text">{titleHighlight}</span>
          </>
        )}
      </h2>
      {/* Geometric accent line below title */}
      <div
        className={`h-0.5 bg-ajax-purple mb-6 ${centered ? 'mx-auto' : ''}`}
        style={{ width: '4rem' }}
      />
      {subtitle && (
        <p
          className={`text-base sm:text-lg lg:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-2xl ${centered ? 'mx-auto' : ''} leading-relaxed ${subtitleClassName}`}
        >
          {subtitle}
        </p>
      )}
    </GSAPReveal>
  );
}

export const SectionHeader = memo(SectionHeaderComponent);
