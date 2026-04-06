'use client';

import { useState, useMemo, useCallback, memo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';
import { NewsCard } from '@/components/news/NewsCard';
import { NewsGridSkeleton, NewsCardSkeleton } from '@/components/news/NewsCardSkeleton';
import { GSAPStagger } from '@/components/motion/GSAPStagger';
import { gsap } from '@/lib/gsap-setup';
import {
  AllIcon, TechIcon, AIIcon, MarketingIcon, DevIcon, BusinessIcon,
  WebIcon, CartIcon, BotIcon, ChatIcon, GearIcon, PeopleIcon, SparkleIcon
} from '@/components/news/NewsIcons';
import { usePublishedNews } from '@/hooks/useNews';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { NEWS_CATEGORIES, getCategoryInfo } from '@/types/news';

const ITEMS_PER_PAGE = 9;
const GRID_PER_PAGE = 6;

// Category config for tabs - custom SVG icons
const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; short: string }> = {
  all: { icon: AllIcon, short: 'Todas' },
  tecnologia: { icon: TechIcon, short: 'Tech' },
  ia: { icon: AIIcon, short: 'IA' },
  marketing: { icon: MarketingIcon, short: 'Marketing' },
  desenvolvimento: { icon: DevIcon, short: 'Dev' },
  negocios: { icon: BusinessIcon, short: 'Negócios' },
};

// Category tab component
const CategoryTab = memo(({
  category,
  isActive,
  onClick
}: {
  category: { value: string; label: string; bgColor: string; textColor: string };
  isActive: boolean;
  onClick: () => void;
}) => {
  const config = CATEGORY_CONFIG[category.value] || { icon: AllIcon, short: category.label };
  const Icon = config.icon;
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium uppercase tracking-wider whitespace-nowrap transition-all border flex-shrink-0",
        isActive
          ? "text-white border-transparent shadow-md " + (category.value === 'all' ? 'bg-ajax-black dark:bg-ajax-white dark:text-ajax-black' : category.bgColor)
          : "text-ajax-black/80 dark:text-ajax-white/80 border-ajax-black/15 dark:border-white/15 hover:border-ajax-purple hover:text-ajax-purple bg-ajax-white dark:bg-ajax-depth shadow-sm"
      )}
    >
      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
      <span className="hidden md:inline">{category.label}</span>
      <span className="md:hidden">{config.short}</span>
    </button>
  );
});
CategoryTab.displayName = 'CategoryTab';

export default function News() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const { data: news, isLoading, error } = usePublishedNews(30, 0);

  // Ref for the articles grid — used for category transition animation
  const gridRef = useRef<HTMLDivElement>(null);

  // Sync URL params
  useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('q');
    if (cat && cat !== selectedCategory) setSelectedCategory(cat);
    if (q && q !== searchQuery) setSearchQuery(q);
  }, [searchParams]);

  // Categories with "All" option
  const categories = useMemo(() => [
    { value: 'all', label: 'Todas', textColor: 'text-ajax-black dark:text-ajax-white', bgColor: 'bg-ajax-black dark:bg-ajax-white' },
    ...NEWS_CATEGORIES
  ], []);

  // Filtered news by search and category
  const filteredNews = useMemo(() => {
    if (!news) return [];
    return news.filter(item => {
      const matchesSearch = !searchQuery ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [news, searchQuery, selectedCategory]);

  // Featured news (first items when no filters on page 1)
  const showFeatured = !searchQuery && selectedCategory === 'all' && currentPage === 1 && filteredNews.length >= 4;
  const featuredMain = showFeatured ? filteredNews[0] : null;
  const featuredSecondary = showFeatured ? filteredNews.slice(1, 3) : [];
  const trendingSidebar = showFeatured ? filteredNews.slice(3, 8) : [];

  // Grid articles (exclude featured items)
  const gridNews = useMemo(() => {
    if (showFeatured) return filteredNews.slice(8);
    return filteredNews;
  }, [filteredNews, showFeatured]);

  // Pagination for grid
  const perPage = showFeatured ? GRID_PER_PAGE : ITEMS_PER_PAGE;
  const totalPages = Math.ceil(gridNews.length / perPage);
  const displayNews = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    return gridNews.slice(start, start + perPage);
  }, [gridNews, currentPage, perPage]);

  // Handlers
  const handleCategoryChange = useCallback((category: string) => {
    const cards = gridRef.current?.querySelectorAll('.news-card');

    const applyChange = () => {
      setSelectedCategory(category);
      setCurrentPage(1);
      const params = new URLSearchParams(searchParams);
      if (category === 'all') params.delete('category');
      else params.set('category', category);
      router.replace(`/noticias?${params.toString()}`);
    };

    if (cards && cards.length > 0) {
      gsap.to(cards, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        stagger: 0.03,
        ease: 'power2.in',
        overwrite: 'auto',
        onComplete: applyChange,
      });
    } else {
      applyChange();
    }
  }, [searchParams, router]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setCurrentPage(1);
    router.replace('/noticias');
  }, [router]);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    // Send to n8n webhook
    try {
      await fetch('https://n8n-hook.ajax.dev.br/webhook/a0307d59-51c7-459e-a360-0693d3103230', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsletterEmail,
          source: 'blog',
          date: new Date().toISOString(),
          category: selectedCategory !== 'all' ? selectedCategory : null,
          page_url: window.location.href,
        }),
      });
    } catch {
      // Silently fail - still show success to user
    }

    setNewsletterSubmitted(true);
    setNewsletterEmail('');
  };

  // Get current category info for header
  const currentCategoryInfo = selectedCategory !== 'all' ? getCategoryInfo(selectedCategory) : null;

  return (
    <>
      {/* SEO metadata + JSON-LD handled by app/noticias/page.tsx (server component) */}

      <div className="relative min-h-screen bg-ajax-white dark:bg-ajax-black" style={{ contain: 'layout style' }}>

        {/* Hero Header */}
        <div className="relative pt-20 pb-6" style={{ minHeight: '200px' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <PageBreadcrumbs className="mb-6" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple dark:text-[#7B3FFF] mb-4">
                  <AllIcon className="w-3.5 h-3.5" />
                  Blog
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ajax-black dark:text-ajax-white">
                  {currentCategoryInfo ? (
                    <span className={currentCategoryInfo.textColor}>{currentCategoryInfo.label}</span>
                  ) : (
                    <>Blog & <span className="gradient-text">Notícias</span></>
                  )}
                </h1>

                <p className="text-ajax-black/70 dark:text-ajax-white/70 max-w-xl mt-2 text-sm sm:text-base">
                  Acompanhe as últimas tendências em tecnologia e transformação digital.
                </p>
              </div>

              {/* Search - desktop */}
              <div className="relative w-full md:w-72">
                <SolarIcon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ajax-black/50 dark:text-ajax-white/50" />
                <Input
                  type="text"
                  placeholder="Buscar artigos..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="pl-10 pr-9 h-11 text-sm bg-ajax-surface dark:bg-ajax-depth border-ajax-black/10 dark:border-white/10 focus:border-ajax-purple dark:focus:border-ajax-purple rounded-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(''); setCurrentPage(1); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-ajax-surface dark:hover:bg-ajax-depth"
                  >
                    <SolarIcon name="x" className="w-3.5 h-3.5 text-ajax-black/50 dark:text-ajax-white/50" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <nav className="relative z-10">
          <div className="relative">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide py-3 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory">
              {categories.map((category) => (
                <div key={category.value} className="snap-start">
                  <CategoryTab
                    category={category}
                    isActive={selectedCategory === category.value}
                    onClick={() => handleCategoryChange(category.value)}
                  />
                </div>
              ))}
              {/* Spacer to prevent last item from being cut */}
              <div className="w-4 flex-shrink-0 sm:hidden" aria-hidden />
            </div>
          </div>
        </nav>

        {/* Active filter indicator */}
        {(searchQuery || selectedCategory !== 'all') && (
          <div className="relative z-10 bg-ajax-purple/5 dark:bg-ajax-purple/10 py-3 border-b border-ajax-purple/10 dark:border-ajax-purple/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-ajax-purple font-medium">
                  {filteredNews.length} {filteredNews.length === 1 ? 'resultado' : 'resultados'}
                  {searchQuery && <> para "<strong>{searchQuery}</strong>"</>}
                </span>
                <button
                  onClick={clearFilters}
                  className="px-3 py-1 bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple hover:bg-ajax-purple/20 dark:hover:bg-ajax-purple/30 transition-colors text-xs font-semibold uppercase tracking-wider"
                >
                  Limpar filtros
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Grid */}
        {(featuredMain || isLoading) && (
          <section className="relative z-10 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              {isLoading ? (
                <div className="space-y-4">
                  <NewsCardSkeleton variant="featured" className="h-[220px] sm:h-[300px] md:h-[420px]" />
                  <div className="grid grid-cols-2 gap-3">
                    <NewsCardSkeleton variant="featured" className="h-36 sm:h-48" />
                    <NewsCardSkeleton variant="featured" className="h-36 sm:h-48" />
                  </div>
                </div>
              ) : (
              <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Sidebar - Services */}
                <aside className="hidden lg:block lg:col-span-2">
                  <div className="sticky top-32 space-y-3">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 bg-ajax-purple flex items-center justify-center">
                        <SparkleIcon className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-ajax-black dark:text-ajax-white">
                        Serviços
                      </span>
                    </div>

                    {[
                      { id: 'websites', to: '/servicos/criacao-de-sites', icon: WebIcon, label: 'Websites' },
                      { id: 'ecommerce', to: '/servicos/ecommerce', icon: CartIcon, label: 'E-commerce' },
                      { id: 'automacao', to: '/servicos/automacao-ia', icon: BotIcon, label: 'IA & Automação' },
                      { id: 'whatsapp', to: '/#services', icon: ChatIcon, label: 'API WhatsApp' },
                      { id: 'n8n', to: '/#services', icon: GearIcon, label: 'Automação N8N' },
                      { id: 'crm', to: '/#services', icon: PeopleIcon, label: 'CRM Comercial' },
                    ].map((service) => (
                      <Link
                        key={service.id}
                        href={service.to}
                        className="group flex items-center gap-2.5 p-2.5 bg-ajax-white dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple transition-all duration-300"
                      >
                        <div className="w-8 h-8 flex items-center justify-center bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple group-hover:bg-ajax-purple/20 dark:group-hover:bg-ajax-purple/30 transition-colors">
                          <service.icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-ajax-black/70 dark:text-ajax-white/70 group-hover:text-ajax-purple transition-colors">
                          {service.label}
                        </span>
                      </Link>
                    ))}

                    {/* CTA */}
                    <div className="relative mt-4 p-4 bg-ajax-purple text-white overflow-hidden">
                      <div className="relative z-10">
                        <div className="w-7 h-7 bg-white/20 flex items-center justify-center mb-2">
                          <SolarIcon name="zap" className="w-3.5 h-3.5" />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Ajax Hub</p>
                        <p className="text-sm font-semibold mt-1">Transforme seu negócio</p>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider mt-2 px-3 py-1.5 bg-white/20 hover:bg-white/30 transition-colors"
                        >
                          Fale conosco
                          <SolarIcon name="arrow-right" className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </aside>

                {/* Main Featured + Secondary */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Main article */}
                  <NewsCard news={featuredMain} variant="featured" className="h-[220px] sm:h-[300px] md:h-[420px]" priority />

                  {/* Secondary articles - desktop only (mobile version below) */}
                  <div className="hidden lg:grid grid-cols-2 gap-4">
                    {featuredSecondary.map((item) => (
                      <NewsCard key={item.id} news={item} variant="featured" className="h-52 sm:h-64 [&_h2]:text-sm [&_h2]:sm:text-base [&_h2]:md:text-lg [&_h2]:lg:text-xl" showMeta={false} showExcerpt={false} />
                    ))}
                  </div>
                </div>

                {/* Right Sidebar - Em Alta */}
                <aside className="hidden lg:block lg:col-span-3">
                  <div className="sticky top-32">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 bg-ajax-purple flex items-center justify-center">
                        <SolarIcon name="trending-up" className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-ajax-black dark:text-ajax-white">
                        Em Alta
                      </span>
                    </div>

                    <div className="bg-ajax-white dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10 p-4">
                      {trendingSidebar.map((item, index) => (
                        <NewsCard
                          key={item.id}
                          news={item}
                          variant="compact"
                          index={index}
                        />
                      ))}
                    </div>

                    {filteredNews.length > 8 && (
                      <button
                        onClick={() => {
                          const section = document.getElementById('articles-section');
                          section?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full mt-4 py-3 px-4 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple transition-all flex items-center justify-center gap-2 group"
                      >
                        <span className="text-xs font-semibold text-ajax-purple uppercase tracking-wider">
                          Ver mais {filteredNews.length - 8} artigos
                        </span>
                        <SolarIcon name="arrow-right" className="w-3.5 h-3.5 text-ajax-purple group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>
                </aside>
              </div>

              {/* Mobile/Tablet: Show secondary articles */}
              <div className="grid grid-cols-2 gap-3 mt-4 lg:hidden">
                {featuredSecondary.map((item) => (
                  <NewsCard key={item.id} news={item} variant="featured" className="h-36 sm:h-48 [&_h2]:text-xs [&_h2]:sm:text-sm [&_h2]:leading-tight" showMeta={false} showExcerpt={false} />
                ))}
              </div>
              </>
              )}
            </div>
          </section>
        )}

        {/* Content */}
        <section id="articles-section" className="relative z-10 py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <NewsGridSkeleton count={6} />
            ) : error ? (
              <div className="text-center py-20">
                <p className="text-red-500">{t('news.error') || 'Erro ao carregar notícias.'}</p>
              </div>
            ) : displayNews.length > 0 ? (
              <>
                {/* Section Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-8 bg-ajax-purple" />
                    <h2 className="text-xl font-extrabold text-ajax-black dark:text-ajax-white">
                      {searchQuery ? 'Resultados da busca' : selectedCategory !== 'all' ? `Artigos de ${currentCategoryInfo?.label}` : 'Artigos Recentes'}
                    </h2>
                  </div>
                  <span className="text-sm text-ajax-black/70 dark:text-ajax-white/70">
                    {filteredNews.length} artigos
                  </span>
                </div>

                {/* Articles Grid */}
                <div ref={gridRef}>
                  <GSAPStagger animation="fadeUp" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
                    {displayNews.map((item) => (
                      <div key={item.id} className="news-card">
                        <NewsCard news={item} variant="default" />
                      </div>
                    ))}
                  </GSAPStagger>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex flex-col items-center gap-4">
                    {/* Page numbers */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); document.getElementById('articles-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                        disabled={currentPage === 1}
                        className="gap-1 rounded-none"
                        aria-label="Página anterior"
                      >
                        <SolarIcon name="chevron-left" className="w-4 h-4" />
                        <span className="hidden sm:inline">Anterior</span>
                      </Button>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          let pageNum: number;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }

                          return (
                            <button
                              key={pageNum}
                              onClick={() => { setCurrentPage(pageNum); document.getElementById('articles-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                              className={cn(
                                "w-10 h-10 text-sm font-medium transition-all",
                                currentPage === pageNum
                                  ? "bg-ajax-purple text-white shadow-lg shadow-ajax-purple/20"
                                  : "text-ajax-black/60 dark:text-ajax-white/60 hover:bg-ajax-surface dark:hover:bg-ajax-depth"
                              )}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { setCurrentPage(p => Math.min(totalPages, p + 1)); document.getElementById('articles-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                        disabled={currentPage === totalPages}
                        className="gap-1 rounded-none"
                        aria-label="Próxima página"
                      >
                        <span className="hidden sm:inline">Próxima</span>
                        <SolarIcon name="chevron-right" className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Page info */}
                    <span className="text-xs text-ajax-black/70 dark:text-ajax-white/70">
                      Página {currentPage} de {totalPages} — {gridNews.length} artigos
                    </span>
                  </div>
                )}

                {/* Ver mais button (when only 1 page but there are more articles via featured) */}
                {totalPages <= 1 && gridNews.length > 0 && gridNews.length > displayNews.length && (
                  <div className="flex justify-center">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(2)}
                      className="gap-2 rounded-none px-6"
                    >
                      Ver mais artigos
                      <SolarIcon name="arrow-right" className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : filteredNews.length === 0 && (searchQuery || selectedCategory !== 'all') ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-ajax-surface dark:bg-ajax-depth mb-4">
                  <SolarIcon name="search" className="w-7 h-7 text-ajax-black/50 dark:text-ajax-white/50" />
                </div>
                <h3 className="text-xl font-extrabold text-ajax-black/80 dark:text-ajax-white/80 mb-2">
                  Nenhum artigo encontrado
                </h3>
                <p className="text-ajax-black/70 dark:text-ajax-white/70 mb-6 max-w-md mx-auto">
                  Tente ajustar seus filtros ou buscar por outro termo.
                </p>
                <Button variant="outline" onClick={clearFilters} className="rounded-none">
                  Limpar filtros
                </Button>
              </div>
            ) : null}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 relative z-10 overflow-hidden">
          <div className="absolute inset-0 bg-ajax-purple" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 mb-6">
              <SolarIcon name="mail" className="w-7 h-7 text-white" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              {t('news.newsletterTitle') || 'Fique por dentro das novidades'}
            </h2>
            <p className="text-purple-100 mb-8 text-sm sm:text-base">
              {t('news.newsletterDescription') || 'Receba as últimas notícias e tendências diretamente no seu email.'}
            </p>

            {newsletterSubmitted ? (
              <div className="flex items-center justify-center gap-3 text-white py-4">
                <SolarIcon name="check-circle-2" className="w-6 h-6 text-white/80" />
                <span className="text-lg font-medium">Inscrito com sucesso!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  required
                  placeholder={t('news.emailPlaceholder') || 'Seu melhor email'}
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/15 focus:border-white/40 rounded-none"
                />
                <Button type="submit" className="h-12 bg-white text-ajax-purple hover:bg-ajax-surface font-semibold uppercase tracking-wider rounded-none px-6 shadow-lg">
                  Inscrever-se
                  <SolarIcon name="arrow-right" className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}

            <p className="text-xs text-white/50 mt-4">
              Sem spam. Cancele quando quiser.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
