'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';
import { NewsSEO } from '@/components/news/NewsSEO';
import { NewsContent } from '@/components/news/NewsContent';
import { NewsCard } from '@/components/news/NewsCard';
import { ArticleServiceCTA, SidebarServiceCTA, RelatedServicesStrip, ScrollTriggeredCTA } from '@/components/news/LeadConversion';
import { useNewsBySlug, usePublishedNews } from '@/hooks/useNews';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getCategoryInfo } from '@/types/news';
import { cn } from '@/lib/utils';

export default function NewsArticle() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { t } = useLanguage();
  const { toast } = useToast();
  const { data: news, isLoading, error } = useNewsBySlug(slug || '');
  const { data: allNews } = usePublishedNews(20, 0);
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  // Reading progress bar — based on full page scroll
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        setReadProgress(progress);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [news]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setReadProgress(0);
  }, [slug]);

  // Related articles - same category, excluding current
  const relatedNews = useMemo(() => {
    if (!allNews || !news) return [];
    const sameCategory = allNews.filter(
      item => item.slug !== slug && item.category === news.category
    );
    if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
    return allNews.filter(item => item.slug !== slug).slice(0, 3);
  }, [allNews, news, slug]);

  // Trending (most recent, excluding current)
  const trendingNews = useMemo(() => {
    if (!allNews) return [];
    return [...allNews]
      .filter(item => item.slug !== slug)
      .slice(0, 5);
  }, [allNews, slug]);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getReadingTime = (content: string) => {
    const words = content.split(/\s+/).length;
    return Math.ceil(words / 200);
  };

  const handleShare = async (platform?: string) => {
    const url = window.location.href;
    const title = news?.title || 'Notícia';
    const text = news?.excerpt || '';

    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'copy') {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: t('news.linkCopied') || 'Link copiado!',
        description: t('news.linkCopiedDescription') || 'O link foi copiado para a área de transferência.',
      });
    } else if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // User cancelled share
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ajax-white dark:bg-ajax-black">
        <div className="text-center">
          <SolarIcon name="loader-2" className="w-10 h-10 animate-spin text-ajax-purple mx-auto mb-4" />
          <p className="text-ajax-black/55 dark:text-ajax-white/55 text-sm">Carregando artigo...</p>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-ajax-white dark:bg-ajax-black">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-ajax-surface dark:bg-ajax-depth mb-6">
            <SolarIcon name="book-open" className="w-10 h-10 text-ajax-black/50 dark:text-ajax-white/50" />
          </div>
          <h1 className="text-2xl font-bold text-ajax-black dark:text-ajax-white mb-2">
            {t('news.notFound') || 'Artigo não encontrado'}
          </h1>
          <p className="text-ajax-black/55 dark:text-ajax-white/55 mb-6">
            O artigo que você está procurando não existe ou foi removido.
          </p>
          <Button
            onClick={() => router.push('/noticias')}
            className="gap-2 bg-ajax-purple hover:bg-ajax-purple/90"
          >
            <SolarIcon name="arrow-left" className="w-4 h-4" />
            Voltar para notícias
          </Button>
        </div>
      </div>
    );
  }

  const categoryInfo = getCategoryInfo(news.category);
  const readingTime = getReadingTime(news.content);

  return (
    <>
      <NewsSEO news={news} />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-ajax-black/5 dark:bg-white/5">
        <div
          className="h-full bg-ajax-purple transition-[width] duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="min-h-screen bg-ajax-white dark:bg-ajax-black">
        {/* Hero with Featured Image */}
        {news.featured_image && (
          <section className="relative h-[40vh] sm:h-[45vh] md:h-[55vh] lg:h-[65vh] overflow-hidden">
            <img
              src={news.featured_image}
              alt={news.title}
              loading="eager"
              width="1200"
              height="630"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />

            {/* Back button */}
            <div className="absolute top-20 sm:top-24 left-0 right-0">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <button
                  onClick={() => router.push('/noticias')}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/80 hover:text-white transition-colors bg-ajax-black/30 hover:bg-ajax-black/50 px-3 py-1.5 sm:px-4 sm:py-2"
                >
                  <SolarIcon name="arrow-left" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Voltar
                </button>
              </div>
            </div>

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 pb-4 sm:pb-8 md:pb-10">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <span className={cn(
                    "inline-flex px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-white mb-2 sm:mb-4",
                    categoryInfo.bgColor
                  )}>
                    {categoryInfo.label}
                  </span>
                  <h1 className="news-speakable-headline text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-4 leading-tight">
                    {news.title}
                  </h1>
                  {news.excerpt && (
                    <p className="news-speakable-summary text-ajax-white/70 text-xs sm:text-base md:text-lg mb-3 sm:mb-5 max-w-2xl line-clamp-2">
                      {news.excerpt}
                    </p>
                  )}

                  {/* Meta bar */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-sm text-ajax-white/70">
                    {news.author_name && (
                      <span className="flex items-center gap-1 sm:gap-2">
                        <div className="w-5 h-5 sm:w-8 sm:h-8 bg-white/20 flex items-center justify-center text-white text-[9px] sm:text-xs font-bold flex-shrink-0">
                          {news.author_name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-white/90 font-medium">{news.author_name}</span>
                      </span>
                    )}
                    <span className="w-px h-3 sm:h-4 bg-white/30" />
                    {news.published_at && (
                      <span className="flex items-center gap-1 sm:gap-1.5">
                        <SolarIcon name="calendar" className="w-3 h-3 sm:w-4 sm:h-4" />
                        {formatDate(news.published_at)}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <SolarIcon name="clock" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {readingTime} min
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main Content Area */}
        <section className="py-6 sm:py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 max-w-7xl mx-auto">

              {/* Left Column - Share */}
              <aside className="lg:col-span-1 order-2 lg:order-1">
                <div className="lg:sticky lg:top-24 space-y-3">
                  <div className="hidden lg:flex flex-col items-center gap-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ajax-black/50 dark:text-ajax-white/50 mb-1">
                      Share
                    </p>
                    {[
                      { platform: 'facebook', iconName: 'facebook', bg: 'bg-ajax-purple hover:bg-ajax-purple/90', label: 'Facebook' },
                      { platform: 'twitter', iconName: null, bg: 'bg-ajax-black hover:bg-ajax-black/90', label: 'X' },
                      { platform: 'linkedin', iconName: 'linkedin', bg: 'bg-ajax-purple hover:bg-ajax-purple/90', label: 'LinkedIn' },
                      { platform: 'copy', iconName: copied ? 'check' : 'copy', bg: 'bg-ajax-surface dark:bg-ajax-depth hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80', label: 'Copiar' },
                    ].map(({ platform, iconName, bg, label }) => (
                      <button
                        key={platform}
                        onClick={() => handleShare(platform)}
                        className={cn("w-10 h-10 text-white flex items-center justify-center transition-all hover:scale-110", bg, platform === 'copy' && 'text-ajax-black/70 dark:text-ajax-white/70')}
                        aria-label={label}
                      >
                        {platform === 'twitter' ? (
                          <span className="font-bold text-sm">𝕏</span>
                        ) : platform === 'copy' && copied ? (
                          <SolarIcon name="check" className="w-4 h-4 text-ajax-purple" />
                        ) : iconName ? (
                          <SolarIcon name={iconName} className="w-4 h-4" />
                        ) : null}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Main Article Content */}
              <article
                id="article-content"
                className="lg:col-span-7 order-1 lg:order-2"
              >
                {/* Header if no featured image */}
                {!news.featured_image && (
                  <div className="mb-6 sm:mb-8">
                    <PageBreadcrumbs className="mb-4 sm:mb-6" />

                    <span className={cn(
                      "inline-flex px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white mb-3 sm:mb-4",
                      categoryInfo.bgColor
                    )}>
                      {categoryInfo.label}
                    </span>

                    <h1 className="news-speakable-headline text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-ajax-black dark:text-ajax-white mb-3 sm:mb-4 leading-tight">
                      {news.title}
                    </h1>

                    {news.excerpt && (
                      <p className="news-speakable-summary text-ajax-black/55 dark:text-ajax-white/55 text-sm sm:text-lg mb-4 sm:mb-5">
                        {news.excerpt}
                      </p>
                    )}

                    {/* Meta bar */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-ajax-black/55 dark:text-ajax-white/55 pb-4 sm:pb-6 border-b border-ajax-black/10 dark:border-white/10">
                      {news.author_name && (
                        <span className="flex items-center gap-1.5 sm:gap-2">
                          <div className="w-6 h-6 sm:w-7 sm:h-7 bg-ajax-purple/10 dark:bg-ajax-purple/15 flex items-center justify-center text-ajax-purple dark:text-ajax-purple/80 text-[10px] sm:text-xs font-bold flex-shrink-0">
                            {news.author_name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-ajax-black/70 dark:text-ajax-white/70">{news.author_name}</span>
                        </span>
                      )}
                      {news.published_at && (
                        <span className="flex items-center gap-1 sm:gap-1.5">
                          <SolarIcon name="calendar" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          {formatDate(news.published_at)}
                        </span>
                      )}
                      <span className="flex items-center gap-1 sm:gap-1.5">
                        <SolarIcon name="clock" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        {readingTime} min
                      </span>
                    </div>
                  </div>
                )}

                {/* Breadcrumbs if has image */}
                {news.featured_image && (
                  <PageBreadcrumbs className="mb-6" />
                )}

                {/* Article body */}
                <NewsContent content={news.content} />

                {/* Contextual Service CTA — Lead conversion */}
                <ArticleServiceCTA category={news.category} />

                {/* Tags */}
                {news.tags && news.tags.length > 0 && (
                  <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-ajax-black/10 dark:border-white/10">
                    <div className="flex items-center justify-center gap-2 flex-wrap">
                      {news.tags.map((tag, index) => (
                        <Link
                          key={index}
                          href={`/noticias?q=${encodeURIComponent(tag)}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] sm:text-xs text-ajax-black/55 dark:text-ajax-white/55 border border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple/30 dark:hover:border-ajax-purple hover:text-ajax-purple dark:hover:text-ajax-purple/80 transition-colors"
                        >
                          <span className="text-ajax-black/25 dark:text-ajax-white/25">#</span>
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Author box */}
                {news.author_name && (
                  <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/5 dark:border-white/5">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 bg-ajax-purple flex items-center justify-center text-white text-sm sm:text-xl font-bold flex-shrink-0">
                        {news.author_name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-ajax-black/50 dark:text-ajax-white/50 mb-0.5 sm:mb-1">Autor</p>
                        <h3 className="text-base sm:text-lg font-bold text-ajax-black dark:text-ajax-white">
                          {news.author_name}
                        </h3>
                        <p className="text-xs sm:text-sm text-ajax-black/55 dark:text-ajax-white/55 mt-1">
                          Equipe Ajax Hub - Transformando negócios através da tecnologia.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Related Services Strip — Lead conversion */}
                <RelatedServicesStrip category={news.category} />

                {/* Share CTA */}
                <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-ajax-purple/5 dark:bg-ajax-purple/10 border border-ajax-purple/10 dark:border-ajax-purple/15">
                  <div className="text-center mb-3">
                    <h3 className="font-bold text-sm sm:text-base text-ajax-black dark:text-ajax-white mb-0.5 sm:mb-1">
                      Gostou do artigo?
                    </h3>
                    <p className="text-xs sm:text-sm text-ajax-black/60 dark:text-ajax-white/60">
                      Compartilhe com seus amigos e colegas!
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2.5">
                    {[
                      { platform: 'facebook', iconName: 'facebook', bg: 'bg-ajax-purple hover:bg-ajax-purple/90', label: 'Facebook' },
                      { platform: 'twitter', iconName: null, bg: 'bg-ajax-black hover:bg-ajax-black/90 dark:bg-ajax-depth dark:hover:bg-ajax-depth/80', label: 'X' },
                      { platform: 'linkedin', iconName: 'linkedin', bg: 'bg-ajax-purple hover:bg-ajax-purple/90', label: 'LinkedIn' },
                      { platform: 'copy', iconName: copied ? 'check' : 'copy', bg: 'bg-ajax-surface dark:bg-ajax-depth hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80', label: 'Copiar' },
                    ].map(({ platform, iconName, bg, label }) => (
                      <button
                        key={platform}
                        onClick={() => handleShare(platform)}
                        className={cn("w-9 h-9 sm:w-10 sm:h-10 text-white flex items-center justify-center transition-all active:scale-95", bg, platform === 'copy' && 'text-ajax-black/70 dark:text-ajax-white/70')}
                        aria-label={label}
                      >
                        {platform === 'twitter' ? (
                          <span className="font-bold text-sm">𝕏</span>
                        ) : platform === 'copy' && copied ? (
                          <SolarIcon name="check" className="w-4 h-4 text-ajax-purple" />
                        ) : iconName ? (
                          <SolarIcon name={iconName} className="w-4 h-4" />
                        ) : null}
                      </button>
                    ))}
                    <button
                      onClick={() => handleShare()}
                      className="w-9 h-9 sm:w-10 sm:h-10 bg-ajax-purple hover:bg-ajax-purple/90 text-white flex items-center justify-center transition-all active:scale-95"
                      aria-label="Compartilhar"
                    >
                      <SolarIcon name="share-2" className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Related Articles */}
                {relatedNews.length > 0 && (
                  <div className="mt-10 sm:mt-12 pt-8 border-t border-ajax-black/10 dark:border-white/10">
                    <div className="flex items-center gap-3 mb-5 sm:mb-6">
                      <div className="w-1 h-7 sm:h-8 bg-ajax-purple" />
                      <h2 className="text-lg sm:text-xl font-bold text-ajax-black dark:text-ajax-white">
                        Artigos Relacionados
                      </h2>
                    </div>
                    {/* Horizontal scroll on mobile, grid on desktop */}
                    <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible">
                      {relatedNews.map((item) => (
                        <div key={item.id} className="w-[75vw] max-w-[260px] sm:w-auto sm:min-w-0 flex-shrink-0 sm:flex-shrink">
                          <NewsCard news={item} variant="default" showExcerpt={false} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* Right Sidebar — compact, no scroll */}
              <aside className="lg:col-span-4 order-3">
                <div className="lg:sticky lg:top-24 space-y-4">

                  {/* Article Info Card — compact row */}
                  <div className="hidden lg:block p-4 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/5 dark:border-white/5">
                    <div className="space-y-2.5 text-sm">
                      {news.published_at && (
                        <div className="flex items-center justify-between">
                          <span className="text-ajax-black/55 dark:text-ajax-white/55 flex items-center gap-1.5">
                            <SolarIcon name="calendar" className="w-3.5 h-3.5" />
                            Publicado
                          </span>
                          <span className="font-medium text-ajax-black/70 dark:text-ajax-white/70">{formatDate(news.published_at)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-ajax-black/55 dark:text-ajax-white/55 flex items-center gap-1.5">
                          <SolarIcon name="clock" className="w-3.5 h-3.5" />
                          Leitura
                        </span>
                        <span className="font-medium text-ajax-black/70 dark:text-ajax-white/70">{readingTime} min</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-ajax-black/55 dark:text-ajax-white/55 flex items-center gap-1.5">
                          <SolarIcon name="book-open" className="w-3.5 h-3.5" />
                          Categoria
                        </span>
                        <span className={cn("font-medium", categoryInfo.textColor)}>{categoryInfo.label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Trending — compact list, no thumbnails, fits viewport */}
                  {trendingNews.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-ajax-black dark:text-ajax-white mb-3 flex items-center gap-2">
                        <SolarIcon name="trending-up" className="w-4 h-4 text-ajax-purple" />
                        Em alta
                      </h3>
                      <div className="bg-ajax-white dark:bg-ajax-depth border border-ajax-black/5 dark:border-white/5 p-4">
                        {trendingNews.slice(0, 5).map((item, index) => {
                          const itemCategory = getCategoryInfo(item.category);
                          return (
                            <Link
                              key={item.id}
                              href={`/noticias/${item.slug}`}
                              className="group flex items-start gap-3 py-3 border-b border-ajax-black/5 dark:border-white/5 last:border-0 last:pb-0 first:pt-0"
                            >
                              <span className="text-2xl font-black text-ajax-black/10 dark:text-white/10 group-hover:text-ajax-purple/60 transition-colors tabular-nums leading-none mt-0.5">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <div className="flex-1 min-w-0">
                                <span className={cn("text-[10px] font-bold uppercase tracking-wider", itemCategory.textColor)}>
                                  {itemCategory.label}
                                </span>
                                <h4 className="text-sm font-semibold text-ajax-black dark:text-ajax-white line-clamp-2 group-hover:text-ajax-purple transition-colors leading-snug">
                                  {item.title}
                                </h4>
                              </div>
                              {item.featured_image && (
                                <div className="w-14 h-14 flex-shrink-0 overflow-hidden bg-ajax-surface dark:bg-ajax-depth">
                                  <img
                                    src={item.featured_image}
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                    width="56"
                                    height="56"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                  />
                                </div>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Service CTA — Sidebar lead conversion */}
                  <SidebarServiceCTA category={news.category} />

                  {/* CTA */}
                  <Link
                    href="/noticias"
                    className="flex items-center justify-center gap-2 py-3 px-4 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple/30 dark:hover:border-ajax-purple/20 transition-all group"
                  >
                    <span className="text-sm font-medium text-ajax-purple dark:text-ajax-purple/80">
                      Ver todas as notícias
                    </span>
                    <SolarIcon name="arrow-right" className="w-3.5 h-3.5 text-ajax-purple dark:text-ajax-purple/80 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>

      {/* Scroll-Triggered Bottom CTA — Lead conversion */}
      <ScrollTriggeredCTA readProgress={readProgress} category={news.category} />
    </>
  );
}
