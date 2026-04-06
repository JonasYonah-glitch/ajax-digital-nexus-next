'use client';

export function SectionSkeleton() {
  return (
    <div className="py-24 container mx-auto px-4 sm:px-6 lg:px-8 animate-pulse" aria-hidden="true">
      {/* Badge skeleton - parallelogram */}
      <div
        className="w-32 h-6 bg-ajax-purple/10 dark:bg-ajax-purple/20 mb-6"
        style={{ clipPath: 'polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)' }}
      />
      {/* Title skeleton */}
      <div className="w-80 max-w-full h-10 bg-ajax-black/5 dark:bg-ajax-white/5 mb-4" />
      <div className="w-48 max-w-full h-10 bg-ajax-purple/10 dark:bg-ajax-purple/15 mb-16" />
      {/* Cards grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-48 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/5 dark:border-white/5"
          >
            <div className="p-6">
              <div className="w-16 h-16 bg-ajax-purple/10 dark:bg-ajax-purple/15 mb-4" />
              <div className="w-32 h-4 bg-ajax-black/5 dark:bg-ajax-white/5 mb-2" />
              <div className="w-full h-3 bg-ajax-black/[0.03] dark:bg-ajax-white/[0.03]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
