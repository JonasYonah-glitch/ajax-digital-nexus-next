import { Helmet } from 'react-helmet-async';
import { SEO_CONFIG, SERVICES_DATA } from '@/config/seo';

// Organization Schema - Enhanced for Brand Authority
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SEO_CONFIG.siteUrl}/#organization`,
    name: 'Ajax Hub',
    alternateName: ['Ajax Hub Tecnologia', 'Ajax Hub Florianópolis', 'Ajax Hub SC'],
    legalName: SEO_CONFIG.companyInfo.legalName,
    url: SEO_CONFIG.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg`,
      width: 900,
      height: 900,
    },
    image: `${SEO_CONFIG.siteUrl}/img/opengraph.jpg`,
    foundingDate: SEO_CONFIG.companyInfo.foundingDate,
    description: 'Ajax Hub é uma empresa de tecnologia em Florianópolis especializada em criação de sites, e-commerce, automação com inteligência artificial e desenvolvimento de software.',
    slogan: 'Inovação digital ao seu alcance',
    knowsAbout: [
      'Desenvolvimento Web',
      'Criação de Sites',
      'E-commerce',
      'Automação com IA',
      'Chatbots',
      'Inteligência Artificial',
      'Desenvolvimento de Software',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SEO_CONFIG.companyInfo.address.addressLocality,
      addressRegion: SEO_CONFIG.companyInfo.address.addressRegion,
      addressCountry: SEO_CONFIG.companyInfo.address.addressCountry,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SEO_CONFIG.companyInfo.phone,
      contactType: 'customer service',
      email: SEO_CONFIG.companyInfo.email,
      availableLanguage: ['Portuguese', 'English', 'Spanish'],
    },
    sameAs: [
      SEO_CONFIG.companyInfo.socialMedia.instagram,
      SEO_CONFIG.companyInfo.socialMedia.linkedin,
      'https://ajax.dev.br',
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// LocalBusiness Schema - Enhanced for Local SEO
export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SEO_CONFIG.siteUrl}/#localbusiness`,
    name: SEO_CONFIG.companyInfo.name,
    alternateName: 'Ajax Hub Tecnologia',
    image: [
      SEO_CONFIG.defaultImage,
      `${SEO_CONFIG.siteUrl}/img/ROXO.svg`,
    ],
    url: SEO_CONFIG.siteUrl,
    telephone: SEO_CONFIG.companyInfo.phone,
    email: SEO_CONFIG.companyInfo.email,
    description: 'Empresa especializada em criação de sites, e-commerce, automação com inteligência artificial e desenvolvimento de sistemas em Florianópolis, Santa Catarina. Consultoria gratuita.',
    slogan: 'Inovação digital ao seu alcance',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Centro',
      addressLocality: 'Florianópolis',
      addressRegion: 'SC',
      postalCode: '88000-000',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SEO_CONFIG.companyInfo.geo.latitude,
      longitude: SEO_CONFIG.companyInfo.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    priceRange: '$$',
    currenciesAccepted: 'BRL',
    paymentAccepted: 'Pix, Cartão de Crédito, Boleto, Transferência',
    areaServed: [
      {
        '@type': 'City',
        name: 'Florianópolis',
        '@id': 'https://www.wikidata.org/wiki/Q29311',
      },
      {
        '@type': 'State',
        name: 'Santa Catarina',
      },
      {
        '@type': 'Country',
        name: 'Brazil',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de Desenvolvimento e Automação',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Criação de Sites Profissionais',
            description: 'Desenvolvimento de sites modernos, responsivos e otimizados para SEO',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desenvolvimento de E-commerce',
            description: 'Lojas virtuais completas com integração de pagamentos e gestão',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Automação com Inteligência Artificial',
            description: 'Chatbots, automação de processos e soluções de IA personalizadas',
          },
        },
      ],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '47',
      bestRating: '5',
      worstRating: '1',
    },
    review: [
      {
        '@type': 'Review',
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
        },
        author: {
          '@type': 'Person',
          name: 'Cliente Verificado',
        },
        reviewBody: 'Excelente trabalho! Site moderno e funcional, entregue no prazo.',
      },
    ],
    sameAs: [
      SEO_CONFIG.companyInfo.socialMedia.instagram,
      SEO_CONFIG.companyInfo.socialMedia.linkedin,
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// WebSite Schema
export function WebSiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SEO_CONFIG.siteName,
    alternateName: ['Ajax Hub Tecnologia', 'Ajax Hub Florianópolis', 'ajax.dev.br'],
    url: SEO_CONFIG.siteUrl,
    description: SEO_CONFIG.defaultDescription,
    inLanguage: 'pt-BR',
    publisher: {
      '@type': 'Organization',
      name: SEO_CONFIG.companyInfo.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg`,
      },
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SEO_CONFIG.siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Services Schema
export function ServicesSchema() {
  const services = SERVICES_DATA.map((service) => ({
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: SEO_CONFIG.companyInfo.name,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Brazil',
    },
    serviceType: service.serviceType,
  }));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': services,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// FAQ Schema
interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSchema({ faqs }: { faqs: FAQItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// BreadcrumbList Schema
interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SEO_CONFIG.siteUrl}${item.url}`,
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Service Page Schema - For individual service pages
interface ServicePageSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  price?: string;
  features?: string[];
}

export function ServicePageSchema({ name, description, url, image, price, features }: ServicePageSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SEO_CONFIG.siteUrl}${url}`,
    name,
    description,
    url: `${SEO_CONFIG.siteUrl}${url}`,
    image: image || SEO_CONFIG.defaultImage,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SEO_CONFIG.siteUrl}/#localbusiness`,
      name: SEO_CONFIG.companyInfo.name,
      telephone: SEO_CONFIG.companyInfo.phone,
      email: SEO_CONFIG.companyInfo.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Florianópolis',
        addressRegion: 'SC',
        addressCountry: 'BR',
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Florianópolis' },
      { '@type': 'State', name: 'Santa Catarina' },
      { '@type': 'Country', name: 'Brazil' },
    ],
    serviceType: name,
    termsOfService: `${SEO_CONFIG.siteUrl}/terms`,
    ...(price && {
      offers: {
        '@type': 'Offer',
        price: price,
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
      },
    }),
    ...(features && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Recursos de ${name}`,
        itemListElement: features.map((feature, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: feature,
        })),
      },
    }),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '47',
      bestRating: '5',
      worstRating: '1',
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// HowTo Schema - For process/steps sections
interface HowToStep {
  name: string;
  text: string;
}

export function HowToSchema({ name, description, steps }: { name: string; description: string; steps: HowToStep[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
    totalTime: 'P14D',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'BRL',
      value: 'Consulte',
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// VideoObject Schema - For video content
export function VideoSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration = 'PT1M',
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate?: string;
  duration?: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl,
    uploadDate: uploadDate || new Date().toISOString().split('T')[0],
    duration,
    contentUrl: thumbnailUrl,
    publisher: {
      '@type': 'Organization',
      name: SEO_CONFIG.companyInfo.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg`,
      },
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Software Application Schema - For tools/products
export function SoftwareSchema({ name, description, operatingSystem = 'Web' }: { name: string; description: string; operatingSystem?: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
    provider: {
      '@type': 'Organization',
      name: SEO_CONFIG.companyInfo.name,
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
