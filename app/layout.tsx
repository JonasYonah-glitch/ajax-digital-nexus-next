import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

const sora = localFont({
  src: [
    { path: '../public/fonts/sora-latin.woff2', weight: '100 800', style: 'normal' },
  ],
  variable: '--font-sora',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ajax.dev.br'),
  title: {
    default: 'Ajax Hub - Soluções Digitais Inovadoras | Florianópolis',
    template: '%s | Ajax Hub',
  },
  description: 'Transformamos ideias em soluções digitais inovadoras. Criação de sites, e-commerce, desenvolvimento full-stack, automação com IA e consultoria tecnológica em Florianópolis, SC.',
  keywords: 'Ajax Hub, soluções tecnológicas Florianópolis, desenvolvimento web, criação de sites, e-commerce, automação com IA, consultoria de tecnologia',
  authors: [{ name: 'Ajax Hub' }],
  openGraph: {
    siteName: 'Ajax Hub',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/img/opengraph.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ajax_hub',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large' as const,
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  alternates: {
    types: {
      'application/rss+xml': '/api/feed.xml',
    },
  },
  other: {
    'geo.region': 'BR-SC',
    'geo.placename': 'Florianópolis',
  },
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
};

// WebSite JSON-LD (static, rendered on every page)
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Ajax Hub',
  alternateName: ['Ajax Hub Tecnologia', 'Ajax Hub Florianópolis', 'ajax.dev.br'],
  url: 'https://ajax.dev.br',
  description: 'Transformamos ideias em soluções digitais inovadoras.',
  inLanguage: 'pt-BR',
  publisher: {
    '@type': 'Organization',
    name: 'Ajax Hub',
    logo: { '@type': 'ImageObject', url: 'https://ajax.dev.br/img/ROXO.svg' },
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://ajax.dev.br/noticias?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Preconnect to external services */}
        <link rel="preconnect" href="https://duwfoiceufvybogyptkp.supabase.co" />
        <link rel="preconnect" href="https://wsrv.nl" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />

        {/* RSS Feed discovery */}
        <link rel="alternate" type="application/rss+xml" title="Ajax Hub - Blog de Tecnologia" href="https://ajax.dev.br/api/feed.xml" />

        {/* WebSite JSON-LD */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />

        {/* Skip to content */}
        <style dangerouslySetInnerHTML={{ __html: `.skip-to-content{position:absolute;top:-40px;left:0;background:#5E17EB;color:#fff;padding:8px;z-index:100;transition:top .2s}.skip-to-content:focus{top:0}` }} />
      </head>
      <body className={`${sora.variable} font-sora antialiased`} suppressHydrationWarning>
        <a href="#main-content" className="skip-to-content">Pular para conteúdo</a>

        <Providers>
          <Header />
          <main id="main-content" className="flex-1 pt-16 sm:pt-20 relative z-0">
            {children}
          </main>
          <Footer />
        </Providers>

        {/* Google Tag Manager — loaded after interactive */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];`}
        </Script>
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WMN64S92');`,
          }}
        />

        {/* Meta Pixel — loaded after interactive */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','887461324006271');fbq('track','PageView');`,
          }}
        />

        {/* GTM noscript fallback */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WMN64S92" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
      </body>
    </html>
  );
}
