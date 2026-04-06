import { supabase } from '@/integrations/supabase/client';
import { News, NewsFormData, NewsListItem } from '@/types/news';
import {
  sanitizeString,
  sanitizeSlug,
  sanitizeTags,
  sanitizeUrl,
  isValidUUID,
  validateContentLength,
  isRateLimited
} from '@/lib/security';

// Constants for validation
const MAX_TITLE_LENGTH = 255;
const MAX_EXCERPT_LENGTH = 500;
const MAX_CONTENT_LENGTH = 100000; // 100KB of text
const MAX_META_TITLE_LENGTH = 70;
const MAX_META_DESC_LENGTH = 160;

/**
 * Generate SEO-friendly slug from title
 */
export function generateSlug(title: string): string {
  return sanitizeSlug(title);
}

/**
 * Calculate reading time from content
 */
export function calculateReadingTime(content: string): number {
  if (!content) return 1;
  const words = content.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Validate news form data
 */
function validateNewsData(data: NewsFormData): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.title || data.title.trim().length === 0) {
    errors.push('Título é obrigatório');
  } else if (!validateContentLength(data.title, MAX_TITLE_LENGTH)) {
    errors.push(`Título deve ter no máximo ${MAX_TITLE_LENGTH} caracteres`);
  }

  if (!data.content || data.content.trim().length === 0) {
    errors.push('Conteúdo é obrigatório');
  } else if (!validateContentLength(data.content, MAX_CONTENT_LENGTH)) {
    errors.push('Conteúdo muito longo');
  }

  if (data.excerpt && !validateContentLength(data.excerpt, MAX_EXCERPT_LENGTH)) {
    errors.push(`Resumo deve ter no máximo ${MAX_EXCERPT_LENGTH} caracteres`);
  }

  if (data.meta_title && !validateContentLength(data.meta_title, MAX_META_TITLE_LENGTH)) {
    errors.push(`Meta título deve ter no máximo ${MAX_META_TITLE_LENGTH} caracteres`);
  }

  if (data.meta_description && !validateContentLength(data.meta_description, MAX_META_DESC_LENGTH)) {
    errors.push(`Meta descrição deve ter no máximo ${MAX_META_DESC_LENGTH} caracteres`);
  }

  if (data.featured_image && !sanitizeUrl(data.featured_image)) {
    errors.push('URL da imagem inválida');
  }

  return { valid: errors.length === 0, errors };
}

// Helper to safely map news data
function mapNewsItem(item: Record<string, unknown>): NewsListItem {
  return {
    id: String(item.id || ''),
    title: sanitizeString(String(item.title || '')),
    slug: sanitizeSlug(String(item.slug || '')),
    excerpt: item.excerpt ? sanitizeString(String(item.excerpt)) : null,
    featured_image: item.featured_image ? sanitizeUrl(String(item.featured_image)) || null : null,
    published_at: item.published_at ? String(item.published_at) : null,
    author_name: item.author_name ? sanitizeString(String(item.author_name)) : null,
    tags: sanitizeTags(item.tags),
    category: item.category ? sanitizeString(String(item.category)) : null,
    priority: Number(item.priority) || 0,
    is_featured: Boolean(item.is_featured),
    reading_time: Number(item.reading_time) || 3
  };
}

function mapNews(item: Record<string, unknown>): News {
  return {
    id: String(item.id || ''),
    title: sanitizeString(String(item.title || '')),
    slug: sanitizeSlug(String(item.slug || '')),
    excerpt: item.excerpt ? sanitizeString(String(item.excerpt)) : null,
    content: String(item.content || ''), // Content will be sanitized on render
    meta_title: item.meta_title ? sanitizeString(String(item.meta_title)) : null,
    meta_description: item.meta_description ? sanitizeString(String(item.meta_description)) : null,
    featured_image: item.featured_image ? sanitizeUrl(String(item.featured_image)) || null : null,
    author_id: item.author_id ? String(item.author_id) : null,
    author_name: item.author_name ? sanitizeString(String(item.author_name)) : null,
    status: (['draft', 'published', 'archived'].includes(String(item.status))
      ? String(item.status) : 'draft') as 'draft' | 'published' | 'archived',
    published_at: item.published_at ? String(item.published_at) : null,
    scheduled_at: item.scheduled_at ? String(item.scheduled_at) : null,
    created_at: String(item.created_at || ''),
    updated_at: String(item.updated_at || ''),
    tags: sanitizeTags(item.tags),
    category: item.category ? sanitizeString(String(item.category)) : null,
    priority: Number(item.priority) || 0,
    is_featured: Boolean(item.is_featured),
    reading_time: Number(item.reading_time) || 3
  };
}

// ============================================
// PUBLIC API - No authentication required
// ============================================

/**
 * Get published news (public) - with pagination and sorting
 * Uses inline-prefetched data from index.html when available (eliminates LCP delay)
 */
export async function getPublishedNews(limit = 10, offset = 0): Promise<NewsListItem[]> {
  // Rate limit public API calls (client-side only)
  if (typeof window !== 'undefined' && isRateLimited('getPublishedNews', 30, 60000)) {
    if (process.env.NODE_ENV === "development") console.warn('Rate limited: getPublishedNews');
    return [];
  }

  const { data, error } = await supabase
    .from('news')
    .select('id, title, slug, excerpt, featured_image, published_at, author_name, tags, category, priority, is_featured, reading_time')
    .eq('status', 'published')
    .order('is_featured', { ascending: false })
    .order('priority', { ascending: false })
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('getPublishedNews error:', error.message);
    return [];
  }

  return (data || []).map(item => mapNewsItem(item as Record<string, unknown>));
}

/**
 * Get featured news only
 */
export async function getFeaturedNews(limit = 3): Promise<NewsListItem[]> {
  const { data, error } = await supabase
    .from('news')
    .select('id, title, slug, excerpt, featured_image, published_at, author_name, tags, category, priority, is_featured, reading_time')
    .eq('status', 'published')
    .eq('is_featured', true)
    .order('priority', { ascending: false })
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) {
    // Fallback if is_featured column doesn't exist
    return getPublishedNews(limit, 0);
  }

  const items = (data || []).map(item => mapNewsItem(item as Record<string, unknown>));

  // If no featured items, return latest
  if (items.length === 0) {
    return getPublishedNews(limit, 0);
  }

  return items;
}

/**
 * Get news by category
 */
export async function getNewsByCategory(category: string, limit = 10, offset = 0): Promise<NewsListItem[]> {
  const safeCategory = sanitizeString(category);
  if (!safeCategory) return [];

  const { data, error } = await supabase
    .from('news')
    .select('id, title, slug, excerpt, featured_image, published_at, author_name, tags, category, priority, is_featured, reading_time')
    .eq('status', 'published')
    .eq('category', safeCategory)
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('getNewsByCategory error:', error.message);
    return [];
  }

  return (data || []).map(item => mapNewsItem(item as Record<string, unknown>));
}

/**
 * Get news by slug (public)
 */
export async function getNewsBySlug(slug: string): Promise<News | null> {
  const safeSlug = sanitizeSlug(slug);
  if (!safeSlug) return null;

  const { data, error } = await supabase
    .from('news')
    .select('*')
    .eq('slug', safeSlug)
    .eq('status', 'published')
    .single();

  if (error) {
    if (error.code !== 'PGRST116') {
      if (process.env.NODE_ENV === "development") console.error('getNewsBySlug error:', error.message);
    }
    return null;
  }

  return data ? mapNews(data as Record<string, unknown>) : null;
}


// ============================================
// ADMIN API - Requires authentication + admin role
// ============================================

/**
 * Get all news (admin only)
 */
export async function getAllNews(): Promise<News[]> {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('getAllNews error:', error.message);
    throw new Error('Erro ao carregar notícias');
  }

  return (data || []).map(item => mapNews(item as Record<string, unknown>));
}

/**
 * Get news by ID (admin only)
 */
export async function getNewsById(id: string): Promise<News | null> {
  if (!isValidUUID(id)) {
    throw new Error('ID inválido');
  }

  const { data, error } = await supabase
    .from('news')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('getNewsById error:', error.message);
    throw new Error('Notícia não encontrada');
  }

  return data ? mapNews(data as Record<string, unknown>) : null;
}

/**
 * Create news (admin only)
 */
export async function createNews(news: NewsFormData, userId: string, userName: string): Promise<News> {
  // Validate inputs
  if (!isValidUUID(userId)) {
    throw new Error('ID de usuário inválido');
  }

  const validation = validateNewsData(news);
  if (!validation.valid) {
    throw new Error(validation.errors.join(', '));
  }

  const readingTime = calculateReadingTime(news.content);
  const safeSlug = sanitizeSlug(news.slug || generateSlug(news.title));

  const insertData: Record<string, unknown> = {
    title: sanitizeString(news.title),
    slug: safeSlug,
    excerpt: news.excerpt ? sanitizeString(news.excerpt) : null,
    content: news.content, // Content is sanitized on render, not on save (preserves markdown)
    meta_title: news.meta_title ? sanitizeString(news.meta_title) : null,
    meta_description: news.meta_description ? sanitizeString(news.meta_description) : null,
    featured_image: news.featured_image ? sanitizeUrl(news.featured_image) : null,
    status: news.status,
    tags: sanitizeTags(news.tags),
    author_id: userId,
    author_name: sanitizeString(userName),
    published_at: news.status === 'published' ? new Date().toISOString() : null,
    reading_time: readingTime,
  };

  // Optional fields
  if (news.category) insertData.category = sanitizeString(news.category);
  if (news.is_featured) insertData.is_featured = true;
  if (news.priority) insertData.priority = Math.max(0, Math.min(10, Number(news.priority)));
  if (news.scheduled_at) insertData.scheduled_at = news.scheduled_at;

  const { data, error } = await supabase
    .from('news')
    .insert(insertData)
    .select()
    .single();

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('createNews error:', error.message);
    if (error.code === '23505') {
      throw new Error('Já existe uma notícia com este slug');
    }
    throw new Error('Erro ao criar notícia');
  }

  return mapNews(data as Record<string, unknown>);
}

/**
 * Update news (admin only)
 */
export async function updateNews(id: string, news: Partial<NewsFormData>): Promise<News> {
  if (!isValidUUID(id)) {
    throw new Error('ID inválido');
  }

  const updateData: Record<string, unknown> = {};

  // Only include defined and validated fields
  if (news.title !== undefined) {
    if (!validateContentLength(news.title, MAX_TITLE_LENGTH)) {
      throw new Error(`Título deve ter no máximo ${MAX_TITLE_LENGTH} caracteres`);
    }
    updateData.title = sanitizeString(news.title);
  }

  if (news.slug !== undefined) {
    updateData.slug = sanitizeSlug(news.slug);
  }

  if (news.excerpt !== undefined) {
    updateData.excerpt = news.excerpt ? sanitizeString(news.excerpt) : null;
  }

  if (news.content !== undefined) {
    if (!validateContentLength(news.content, MAX_CONTENT_LENGTH)) {
      throw new Error('Conteúdo muito longo');
    }
    updateData.content = news.content;
    updateData.reading_time = calculateReadingTime(news.content);
  }

  if (news.meta_title !== undefined) {
    updateData.meta_title = news.meta_title ? sanitizeString(news.meta_title) : null;
  }

  if (news.meta_description !== undefined) {
    updateData.meta_description = news.meta_description ? sanitizeString(news.meta_description) : null;
  }

  if (news.featured_image !== undefined) {
    updateData.featured_image = news.featured_image ? sanitizeUrl(news.featured_image) : null;
  }

  if (news.status !== undefined) {
    if (!['draft', 'published', 'archived'].includes(news.status)) {
      throw new Error('Status inválido');
    }
    updateData.status = news.status;
  }

  if (news.tags !== undefined) {
    updateData.tags = sanitizeTags(news.tags);
  }

  if (news.category !== undefined) {
    updateData.category = news.category ? sanitizeString(news.category) : null;
  }

  if (news.is_featured !== undefined) {
    updateData.is_featured = Boolean(news.is_featured);
  }

  if (news.priority !== undefined) {
    updateData.priority = Math.max(0, Math.min(10, Number(news.priority)));
  }

  if (news.scheduled_at !== undefined) {
    updateData.scheduled_at = news.scheduled_at || null;
  }

  // Set published_at if publishing for first time
  if (news.status === 'published') {
    const existing = await getNewsById(id);
    if (existing && !existing.published_at) {
      updateData.published_at = new Date().toISOString();
    }
  }

  updateData.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from('news')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('updateNews error:', error.message);
    if (error.code === '23505') {
      throw new Error('Já existe uma notícia com este slug');
    }
    throw new Error('Erro ao atualizar notícia');
  }

  return mapNews(data as Record<string, unknown>);
}

/**
 * Delete news (admin only)
 */
export async function deleteNews(id: string): Promise<void> {
  if (!isValidUUID(id)) {
    throw new Error('ID inválido');
  }

  const { error } = await supabase
    .from('news')
    .delete()
    .eq('id', id);

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('deleteNews error:', error.message);
    throw new Error('Erro ao excluir notícia');
  }
}

/**
 * Upload image with validation
 */
export async function uploadNewsImage(file: File, newsId?: string): Promise<string> {
  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Tipo de arquivo não permitido. Use JPEG, PNG, WebP ou GIF.');
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('Arquivo muito grande. Máximo 5MB.');
  }

  const fileExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(fileExt) ? fileExt : 'jpg';
  const fileName = `${newsId || 'temp'}-${Date.now()}.${safeExt}`;
  const filePath = `news/${fileName}`;

  const { error } = await supabase.storage
    .from('news-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('uploadNewsImage error:', error.message);
    throw new Error('Erro ao fazer upload da imagem');
  }

  const { data } = supabase.storage
    .from('news-images')
    .getPublicUrl(filePath);

  return data.publicUrl;
}

/**
 * Check if user is admin
 */
export async function checkIsAdmin(userId: string): Promise<boolean> {
  if (!isValidUUID(userId)) return false;

  // Try RPC function first (bypasses RLS)
  const { data: rpcData, error: rpcError } = await supabase
    .rpc('is_admin', { user_id: userId });

  if (!rpcError && rpcData !== null) {
    return rpcData === true;
  }

  // Fallback to direct query
  const { data, error } = await supabase
    .from('user_profiles')
    .select('role')
    .eq('id', userId)
    .single();

  if (error) {
    if (process.env.NODE_ENV === "development") console.error('checkIsAdmin error:', error.message);
    return false;
  }

  return data?.role === 'admin';
}
