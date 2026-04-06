import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/cliente/', '/auth', '/reset-password', '/admin/'],
      },
      {
        userAgent: 'Googlebot',
        allow: ['/', '/noticias/', '/servicos/'],
        disallow: ['/api/', '/cliente/', '/auth', '/reset-password', '/admin/'],
      },
      // AI Crawlers - ALLOW for GEO
      ...['GPTBot', 'ChatGPT-User', 'Google-Extended', 'PerplexityBot', 'ClaudeBot', 'Bytespider', 'Amazonbot', 'anthropic-ai', 'cohere-ai'].map(bot => ({
        userAgent: bot,
        allow: ['/', '/noticias/', '/servicos/', '/faq'],
        disallow: ['/api/', '/cliente/', '/auth', '/admin/'],
      })),
    ],
    sitemap: 'https://ajax.dev.br/sitemap.xml',
  };
}
