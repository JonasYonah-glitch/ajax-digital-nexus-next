export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  meta_title: string | null;
  meta_description: string | null;
  featured_image: string | null;
  author_id: string | null;
  author_name: string | null;
  status: 'draft' | 'published' | 'archived';
  published_at: string | null;
  scheduled_at: string | null;
  created_at: string;
  updated_at: string;
  tags: string[];
  category: string | null;
  priority: number;
  is_featured: boolean;
  reading_time: number;
}

export interface NewsFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  meta_title: string;
  meta_description: string;
  featured_image: string;
  status: 'draft' | 'published' | 'archived';
  tags: string[];
  category: string;
  priority: number;
  is_featured: boolean;
  scheduled_at: string;
}

export interface NewsListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image: string | null;
  published_at: string | null;
  author_name: string | null;
  tags: string[];
  category: string | null;
  priority: number;
  is_featured: boolean;
  reading_time: number;
}

// Helper function to get tag label from value
export function getTagLabel(tagValue: string): string {
  const tag = NEWS_TAGS.find(t => t.value === tagValue);
  return tag?.label || tagValue;
}

// Categories for news articles — all using brand palette
export const NEWS_CATEGORIES = [
  { value: 'tecnologia', label: 'Tecnologia & Inovação', color: 'purple', bgColor: 'bg-ajax-purple', textColor: 'text-ajax-purple', bgLight: 'bg-ajax-purple/10' },
  { value: 'ia', label: 'Inteligência Artificial', color: 'purple', bgColor: 'bg-ajax-purple', textColor: 'text-ajax-purple', bgLight: 'bg-ajax-purple/10' },
  { value: 'marketing', label: 'Marketing Digital', color: 'purple', bgColor: 'bg-ajax-purple/80', textColor: 'text-ajax-purple', bgLight: 'bg-ajax-purple/10' },
  { value: 'desenvolvimento', label: 'Desenvolvimento', color: 'purple', bgColor: 'bg-[#7B3FFF]', textColor: 'text-[#7B3FFF]', bgLight: 'bg-[#7B3FFF]/10' },
  { value: 'negocios', label: 'Negócios & Economia', color: 'purple', bgColor: 'bg-ajax-purple/70', textColor: 'text-ajax-purple', bgLight: 'bg-ajax-purple/10' },
] as const;

// Helper to get category info
export function getCategoryInfo(categoryValue: string | null) {
  const category = NEWS_CATEGORIES.find(c => c.value === categoryValue);
  return category || { value: 'geral', label: 'Geral', color: 'purple', bgColor: 'bg-ajax-black dark:bg-ajax-white', textColor: 'text-ajax-black dark:text-ajax-white', bgLight: 'bg-ajax-black/5 dark:bg-ajax-white/5' };
}

export type NewsCategory = typeof NEWS_CATEGORIES[number]['value'];

// Strategic predefined tags for SEO and organization
export const NEWS_TAGS = [
  // Technology & Development
  { value: 'react', label: 'React', category: 'tech', color: 'blue' },
  { value: 'nextjs', label: 'Next.js', category: 'tech', color: 'gray' },
  { value: 'typescript', label: 'TypeScript', category: 'tech', color: 'blue' },
  { value: 'nodejs', label: 'Node.js', category: 'tech', color: 'green' },
  { value: 'python', label: 'Python', category: 'tech', color: 'yellow' },
  { value: 'api', label: 'API', category: 'tech', color: 'purple' },
  { value: 'cloud', label: 'Cloud', category: 'tech', color: 'cyan' },
  { value: 'devops', label: 'DevOps', category: 'tech', color: 'orange' },
  { value: 'mobile', label: 'Mobile', category: 'tech', color: 'pink' },
  { value: 'web3', label: 'Web3', category: 'tech', color: 'purple' },

  // AI & Data
  { value: 'inteligencia-artificial', label: 'Inteligência Artificial', category: 'ai', color: 'violet' },
  { value: 'machine-learning', label: 'Machine Learning', category: 'ai', color: 'violet' },
  { value: 'chatgpt', label: 'ChatGPT', category: 'ai', color: 'green' },
  { value: 'automacao', label: 'Automação', category: 'ai', color: 'blue' },
  { value: 'big-data', label: 'Big Data', category: 'ai', color: 'orange' },
  { value: 'analytics', label: 'Analytics', category: 'ai', color: 'teal' },

  // Business & Marketing
  { value: 'ecommerce', label: 'E-commerce', category: 'business', color: 'emerald' },
  { value: 'seo', label: 'SEO', category: 'business', color: 'yellow' },
  { value: 'marketing-digital', label: 'Marketing Digital', category: 'business', color: 'pink' },
  { value: 'redes-sociais', label: 'Redes Sociais', category: 'business', color: 'blue' },
  { value: 'empreendedorismo', label: 'Empreendedorismo', category: 'business', color: 'orange' },
  { value: 'startups', label: 'Startups', category: 'business', color: 'green' },
  { value: 'produtividade', label: 'Produtividade', category: 'business', color: 'cyan' },
  { value: 'vendas', label: 'Vendas', category: 'business', color: 'red' },

  // Design & UX
  { value: 'ui-ux', label: 'UI/UX', category: 'design', color: 'pink' },
  { value: 'design-system', label: 'Design System', category: 'design', color: 'purple' },
  { value: 'figma', label: 'Figma', category: 'design', color: 'violet' },
  { value: 'acessibilidade', label: 'Acessibilidade', category: 'design', color: 'blue' },

  // Content Types
  { value: 'tutorial', label: 'Tutorial', category: 'content', color: 'green' },
  { value: 'guia', label: 'Guia Completo', category: 'content', color: 'blue' },
  { value: 'case-study', label: 'Case Study', category: 'content', color: 'purple' },
  { value: 'dicas', label: 'Dicas', category: 'content', color: 'yellow' },
  { value: 'novidades', label: 'Novidades', category: 'content', color: 'cyan' },
  { value: 'tendencias', label: 'Tendências', category: 'content', color: 'pink' },

  // Ajax Hub Specific
  { value: 'ajax-hub', label: 'Ajax Hub', category: 'brand', color: 'purple' },
  { value: 'parceiros', label: 'Parceiros', category: 'brand', color: 'blue' },
  { value: 'atualizacoes', label: 'Atualizações', category: 'brand', color: 'green' },
] as const;

export type NewsTag = typeof NEWS_TAGS[number]['value'];

// Group tags by category for UI
export const NEWS_TAGS_BY_CATEGORY = {
  tech: NEWS_TAGS.filter(t => t.category === 'tech'),
  ai: NEWS_TAGS.filter(t => t.category === 'ai'),
  business: NEWS_TAGS.filter(t => t.category === 'business'),
  design: NEWS_TAGS.filter(t => t.category === 'design'),
  content: NEWS_TAGS.filter(t => t.category === 'content'),
  brand: NEWS_TAGS.filter(t => t.category === 'brand'),
};

export const TAG_CATEGORY_LABELS: Record<string, string> = {
  tech: 'Tecnologia & Dev',
  ai: 'IA & Dados',
  business: 'Negócios & Marketing',
  design: 'Design & UX',
  content: 'Tipos de Conteúdo',
  brand: 'Ajax Hub',
};
