'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SolarIcon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import { getCategoryInfo } from '@/types/news';
import { supabase } from '@/integrations/supabase/client';

interface RelatedBlogPostsProps {
  /** Category to filter by (maps to news.category) */
  category: string;
  /** Max articles to show */
  limit?: number;
}

/**
 * "Leia mais no nosso blog" section for service pages.
 * Fetches 3 recent articles from the matching category client-side.
 */
export function RelatedBlogPosts({ category, limit = 3 }: RelatedBlogPostsProps) {
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    async function fetchArticles() {
      const { data } = await supabase
        .from('news')
        .select('id, title, slug, excerpt, featured_image, published_at, category, reading_time')
        .eq('status', 'published')
        .eq('category', category)
        .order('published_at', { ascending: false })
        .limit(limit);
      if (data) setArticles(data);
    }
    fetchArticles();
  }, [category, limit]);

  if (articles.length === 0) return null;

  return (
    <section className="py-16 bg-ajax-surface dark:bg-ajax-depth/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-8 bg-ajax-purple" />
          <div>
            <h2 className="text-2xl font-extrabold text-ajax-black dark:text-ajax-white">
              Leia mais no nosso blog
            </h2>
            <p className="text-sm text-ajax-black/55 dark:text-ajax-white/55 mt-1">
              Artigos relacionados a este serviço
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article) => {
            const catInfo = getCategoryInfo(article.category);
            return (
              <Link
                key={article.id}
                href={`/noticias/${article.slug}`}
                className="group bg-ajax-white dark:bg-ajax-depth border border-ajax-black/5 dark:border-white/5 hover:border-ajax-purple/30 dark:hover:border-ajax-purple/20 transition-all hover:shadow-[4px_4px_0px_#5E17EB] overflow-hidden"
              >
                {article.featured_image && (
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={article.featured_image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className={cn(
                      "absolute top-3 left-3 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white",
                      catInfo.bgColor
                    )}>
                      {catInfo.label}
                    </span>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-sm font-bold text-ajax-black dark:text-ajax-white group-hover:text-ajax-purple transition-colors line-clamp-2 mb-2">
                    {article.title}
                  </h3>
                  {article.excerpt && (
                    <p className="text-xs text-ajax-black/55 dark:text-ajax-white/55 line-clamp-2 mb-3">
                      {article.excerpt}
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-[10px] text-ajax-black/40 dark:text-ajax-white/40">
                    {article.reading_time && (
                      <span className="flex items-center gap-1">
                        <SolarIcon name="clock" className="w-3 h-3" />
                        {article.reading_time} min
                      </span>
                    )}
                    {article.published_at && (
                      <span>
                        {new Date(article.published_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            href={`/noticias?category=${category}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-ajax-purple hover:bg-ajax-purple/90 text-white text-sm font-semibold uppercase tracking-wider transition-all hover:shadow-[4px_4px_0px_#131313] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Ver todos os artigos
            <SolarIcon name="arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
