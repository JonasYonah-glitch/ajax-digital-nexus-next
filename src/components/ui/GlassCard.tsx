'use client';

import { memo, forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  featured?: boolean;
  hover?: boolean;
  glow?: boolean;
  variant?: 'default' | 'dark' | 'light';
}

const GlassCardComponent = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      className,
      featured = false,
      hover = true,
      variant = 'default',
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      'relative border transition-colors duration-300',
      variant === 'default' &&
        'bg-[#F0F0F0] dark:bg-[#1A1A1A] border-[#131313]/10 dark:border-[#5E17EB]/15',
      variant === 'dark' &&
        'bg-[#1A1A1A] border-[#131313]/20 dark:border-white/10',
      variant === 'light' &&
        'bg-[#FAFAFA] dark:bg-[#1A1A1A] border-[#131313]/10 dark:border-white/10',
      featured && 'border-l-4 border-l-[#5E17EB]',
    );

    if (!hover) {
      return (
        <div ref={ref} className={cn(baseStyles, className)} {...props}>
          <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-0 h-0 border-t-[24px] border-t-[#5E17EB]/15 dark:border-t-[#FAFAFA]/8 border-l-[24px] border-l-transparent" />
          </div>
          {children}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          'group hover:border-[#5E17EB]/40 dark:hover:border-[#5E17EB]',
          'transition-all duration-200 ease-out',
          'hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[4px_4px_0px_#5E17EB]',
          'active:translate-y-0 active:translate-x-0 active:shadow-none',
          className
        )}
        {...props}
      >
        {/* Corner geometric detail */}
        <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-0 h-0 border-t-[24px] border-t-[#5E17EB]/15 dark:border-t-[#FAFAFA]/8 border-l-[24px] border-l-transparent transition-opacity duration-300 group-hover:border-t-[#5E17EB]/40 dark:group-hover:border-t-[#FAFAFA]/20" />
        </div>
        {children}
      </div>
    );
  }
);

GlassCardComponent.displayName = 'GlassCard';

export const GlassCard = memo(GlassCardComponent);
