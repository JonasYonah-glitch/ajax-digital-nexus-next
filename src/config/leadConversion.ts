import type { ElementType } from 'react';
import { BotIcon, WebIcon, CartIcon, GearIcon, SparkleIcon } from '@/components/news/NewsIcons';

/**
 * Category-to-Service mapping for lead conversion CTAs.
 * Used by ArticleServiceCTA, SidebarServiceCTA, RelatedServicesStrip, and ScrollCTA.
 */
export interface ServiceMapping {
  /** Target service page URL */
  url: string;
  /** CTA button text */
  ctaText: string;
  /** Headline for the CTA block */
  headline: string;
  /** Short description (1 line) */
  description: string;
  /** Icon component from NewsIcons */
  icon: ElementType;
  /** Analytics event name */
  analyticsEvent: string;
  /** Bullet points for sidebar CTA */
  bullets: string[];
}

/**
 * Maps news article categories to their most relevant Ajax Hub service.
 * When a reader finishes an article, they see a contextual CTA for the matching service.
 */
export const CATEGORY_SERVICE_MAP: Record<string, ServiceMapping> = {
  ia: {
    url: '/servicos/automacao-ia',
    ctaText: 'Quero Automatizar',
    headline: 'Automatize seu negócio com IA',
    description: 'Chatbots, automação de WhatsApp e integração com IA para sua empresa.',
    icon: BotIcon,
    analyticsEvent: 'article_cta_automacao',
    bullets: [
      'Chatbots com IA conversacional',
      'Automação de WhatsApp Business',
      'Redução de até 70% nos custos',
    ],
  },
  marketing: {
    url: '/servicos/criacao-de-sites',
    ctaText: 'Criar Meu Site',
    headline: 'Crie um site que converte',
    description: 'Sites modernos, responsivos e otimizados para SEO que geram resultados.',
    icon: WebIcon,
    analyticsEvent: 'article_cta_website',
    bullets: [
      'Design responsivo mobile-first',
      'Otimização SEO on-page',
      'Performance Google PageSpeed 90+',
    ],
  },
  desenvolvimento: {
    url: '/servicos/criacao-de-sites',
    ctaText: 'Falar com Dev',
    headline: 'Desenvolva sua solução digital',
    description: 'Sistemas sob demanda, APIs e plataformas com foco em performance.',
    icon: GearIcon,
    analyticsEvent: 'article_cta_dev',
    bullets: [
      'Desenvolvimento full-stack',
      'APIs e integrações sob medida',
      'Arquitetura escalável',
    ],
  },
  negocios: {
    url: '/agendamento',
    ctaText: 'Agendar Consulta Grátis',
    headline: 'Agende uma consultoria gratuita',
    description: 'Descubra como a tecnologia pode transformar o seu negócio.',
    icon: SparkleIcon,
    analyticsEvent: 'article_cta_consultoria',
    bullets: [
      'Consultoria gratuita de 30 min',
      'Diagnóstico do seu negócio',
      'Plano de ação personalizado',
    ],
  },
  tecnologia: {
    url: '/servicos/automacao-ia',
    ctaText: 'Explorar Soluções',
    headline: 'Transforme sua empresa com tecnologia',
    description: 'Soluções de IA, automação e desenvolvimento para escalar seu negócio.',
    icon: BotIcon,
    analyticsEvent: 'article_cta_tech',
    bullets: [
      'Inteligência Artificial aplicada',
      'Automação de processos',
      'Integração de sistemas',
    ],
  },
};

/** Default mapping when category is unknown or null */
export const DEFAULT_SERVICE: ServiceMapping = {
  url: '/agendamento',
  ctaText: 'Agendar Consulta Grátis',
  headline: 'Precisa de soluções digitais?',
  description: 'A Ajax Hub transforma negócios através da tecnologia. Consultoria gratuita!',
  icon: SparkleIcon,
  analyticsEvent: 'article_cta_default',
  bullets: [
    'Criação de sites e e-commerce',
    'Automação com IA',
    'Consultoria gratuita',
  ],
};

/**
 * Get the service mapping for a given news category.
 */
export function getServiceForCategory(category: string | null): ServiceMapping {
  if (!category) return DEFAULT_SERVICE;
  return CATEGORY_SERVICE_MAP[category] || DEFAULT_SERVICE;
}

/**
 * All services for the RelatedServicesStrip component.
 * Shows 3 cards: the category-matched service + 2 others.
 */
export const ALL_SERVICES: Array<{ id: string } & ServiceMapping> = [
  { id: 'websites', ...CATEGORY_SERVICE_MAP.marketing },
  {
    id: 'ecommerce',
    url: '/servicos/ecommerce',
    ctaText: 'Criar Loja Virtual',
    headline: 'Monte sua loja virtual',
    description: 'E-commerce completo com pagamentos, frete e gestão de estoque.',
    icon: CartIcon,
    analyticsEvent: 'article_cta_ecommerce',
    bullets: [
      'Integração Pix e cartões',
      'Cálculo de frete automático',
      'Painel administrativo completo',
    ],
  },
  { id: 'automacao', ...CATEGORY_SERVICE_MAP.ia },
];

/**
 * Auto-linking map: keywords in article content → service page links.
 * Used by NewsContent.tsx to automatically convert mentions into internal links.
 * Order matters — longer phrases are matched first to avoid partial matches.
 */
export const AUTO_LINK_KEYWORDS: Array<{ pattern: RegExp; url: string; label: string }> = [
  // E-commerce (match longer phrases first)
  { pattern: /\bloja virtual\b/gi, url: '/servicos/ecommerce', label: 'loja virtual' },
  { pattern: /\blojas virtuais\b/gi, url: '/servicos/ecommerce', label: 'lojas virtuais' },
  { pattern: /\be-commerce\b/gi, url: '/servicos/ecommerce', label: 'e-commerce' },
  { pattern: /\becommerce\b/gi, url: '/servicos/ecommerce', label: 'ecommerce' },
  // Automation / AI
  { pattern: /\bautomação com ia\b/gi, url: '/servicos/automacao-ia', label: 'automação com IA' },
  { pattern: /\bautomação de processos\b/gi, url: '/servicos/automacao-ia', label: 'automação de processos' },
  { pattern: /\bchatbot\b/gi, url: '/servicos/automacao-ia', label: 'chatbot' },
  { pattern: /\bchatbots\b/gi, url: '/servicos/automacao-ia', label: 'chatbots' },
  { pattern: /\binteligência artificial\b/gi, url: '/servicos/automacao-ia', label: 'inteligência artificial' },
  // Web development
  { pattern: /\bcriação de sites?\b/gi, url: '/servicos/criacao-de-sites', label: 'criação de site' },
  { pattern: /\blanding pages?\b/gi, url: '/servicos/criacao-de-sites', label: 'landing page' },
  { pattern: /\bdesenvolvimento web\b/gi, url: '/servicos/criacao-de-sites', label: 'desenvolvimento web' },
];
