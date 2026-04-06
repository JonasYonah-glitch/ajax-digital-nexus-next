import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createSupabaseServer } from '@/lib/supabase/server';
import { SEO_CONFIG } from '@/config/seo';
import { getCategoryInfo } from '@/types/news';
import { extractFAQFromMarkdown } from '@/lib/content-utils';
import ArticleLoader from './ArticleLoader';

export const revalidate = 3600; // ISR: revalidate every 1 hour

// Generate static params for all published articles at build time
export async function generateStaticParams() {
  const supabase = createSupabaseServer();
  const { data } = await supabase
    .from('news')
    .select('slug')
    .eq('status', 'published');
  return (data || []).map((n: any) => ({ slug: n.slug }));
}

// Strip markdown for plain text
function stripMarkdown(content: string): string {
  return content
    .replace(/#{1,6}\s+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    .replace(/>\s+/g, '')
    .replace(/[-*+]\s+/g, '')
    .replace(/\d+\.\s+/g, '')
    .replace(/---+/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Generate metadata for SEO — this is the KEY advantage of Next.js over SPA
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createSupabaseServer();
  const { data: news } = await supabase
    .from('news')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (!news) return { title: 'Artigo não encontrado' };

  const title = news.meta_title || `${news.title} | ${SEO_CONFIG.siteName}`;
  const description = news.meta_description || news.excerpt || `Leia "${news.title}" no blog da Ajax Hub.`;
  const url = `${SEO_CONFIG.siteUrl}/noticias/${news.slug}`;
  const image = news.featured_image || `${SEO_CONFIG.siteUrl}/og-image.png`;
  const categoryInfo = getCategoryInfo(news.category);

  return {
    title: news.meta_title || news.title,
    description,
    authors: [{ name: news.author_name || 'Ajax Hub' }],
    keywords: news.tags?.join(', '),
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: SEO_CONFIG.siteName,
      locale: 'pt_BR',
      publishedTime: news.published_at || undefined,
      modifiedTime: news.updated_at,
      authors: [news.author_name || 'Ajax Hub'],
      tags: news.tags || [],
      images: [{ url: image, width: 1200, height: 630, alt: news.title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@ajax_hub',
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    other: {
      'ai-content-declaration': 'human-assisted',
      'article:section': categoryInfo.label,
      'article:published_time': news.published_at || '',
      'article:modified_time': news.updated_at || '',
      'article:author': news.author_name || 'Ajax Hub',
    },
  };
}

// Server Component — renders article with full SEO + passes data to client
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createSupabaseServer();

  // Fetch article
  const { data: news } = await supabase
    .from('news')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (!news) notFound();

  // Fetch related articles
  const { data: allNews } = await supabase
    .from('news')
    .select('id, title, slug, excerpt, featured_image, published_at, author_name, tags, category, priority, is_featured, reading_time')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(20);

  // Build JSON-LD schemas
  const plainContent = stripMarkdown(news.content || '');
  const wordCount = plainContent.split(/\s+/).filter(Boolean).length;
  const url = `${SEO_CONFIG.siteUrl}/noticias/${news.slug}`;
  const image = news.featured_image || `${SEO_CONFIG.siteUrl}/og-image.png`;
  const categoryInfo = getCategoryInfo(news.category);
  const description = news.meta_description || news.excerpt || '';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: news.title,
    description,
    articleBody: plainContent.substring(0, 5000),
    wordCount,
    inLanguage: 'pt-BR',
    isAccessibleForFree: true,
    image: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    datePublished: news.published_at,
    dateModified: news.updated_at,
    author: { '@type': 'Person', name: news.author_name || 'Ajax Hub', url: SEO_CONFIG.siteUrl },
    publisher: {
      '@type': 'Organization',
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
      logo: { '@type': 'ImageObject', url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg`, width: 900, height: 900 },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: news.tags?.join(', ') || '',
    articleSection: categoryInfo.label,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.news-speakable-headline', '.news-speakable-summary'],
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Notícias', item: `${SEO_CONFIG.siteUrl}/noticias` },
      { '@type': 'ListItem', position: 3, name: news.title, item: url },
    ],
  };

  // Extract FAQ pairs for FAQPage schema (if article has ## FAQ section)
  const faqPairs = extractFAQFromMarkdown(news.content || '');
  const faqSchema = faqPairs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqPairs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <>
      {/* JSON-LD — rendered server-side in HTML for crawlers */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      {/* Client component handles interactivity (progress bar, share, GSAP) */}
      <ArticleLoader news={news} allNews={allNews || []} />
    </>
  );
}
