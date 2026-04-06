'use client';

import React, { memo, useMemo, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-setup';
import { SolarIcon } from '@/components/ui/Icon';
import { NewsListItem, getCategoryInfo } from '@/types/news';
import { cn } from '@/lib/utils';

interface NewsCardProps {
  news: NewsListItem;
  variant?: 'default' | 'featured' | 'horizontal' | 'minimal' | 'compact';
  className?: string;
  showExcerpt?: boolean;
  showMeta?: boolean;
  priority?: boolean;
  index?: number;
}

// Optimized date formatter - cached
const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric'
});

const shortDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
});

// Image URL optimizer - supports Cloudinary and external images via wsrv.nl proxy
function getOptimizedImageUrl(src: string | null, width: number): string {
  if (!src) return '';

  // Cloudinary: native transform
  if (src.includes('cloudinary.com')) {
    const [base, path] = src.split('/upload/');
    if (!path) return src;
    return `${base}/upload/f_auto,q_auto:good,w_${width}/${path}`;
  }

  // External URLs: resize via wsrv.nl (open-source image CDN)
  if (src.startsWith('http')) {
    return `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=${width}&q=80&output=webp&n=-1`;
  }

  return src;
}

// Generate srcset for responsive images
function getImageSrcSet(src: string | null): string {
  if (!src || !src.startsWith('http')) return '';
  return [320, 480, 640, 800].map(w => `${getOptimizedImageUrl(src, w)} ${w}w`).join(', ');
}


// Memoized card component
export const NewsCard = memo(function NewsCard({
  news,
  variant = 'default',
  className,
  showExcerpt = true,
  showMeta = true,
  priority = false,
  index = 0
}: NewsCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const categoryInfo = useMemo(() => news ? getCategoryInfo(news.category) : null, [news?.category]);

  // Refs for parallax hover (default + featured variants only)
  const cardRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // GSAP: parallax hover on image + clip-path excerpt reveal
  useGSAP(() => {
    const card = cardRef.current;
    const image = imageRef.current;

    // Only apply parallax to default and featured variants that have images
    if (!card || !image || (variant !== 'default' && variant !== 'featured')) return;

    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);   // -1 to 1
      const dy = (e.clientY - cy) / (rect.height / 2);  // -1 to 1
      gsap.to(image, {
        x: -dx * 8,
        y: -dy * 8,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(image, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, { scope: cardRef, dependencies: [variant] });

  const formattedDate = useMemo(() => {
    if (!news?.published_at) return '';
    return dateFormatter.format(new Date(news.published_at));
  }, [news?.published_at]);

  const shortDate = useMemo(() => {
    if (!news?.published_at) return '';
    return shortDateFormatter.format(new Date(news.published_at));
  }, [news?.published_at]);

  const readingTime = news?.reading_time || 3;

  // Memoized image props
  const imageProps = useMemo(() => ({
    src: getOptimizedImageUrl(news?.featured_image, variant === 'featured' ? 800 : variant === 'horizontal' ? 200 : 480),
    srcSet: getImageSrcSet(news?.featured_image),
    sizes: variant === 'featured' ? '(max-width: 768px) 100vw, 60vw' : '(max-width: 640px) 100vw, 33vw',
    loading: priority ? 'eager' as const : 'lazy' as const,
    decoding: priority ? 'sync' as const : 'async' as const,
    fetchPriority: priority ? 'high' as const : 'auto' as const,
  }), [news?.featured_image, variant, priority]);

  const handleImageLoad = useCallback(() => setImageLoaded(true), []);

  // Guard against null/undefined news — must be AFTER all hooks
  if (!news || !news.slug) return null;

  // Featured variant - Large hero card with immersive design
  if (variant === 'featured') {
    return (
      <Link
        ref={cardRef as React.Ref<HTMLAnchorElement>}
        href={`/noticias/${news.slug}`}
        className={cn(
          "group relative block overflow-hidden",
          !className?.includes('h-') && "h-80 md:h-96",
          className
        )}
      >
        {/* Background Image */}
        <div className="absolute inset-0 bg-ajax-black">
          {news.featured_image && (
            <>
              {!priority && !imageLoaded && <div className="absolute inset-0 bg-ajax-depth animate-pulse" />}
              <img
                ref={imageRef}
                src={imageProps.src}
                srcSet={imageProps.srcSet || undefined}
                sizes={imageProps.sizes}
                alt={news.title}
                loading={imageProps.loading}
                decoding={imageProps.decoding}
                fetchPriority={imageProps.fetchPriority}
                onLoad={handleImageLoad}
                className={cn(
                  "w-full h-full object-cover group-hover:scale-105 transition-all duration-700",
                  priority ? "opacity-80" : imageLoaded ? "opacity-80" : "opacity-0"
                )}
              />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>

        {/* Featured badge */}
        {news.is_featured && (
          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 bg-ajax-purple/90 text-white text-[10px] sm:text-xs font-bold backdrop-blur-sm">
              <SolarIcon name="flame" className="w-3 h-3" />
              <span className="hidden sm:inline">Destaque</span>
            </span>
          </div>
        )}

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 md:p-7">
          {/* Category */}
          <span className={cn(
            "inline-flex w-fit px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white mb-2 sm:mb-3",
            categoryInfo.bgColor
          )}>
            {categoryInfo.label}
          </span>

          <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1.5 sm:mb-3 line-clamp-2 sm:line-clamp-3 group-hover:text-white/80 transition-colors leading-tight">
            {news.title}
          </h2>

          {showExcerpt && showMeta && news.excerpt && (
            <p className="text-ajax-white/70 text-xs sm:text-sm mb-2 sm:mb-4 line-clamp-1 sm:line-clamp-2 hidden md:block max-w-2xl">
              {news.excerpt}
            </p>
          )}

          {showMeta && (
            <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-ajax-white/60">
              {news.author_name && (
                <span className="flex items-center gap-1 sm:gap-2">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 flex items-center justify-center text-white text-[9px] sm:text-[10px] font-bold flex-shrink-0">
                    {news.author_name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white/80 font-medium truncate max-w-[80px] sm:max-w-none">{news.author_name}</span>
                </span>
              )}
              {formattedDate && (
                <span className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
                  <SolarIcon name="calendar" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span className="hidden sm:inline">{formattedDate}</span>
                  <span className="sm:hidden">{shortDate}</span>
                </span>
              )}
              <span className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
                <SolarIcon name="clock" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                {readingTime} min
              </span>
            </div>
          )}
        </div>

        {/* Hover arrow - hidden on small cards */}
        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          <SolarIcon name="arrow-up-right" className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
      </Link>
    );
  }

  // Compact variant - numbered list style (for trending/sidebar)
  if (variant === 'compact') {
    return (
      <Link
        href={`/noticias/${news.slug}`}
        className={cn(
          "group flex gap-4 py-4 border-b border-ajax-black/5 dark:border-white/5 last:border-0 transition-colors",
          className
        )}
      >
        {/* Number */}
        <span className="text-3xl font-black text-ajax-black/10 dark:text-white/10 group-hover:text-ajax-purple/80 dark:group-hover:text-ajax-purple transition-colors tabular-nums min-w-[2.5rem] text-right">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <span className={cn(
            "inline-block text-[10px] font-bold uppercase tracking-wider mb-1",
            categoryInfo.textColor
          )}>
            {categoryInfo.label}
          </span>
          <h4 className="text-sm font-semibold text-ajax-black dark:text-ajax-white line-clamp-2 group-hover:text-ajax-purple dark:group-hover:text-ajax-purple/80 transition-colors leading-snug">
            {news.title}
          </h4>
          <div className="flex items-center gap-3 mt-1.5 text-[11px] text-ajax-black/70 dark:text-ajax-white/70">
            {shortDate && <span>{shortDate}</span>}
            <span>{readingTime} min</span>
          </div>
        </div>

        {/* Thumbnail */}
        {news.featured_image && (
          <div className="w-16 h-16 flex-shrink-0 overflow-hidden bg-ajax-surface dark:bg-ajax-depth">
            <img
              src={getOptimizedImageUrl(news.featured_image, 128)}
              alt={news.title}
              loading="lazy"
              decoding="async"
              width="64"
              height="64"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        )}
      </Link>
    );
  }

  // Minimal variant - For sidebar
  if (variant === 'minimal') {
    return (
      <Link
        href={`/noticias/${news.slug}`}
        className={cn(
          "group block py-3 border-b border-ajax-black/5 dark:border-white/5 last:border-0 hover:bg-ajax-surface/50 dark:hover:bg-ajax-purple/5 -mx-2 px-2 transition-colors",
          className
        )}
      >
        <span className={cn(
          "text-[10px] font-bold uppercase tracking-wide",
          categoryInfo.textColor
        )}>
          {categoryInfo.label}
        </span>
        <h3 className="font-semibold text-ajax-black dark:text-ajax-white text-sm mt-1 line-clamp-2 group-hover:text-ajax-purple dark:group-hover:text-ajax-purple/80 transition-colors leading-snug">
          {news.title}
        </h3>
        <span className="text-[11px] text-ajax-black/70 dark:text-ajax-white/70 mt-1 block">
          {readingTime} min de leitura
        </span>
      </Link>
    );
  }

  // Horizontal variant - Compact row
  if (variant === 'horizontal') {
    return (
      <Link
        href={`/noticias/${news.slug}`}
        className={cn(
          "group flex gap-4 p-3 hover:bg-ajax-surface dark:hover:bg-ajax-purple/5 border border-transparent hover:border-ajax-black/10 dark:hover:border-ajax-purple/20 transition-all",
          className
        )}
      >
        <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden bg-ajax-surface dark:bg-ajax-depth">
          {news.featured_image ? (
            <img
              src={getOptimizedImageUrl(news.featured_image, 200)}
              alt={news.title}
              loading="lazy"
              decoding="async"
              width="96"
              height="96"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-ajax-black/30 dark:text-ajax-white/30">
              {news.title.charAt(0)}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <span className={cn(
            "text-[10px] font-bold uppercase tracking-wide",
            categoryInfo.textColor
          )}>
            {categoryInfo.label}
          </span>

          <h3 className="font-semibold text-ajax-black dark:text-ajax-white text-sm line-clamp-2 group-hover:text-ajax-purple dark:group-hover:text-ajax-purple/80 transition-colors mt-1">
            {news.title}
          </h3>

          {formattedDate && (
            <span className="text-xs text-ajax-black/70 dark:text-ajax-white/70 mt-1.5 flex items-center gap-1">
              <SolarIcon name="calendar" className="w-3 h-3" />
              {formattedDate}
            </span>
          )}
        </div>
      </Link>
    );
  }

  // Default variant - Card grid item (redesigned)
  return (
    <Link
      ref={cardRef as React.Ref<HTMLAnchorElement>}
      href={`/noticias/${news.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden bg-ajax-white dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple/30 dark:hover:border-ajax-purple/30 transition-all duration-300 h-full",
        "hover:shadow-2xl hover:shadow-ajax-purple/10 dark:hover:shadow-ajax-purple/5 hover:-translate-y-1",
        className
      )}
    >
      <div className="relative">
        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-ajax-surface dark:bg-ajax-depth">
          {news.featured_image ? (
            <img
              ref={imageRef}
              src={imageProps.src}
              srcSet={imageProps.srcSet || undefined}
              sizes={imageProps.sizes}
              alt={news.title}
              loading={imageProps.loading}
              decoding={imageProps.decoding}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl font-bold text-ajax-black/15 dark:text-ajax-white/15">
                {news.title.charAt(0)}
              </span>
            </div>
          )}

          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Category badge + Featured */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
            <span className={cn(
              "inline-flex px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-lg truncate max-w-[70%]",
              categoryInfo.bgColor
            )}>
              {categoryInfo.label}
            </span>
            {news.is_featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-ajax-purple/90 text-white text-[9px] font-bold shadow-lg flex-shrink-0">
                <SolarIcon name="flame" className="w-3 h-3" />
              </span>
            )}
          </div>

          {/* Reading time */}
          <div className="absolute bottom-3 left-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/50 text-white text-[9px] font-medium backdrop-blur-sm">
              <SolarIcon name="clock" className="w-3 h-3" />
              {readingTime} min
            </span>
          </div>

          {/* Arrow indicator on hover */}
          <div className="absolute bottom-3 right-3 w-8 h-8 bg-ajax-white/90 dark:bg-ajax-depth/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-lg">
            <SolarIcon name="arrow-up-right" className="w-4 h-4 text-ajax-purple dark:text-ajax-purple/80" />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-3 sm:p-5">
          {/* Tags */}
          {news.tags && news.tags.length > 0 && (
            <div className="flex items-center gap-1.5 mb-2 sm:mb-3 overflow-hidden">
              {news.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold bg-ajax-surface dark:bg-ajax-depth text-ajax-black/80 dark:text-ajax-white/80 whitespace-nowrap flex-shrink-0"
                >
                  {tag}
                </span>
              ))}
              {news.tags.length > 2 && (
                <span className="text-[9px] sm:text-[10px] font-semibold text-ajax-black/70 dark:text-ajax-white/70 flex-shrink-0">
                  +{news.tags.length - 2}
                </span>
              )}
            </div>
          )}

          <h3 className="text-sm sm:text-[15px] font-bold text-ajax-black dark:text-ajax-white mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-ajax-purple dark:group-hover:text-ajax-purple/80 transition-colors leading-snug">
            {news.title}
          </h3>

          {showExcerpt && news.excerpt && (
            <p
              className="text-[13px] text-ajax-black/70 dark:text-ajax-white/70 mb-4 line-clamp-2 leading-relaxed"
            >
              {news.excerpt}
            </p>
          )}

          {/* Footer - pushed to bottom */}
          <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-ajax-black/70 dark:text-ajax-white/70 mt-auto pt-3 sm:pt-4 border-t border-ajax-black/8 dark:border-white/8">
            {news.author_name && (
              <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-ajax-purple/10 dark:bg-ajax-purple/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-[8px] sm:text-[9px] font-bold text-ajax-purple dark:text-ajax-purple/80">
                    {news.author_name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="font-semibold text-ajax-black/85 dark:text-ajax-white/85 truncate">{news.author_name}</span>
              </span>
            )}
            {formattedDate && (
              <span className="flex items-center gap-1 flex-shrink-0">
                <SolarIcon name="calendar" className="w-3 h-3" />
                {shortDate}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
});
