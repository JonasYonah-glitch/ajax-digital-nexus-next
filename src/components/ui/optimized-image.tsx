'use client';

import { useState, useCallback, memo } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain' | 'fill';
  objectPosition?: string;
  onLoad?: () => void;
}

// Cloudinary optimization transforms
function getOptimizedUrl(src: string, width?: number): string {
  if (!src) return '';

  // If already a Cloudinary URL, add optimizations
  if (src.includes('cloudinary.com')) {
    const baseUrl = src.split('/upload/')[0];
    const path = src.split('/upload/')[1];

    if (!path) return src;

    // Build transformation string
    const transforms = ['f_auto', 'q_auto:good'];
    if (width) transforms.push(`w_${width}`);

    return `${baseUrl}/upload/${transforms.join(',')}/${path}`;
  }

  return src;
}

// Generate srcset for responsive images
function generateSrcSet(src: string): string {
  if (!src || !src.includes('cloudinary.com')) return '';

  const widths = [320, 480, 640, 768, 1024, 1280];
  return widths
    .map(w => `${getOptimizedUrl(src, w)} ${w}w`)
    .join(', ');
}

export const OptimizedImage = memo(function OptimizedImage({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  aspectRatio,
  objectFit = 'cover',
  objectPosition = 'center',
  onLoad,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setHasError(true);
  }, []);

  const optimizedSrc = getOptimizedUrl(src, width);
  const srcSet = generateSrcSet(src);

  if (hasError || !src) {
    return (
      <div
        className={cn(
          "bg-gradient-to-br from-ajax-surface to-ajax-black/10 dark:from-ajax-depth dark:to-ajax-depth flex items-center justify-center",
          className
        )}
        style={{ aspectRatio }}
      >
        <span className="text-4xl font-bold text-ajax-black/70 dark:text-ajax-white/70">
          {alt?.charAt(0) || '?'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ aspectRatio }}
    >
      {/* Skeleton placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-ajax-black/10 via-ajax-surface to-ajax-black/10 dark:from-ajax-depth dark:via-ajax-black dark:to-ajax-depth animate-pulse" />
      )}

      <img
        src={optimizedSrc}
        srcSet={srcSet || undefined}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={handleLoad}
        onError={handleError}
        className={cn(
          "transition-opacity duration-300",
          isLoaded ? "opacity-100" : "opacity-0",
          objectFit === 'cover' && "object-cover",
          objectFit === 'contain' && "object-contain",
          objectFit === 'fill' && "object-fill"
        )}
        style={{
          objectPosition,
          width: '100%',
          height: '100%'
        }}
      />
    </div>
  );
});
