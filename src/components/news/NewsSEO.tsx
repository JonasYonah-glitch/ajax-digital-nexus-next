import { Helmet } from 'react-helmet-async';
import { News } from '@/types/news';
import { SEO_CONFIG } from '@/config/seo';
import { getCategoryInfo } from '@/types/news';

interface NewsSEOProps {
  news: News;
}

/**
 * Strip markdown syntax for plain text (used in articleBody for schema.org)
 */
function stripMarkdown(content: string): string {
  return content
    .replace(/#{1,6}\s+/g, '')        // headers
    .replace(/\*\*([^*]+)\*\*/g, '$1') // bold
    .replace(/\*([^*]+)\*/g, '$1')     // italic
    .replace(/`([^`]+)`/g, '$1')       // inline code
    .replace(/```[\s\S]*?```/g, '')    // code blocks
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // links
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '') // images
    .replace(/>\s+/g, '')             // blockquotes
    .replace(/[-*+]\s+/g, '')         // list items
    .replace(/\d+\.\s+/g, '')         // ordered list items
    .replace(/---+/g, '')             // horizontal rules
    .replace(/\n{3,}/g, '\n\n')       // excess newlines
    .trim();
}

export function NewsSEO({ news }: NewsSEOProps) {
  const title = news.meta_title || `${news.title} | ${SEO_CONFIG.siteName}`;
  const description = news.meta_description || news.excerpt || `Leia "${news.title}" no blog da Ajax Hub.`;
  const url = `${SEO_CONFIG.siteUrl}/noticias/${news.slug}`;
  const image = news.featured_image || `${SEO_CONFIG.siteUrl}/og-image.png`;
  const categoryInfo = getCategoryInfo(news.category);
  const plainContent = stripMarkdown(news.content);
  const wordCount = plainContent.split(/\s+/).filter(Boolean).length;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: news.title,
    description: description,
    articleBody: plainContent.substring(0, 5000),
    wordCount: wordCount,
    inLanguage: 'pt-BR',
    isAccessibleForFree: true,
    image: {
      '@type': 'ImageObject',
      url: image,
      width: 1200,
      height: 630,
    },
    datePublished: news.published_at,
    dateModified: news.updated_at,
    author: {
      '@type': 'Person',
      name: news.author_name || 'Ajax Hub',
      url: SEO_CONFIG.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg`,
        width: 900,
        height: 900,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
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
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SEO_CONFIG.siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Notícias',
        item: `${SEO_CONFIG.siteUrl}/noticias`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: news.title,
        item: url,
      },
    ],
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="author" content={news.author_name || 'Ajax Hub'} />

      {/* AI Content Declaration (GEO) */}
      <meta name="ai-content-declaration" content="human-assisted" />

      {/* Robots with rich snippets */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

      {/* Open Graph */}
      <meta property="og:type" content="article" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={news.title} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:site_name" content={SEO_CONFIG.siteName} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="article:published_time" content={news.published_at || ''} />
      <meta property="article:modified_time" content={news.updated_at} />
      <meta property="article:author" content={news.author_name || 'Ajax Hub'} />
      <meta property="article:section" content={categoryInfo.label} />
      {news.tags?.map((tag, index) => (
        <meta key={index} property="article:tag" content={tag} />
      ))}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@ajax_hub" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* RSS Feed Discovery */}
      <link rel="alternate" type="application/rss+xml" title="Ajax Hub Blog" href={`${SEO_CONFIG.siteUrl}/api/feed`} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(articleSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
    </Helmet>
  );
}
