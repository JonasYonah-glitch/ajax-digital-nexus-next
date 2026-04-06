import { MetadataRoute } from 'next';
import { createSupabaseServer } from '@/lib/supabase/server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createSupabaseServer();
  const { data: news } = await supabase
    .from('news')
    .select('slug, updated_at, published_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  const staticPages: MetadataRoute.Sitemap = [
    { url: 'https://ajax.dev.br', lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: 'https://ajax.dev.br/noticias', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: 'https://ajax.dev.br/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://ajax.dev.br/agendamento', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://ajax.dev.br/faq', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: 'https://ajax.dev.br/servicos/criacao-de-sites', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://ajax.dev.br/servicos/automacao-ia', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://ajax.dev.br/servicos/ecommerce', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://ajax.dev.br/terms', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://ajax.dev.br/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];

  const newsPages: MetadataRoute.Sitemap = (news || []).map((item: any) => ({
    url: `https://ajax.dev.br/noticias/${item.slug}`,
    lastModified: new Date(item.updated_at || item.published_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...newsPages];
}
