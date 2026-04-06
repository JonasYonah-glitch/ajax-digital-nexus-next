import { createSupabaseServer } from '@/lib/supabase/server';

const SITE_URL = 'https://ajax.dev.br';
const SITE_NAME = 'Ajax Hub';
const SITE_DESCRIPTION = 'Blog de tecnologia, inteligência artificial, desenvolvimento web, e-commerce e marketing digital.';

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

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

export async function GET() {
  const supabase = createSupabaseServer();
  const { data: news, error } = await supabase
    .from('news')
    .select('title, slug, excerpt, content, published_at, updated_at, author_name, tags, category, featured_image')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(50);

  if (error) {
    return new Response('<error>Failed to fetch news</error>', { status: 500, headers: { 'Content-Type': 'application/xml' } });
  }

  const lastBuildDate = news?.[0]?.published_at ? new Date(news[0].published_at).toUTCString() : new Date().toUTCString();

  const items = (news || []).map((item: any) => {
    const pubDate = item.published_at ? new Date(item.published_at).toUTCString() : '';
    const link = `${SITE_URL}/noticias/${item.slug}`;
    const plainContent = stripMarkdown(item.content || '');
    const categories = (item.tags || []).map((tag: string) => `<category>${escapeXml(tag)}</category>`).join('\n        ');

    return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(item.excerpt || plainContent.substring(0, 300))}</description>
      <content:encoded><![CDATA[${plainContent}]]></content:encoded>
      <pubDate>${pubDate}</pubDate>
      <dc:creator>${escapeXml(item.author_name || SITE_NAME)}</dc:creator>
      ${categories}${item.featured_image ? `\n      <enclosure url="${escapeXml(item.featured_image)}" type="image/jpeg" />` : ''}
    </item>`;
  }).join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} - Blog</title>
    <link>${SITE_URL}/noticias</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>pt-BR</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/api/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${SITE_URL}/img/ROXO.svg</url>
      <title>${escapeXml(SITE_NAME)}</title>
      <link>${SITE_URL}</link>
    </image>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
