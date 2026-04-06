import type { Metadata } from 'next';
import { SEO_CONFIG } from '@/config/seo';
import HomeClient from './HomeClient';

// Organization + LocalBusiness JSON-LD
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SEO_CONFIG.siteUrl}/#organization`,
  name: 'Ajax Hub',
  alternateName: ['Ajax Hub Tecnologia', 'Ajax Hub Florianópolis'],
  legalName: SEO_CONFIG.companyInfo.legalName,
  url: SEO_CONFIG.siteUrl,
  logo: { '@type': 'ImageObject', url: `${SEO_CONFIG.siteUrl}/img/ROXO.svg`, width: 900, height: 900 },
  image: SEO_CONFIG.defaultImage,
  foundingDate: SEO_CONFIG.companyInfo.foundingDate,
  description: 'Ajax Hub é uma empresa de tecnologia em Florianópolis especializada em criação de sites, e-commerce, automação com inteligência artificial e desenvolvimento de software.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Florianópolis',
    addressRegion: 'SC',
    addressCountry: 'BR',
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
  ],
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': `${SEO_CONFIG.siteUrl}/#localbusiness`,
  name: SEO_CONFIG.companyInfo.name,
  url: SEO_CONFIG.siteUrl,
  telephone: SEO_CONFIG.companyInfo.phone,
  email: SEO_CONFIG.companyInfo.email,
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
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  }],
  priceRange: '$$',
  areaServed: [
    { '@type': 'City', name: 'Florianópolis' },
    { '@type': 'State', name: 'Santa Catarina' },
    { '@type': 'Country', name: 'Brazil' },
  ],
};

export const metadata: Metadata = {
  title: 'Ajax Hub - Soluções Digitais Inovadoras | Florianópolis',
  description: 'Ajax Hub: transformamos ideias em soluções digitais inovadoras. Criação de sites, e-commerce, desenvolvimento full-stack, automação com IA e consultoria tecnológica em Florianópolis. Consultoria gratuita!',
  keywords: 'Ajax Hub, soluções tecnológicas Florianópolis, desenvolvimento web, criação de sites, e-commerce, automação com IA, consultoria de tecnologia',
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <HomeClient />
    </>
  );
}
