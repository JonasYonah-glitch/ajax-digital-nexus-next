import type { Metadata } from 'next';
import { createSupabaseServer } from '@/lib/supabase/server';
import { SEO_CONFIG } from '@/config/seo';
import NewsListClient from './NewsListClient';

export const revalidate = 3600; // ISR: revalidate every 1 hour

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }): Promise<Metadata> {
  const { page } = await searchParams;
  const pageNum = parseInt(page || '1', 10);
  const baseUrl = `${SEO_CONFIG.siteUrl}/noticias`;

  const meta: Metadata = {
    title: pageNum > 1 ? `Blog & Notícias - Página ${pageNum} | Florianópolis` : 'Blog & Notícias de Tecnologia | Florianópolis',
    description: 'Acompanhe as últimas notícias sobre tecnologia, inteligência artificial, desenvolvimento web, e-commerce e marketing digital. Conteúdo exclusivo da Ajax Hub.',
    keywords: 'blog tecnologia, notícias desenvolvimento web, dicas automação, tendências ecommerce, inteligência artificial, marketing digital, Ajax Hub blog',
    alternates: {
      canonical: pageNum > 1 ? `${baseUrl}?page=${pageNum}` : baseUrl,
    },
  };

  // SEO Pagination: rel prev/next
  const other: Record<string, string> = {};
  if (pageNum > 1) {
    other['prev'] = pageNum === 2 ? baseUrl : `${baseUrl}?page=${pageNum - 1}`;
  }
  // We always add next (will be correct for most pages with content)
  other['next'] = `${baseUrl}?page=${pageNum + 1}`;
  meta.other = other;

  return meta;
}

// CollectionPage JSON-LD
const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Blog & Notícias | Ajax Hub',
  description: 'Acompanhe as últimas notícias sobre tecnologia, automação, e-commerce e tendências digitais.',
  url: `${SEO_CONFIG.siteUrl}/noticias`,
  publisher: {
    '@type': 'Organization',
    name: 'Ajax Hub',
    url: SEO_CONFIG.siteUrl,
    logo: { '@type': 'ImageObject', url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg` },
  },
};

export default async function NoticiasPage() {
  // Fetch initial news data server-side
  const supabase = createSupabaseServer();
  const { data: news } = await supabase
    .from('news')
    .select('id, title, slug, excerpt, featured_image, published_at, author_name, tags, category, priority, is_featured, reading_time')
    .eq('status', 'published')
    .order('is_featured', { ascending: false })
    .order('priority', { ascending: false })
    .order('published_at', { ascending: false })
    .limit(30);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <NewsListClient initialNews={news || []} />
    </>
  );
}
