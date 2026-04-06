import { SolarIcon } from '@/components/ui/Icon';
import { NewsFormData } from '@/types/news';
import { NewsContent } from '@/components/news/NewsContent';
import { cn } from '@/lib/utils';

interface NewsPreviewProps {
  data: NewsFormData;
  authorName?: string;
  className?: string;
}

export function NewsPreview({ data, authorName = 'Admin', className }: NewsPreviewProps) {
  const getReadingTime = (content: string) => {
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min`;
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className={cn("bg-ajax-white dark:bg-ajax-black rounded-2xl overflow-hidden", className)}>
      {/* Hero with Featured Image */}
      <div className="relative">
        {data.featured_image ? (
          <div className="relative h-[300px] md:h-[400px] overflow-hidden">
            <img
              src={data.featured_image}
              alt={data.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ajax-black via-ajax-black/50 to-transparent" />
          </div>
        ) : (
          <div className="h-[200px] bg-ajax-purple flex items-center justify-center">
            <span className="text-white/50 text-lg">Sem imagem destacada</span>
          </div>
        )}

        {/* Content overlay */}
        <div className={`${data.featured_image ? 'absolute bottom-0 left-0 right-0' : ''} p-6`}>
          <div className="max-w-4xl mx-auto">
            {/* Back button mock */}
            <div className="flex items-center gap-2 text-sm text-ajax-black/70 dark:text-ajax-white/70 mb-4 opacity-50">
              <SolarIcon name="arrow-left" className="w-4 h-4" />
              Voltar para notícias
            </div>

            {/* Tags */}
            {data.tags && data.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {data.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-ajax-purple text-white uppercase tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Category badge */}
            {data.category && (
              <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500 text-white uppercase tracking-wide mb-3">
                {data.category}
              </span>
            )}

            {/* Title */}
            <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold ${data.featured_image ? 'text-white' : 'text-ajax-black dark:text-white'} mb-4 leading-tight`}>
              {data.title || 'Título da Notícia'}
            </h1>

            {/* Excerpt */}
            {data.excerpt && (
              <p className={`text-base ${data.featured_image ? 'text-ajax-white/70' : 'text-ajax-black/60 dark:text-ajax-white/50'} mb-4 max-w-3xl`}>
                {data.excerpt}
              </p>
            )}

            {/* Meta */}
            <div className={`flex flex-wrap items-center gap-4 text-sm ${data.featured_image ? 'text-ajax-white/50' : 'text-ajax-black/60 dark:text-ajax-white/50'}`}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-ajax-purple flex items-center justify-center text-white font-semibold text-sm">
                  {authorName.charAt(0).toUpperCase()}
                </div>
                <span className={data.featured_image ? 'text-white' : 'text-ajax-black dark:text-white'}>
                  {authorName}
                </span>
              </div>
              <span className="w-px h-6 bg-white/15" />
              <span className="flex items-center gap-2">
                <SolarIcon name="calendar" className="w-4 h-4" />
                {formatDate()}
              </span>
              <span className="flex items-center gap-2">
                <SolarIcon name="clock" className="w-4 h-4" />
                {getReadingTime(data.content)} de leitura
              </span>
              <span className="flex items-center gap-2">
                <SolarIcon name="eye" className="w-4 h-4" />
                0 visualizações
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar - Share buttons mock */}
            <aside className="lg:col-span-1 order-2 lg:order-1">
              <div className="lg:sticky lg:top-4 flex lg:flex-col gap-2 justify-center">
                <div className="w-8 h-8 rounded-full bg-blue-600 opacity-50" />
                <div className="w-8 h-8 rounded-full bg-sky-500 opacity-50" />
                <div className="w-8 h-8 rounded-full bg-blue-700 opacity-50" />
                <div className="w-8 h-8 rounded-full bg-ajax-black/10 dark:bg-ajax-white/10 opacity-50" />
              </div>
            </aside>

            {/* Main Content */}
            <article className="lg:col-span-11 order-1 lg:order-2">
              <div className="bg-white dark:bg-ajax-depth rounded-2xl p-6 border border-ajax-black/15 dark:border-white/15 shadow-lg">
                {data.content ? (
                  <NewsContent content={data.content} />
                ) : (
                  <div className="text-center py-12 text-ajax-black/50 dark:text-ajax-white/50">
                    <p>O conteúdo da notícia aparecerá aqui...</p>
                  </div>
                )}
              </div>

              {/* Tags at bottom */}
              {data.tags && data.tags.length > 0 && (
                <div className="mt-6 pt-6 border-t border-ajax-black/15 dark:border-white/15">
                  <div className="flex items-center gap-3 flex-wrap">
                    <SolarIcon name="tag" className="w-4 h-4 text-ajax-black/50 dark:text-ajax-white/50" />
                    <span className="text-sm text-ajax-black/55 dark:text-ajax-white/55">Tags:</span>
                    {data.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-sm font-medium rounded-full bg-ajax-surface dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Share CTA mock */}
              <div className="mt-6 p-4 rounded-xl bg-ajax-purple/10 border border-ajax-purple/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-ajax-black dark:text-white text-sm">
                      Gostou do artigo?
                    </h3>
                    <p className="text-xs text-ajax-black/60 dark:text-ajax-white/50">
                      Compartilhe com seus amigos!
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-ajax-purple text-white text-sm opacity-75">
                    <SolarIcon name="share-2" className="w-4 h-4" />
                    Compartilhar
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Preview indicator */}
      <div className="bg-ajax-purple text-white text-center py-2 text-sm font-medium">
        Preview - Esta é uma visualização de como a notícia aparecerá no site
      </div>
    </div>
  );
}
