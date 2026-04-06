import { memo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface NewsCardSkeletonProps {
  variant?: 'default' | 'featured' | 'horizontal';
  className?: string;
}

export const NewsCardSkeleton = memo(function NewsCardSkeleton({
  variant = 'default',
  className
}: NewsCardSkeletonProps) {
  // Featured variant
  if (variant === 'featured') {
    return (
      <div className={cn(
        "relative overflow-hidden bg-ajax-black/5 dark:bg-ajax-white/5",
        !className?.includes('h-') && "h-80 md:h-96",
        className
      )}>
        <Skeleton className="absolute inset-0" />
        <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
          <Skeleton className="h-6 w-24 mb-3" />
          <Skeleton className="h-8 w-3/4 mb-2" />
          <Skeleton className="h-6 w-1/2 mb-3" />
          <div className="flex gap-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    );
  }

  // Horizontal variant
  if (variant === 'horizontal') {
    return (
      <div className={cn("flex gap-4 p-3", className)}>
        <Skeleton className="w-24 h-24 flex-shrink-0" />
        <div className="flex-1 flex flex-col justify-center gap-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={cn(
      "overflow-hidden bg-ajax-white dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10",
      className
    )}>
      <Skeleton className="aspect-[16/10] w-full" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex gap-3 pt-3 border-t border-ajax-black/5 dark:border-white/5">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
});

// Grid of skeletons for loading state
export const NewsGridSkeleton = memo(function NewsGridSkeleton({
  count = 6
}: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <NewsCardSkeleton key={i} />
      ))}
    </div>
  );
});
