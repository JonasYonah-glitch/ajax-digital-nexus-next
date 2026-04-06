'use client';

import React, { useRef } from 'react';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { analytics } from '@/hooks/useAnalytics';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-setup';
import { GSAPStagger } from '@/components/motion/GSAPStagger';
import { GSAPReveal } from '@/components/motion/GSAPReveal';

interface PricingCardProps {
  name: string;
  subtitle?: string;
  price: string;
  period?: string;
  suffix?: string;
  features: string[];
  featured?: boolean;
  isCustom?: boolean;
  ctaText: string;
  ctaUrl?: string;
}

function PricingCard({ name, subtitle, price, period, suffix, features, featured, isCustom, ctaText, ctaUrl }: PricingCardProps) {
  const router = useRouter();
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    const items = listRef.current?.querySelectorAll('li');
    if (!items?.length) return;
    gsap.from(items, {
      opacity: 0,
      y: 12,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: listRef.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: listRef });

  return (
    <div className={`flex flex-col h-full p-6 lg:p-8 bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 transition-all duration-300 hover:shadow-[4px_4px_0px_0px_rgba(94,23,235,0.3)] ${featured ? 'border-l-4 border-l-ajax-purple dark:border-l-ajax-purple' : ''}`}>
      {/* Corner triangle detail */}
      <div className={`absolute top-0 right-0 w-0 h-0 border-t-[24px] border-l-[24px] border-l-transparent ${featured ? 'border-t-ajax-purple' : 'border-t-ajax-purple/20'}`} />

      {/* Header */}
      <div className="text-left mb-6 relative">
        <h3 className="text-xl font-extrabold text-ajax-black dark:text-ajax-white mb-1 uppercase tracking-wider">
          {name}
        </h3>
        {subtitle && (
          <p className="text-sm text-ajax-black/70 dark:text-ajax-white/70">{subtitle}</p>
        )}
      </div>

      {/* Price */}
      <div className="text-left mb-8">
        {isCustom ? (
          <span className="text-4xl lg:text-5xl font-extrabold gradient-text">
            {price}
          </span>
        ) : (
          <div className="flex items-baseline gap-1">
            <span className="text-lg text-ajax-purple font-extrabold">
              {period}
            </span>
            <span className="text-4xl lg:text-5xl font-extrabold gradient-text">
              {price}
            </span>
            {suffix && (
              <span className="text-lg text-ajax-black/70 dark:text-ajax-white/70">
                {suffix}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Features - staggered list with GSAP */}
      <ul ref={listRef} className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="w-5 h-5 flex-shrink-0 mt-0.5">
              <SolarIcon name="check" className="w-5 h-5 text-ajax-purple" />
            </div>
            <span className="text-ajax-black/70 dark:text-ajax-white/70 text-sm">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA Button - btn-cta-geo style */}
      <Button
        onClick={() => {
          if (ctaUrl) {
            analytics.ctaClick(`pricing_${name}`, ctaUrl);
            window.open(ctaUrl, '_blank', 'noopener,noreferrer');
          } else {
            analytics.ctaClick(`pricing_${name}`, '/agendamento');
            router.push('/agendamento');
          }
        }}
        className={`btn-cta-geo w-full py-6 text-base font-extrabold uppercase tracking-wider transition-all duration-300 ${
          featured
            ? 'bg-ajax-purple hover:bg-ajax-purple/90 text-white shadow-[4px_4px_0px_0px_rgba(19,19,19,0.2)]'
            : 'bg-ajax-black dark:bg-ajax-white text-ajax-white dark:text-ajax-black hover:bg-ajax-black/90 dark:hover:bg-ajax-white/90'
        }`}
        style={{ borderRadius: 0 }}
      >
        {ctaText}
      </Button>
    </div>
  );
}

interface PlanSection {
  badge: string;
  title: React.ReactNode;
  plans: Omit<PricingCardProps, 'ctaText' | 'ctaUrl'>[];
  ctaText: string;
  ctaUrl?: string;
}

function PricingSection({ badge, title, plans, ctaText, ctaUrl }: PlanSection) {
  return (
    <div className="mb-24">
      <GSAPReveal className="text-left mb-16">
        <span
          className="inline-block px-4 py-1.5 text-xs font-extrabold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple mb-6"
          style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
        >
          {badge}
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-ajax-black dark:text-ajax-white">
          {title}
        </h2>
      </GSAPReveal>

      <GSAPStagger animation="fadeUp" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div key={index} className="relative">
            <PricingCard {...plan} ctaText={ctaText} ctaUrl={ctaUrl} />
          </div>
        ))}
      </GSAPStagger>
    </div>
  );
}

export function Pricing() {
  const { t } = useLanguage();

  const developmentPlans = [
    {
      name: t('pricing.development.institutional.name'),
      price: '319',
      period: t('pricing.development.institutional.period'),
      features: [
        t('pricing.development.institutional.features.pages'),
        t('pricing.development.institutional.features.gallery'),
        t('pricing.development.institutional.features.responsive'),
        t('pricing.development.institutional.features.contactForm'),
        t('pricing.development.institutional.features.socialMedia'),
        t('pricing.development.institutional.features.security'),
      ]
    },
    {
      name: t('pricing.development.ecommerce.name'),
      price: '699',
      period: t('pricing.development.ecommerce.period'),
      featured: true,
      features: [
        t('pricing.development.ecommerce.features.unlimitedProducts'),
        t('pricing.development.ecommerce.features.conversionLayout'),
        t('pricing.development.ecommerce.features.responsive'),
        t('pricing.development.ecommerce.features.tracking'),
        t('pricing.development.ecommerce.features.googleMerchant'),
        t('pricing.development.ecommerce.features.facebookCatalog'),
        t('pricing.development.ecommerce.features.couponSystem'),
        t('pricing.development.ecommerce.features.paymentIntegration'),
        t('pricing.development.ecommerce.features.shippingIntegration'),
        t('pricing.development.ecommerce.features.socialMedia'),
        t('pricing.development.ecommerce.features.security'),
      ]
    },
    {
      name: t('pricing.development.custom.name'),
      price: t('pricing.development.custom.price'),
      isCustom: true,
      features: [
        t('pricing.development.custom.features.vehicleStore'),
        t('pricing.development.custom.features.realEstate'),
        t('pricing.development.custom.features.hosting'),
        t('pricing.development.custom.features.reservations'),
        t('pricing.development.custom.features.events'),
        t('pricing.development.custom.features.eLearning'),
        t('pricing.development.custom.features.membership'),
        t('pricing.development.custom.features.classifieds'),
        t('pricing.development.custom.features.restaurants'),
      ]
    }
  ];

  const whatsappPlans = [
    {
      name: t('pricing.whatsapp.starter.name'),
      subtitle: t('pricing.whatsapp.starter.subtitle'),
      price: '497',
      period: 'R$',
      suffix: t('pricing.perMonth'),
      features: [
        t('pricing.whatsapp.starter.features.agents'),
        t('pricing.whatsapp.starter.features.inboxes'),
        t('pricing.whatsapp.starter.features.channels'),
        t('pricing.whatsapp.starter.features.websiteEmail'),
        t('pricing.whatsapp.starter.features.aiCredits'),
        t('pricing.whatsapp.starter.features.flowBuilder'),
        t('pricing.whatsapp.starter.features.automations'),
        t('pricing.whatsapp.starter.features.templates'),
        t('pricing.whatsapp.starter.features.reports'),
        t('pricing.whatsapp.starter.features.crm'),
      ]
    },
    {
      name: t('pricing.whatsapp.pro.name'),
      subtitle: t('pricing.whatsapp.pro.subtitle'),
      price: '797',
      period: 'R$',
      suffix: t('pricing.perMonth'),
      featured: true,
      features: [
        t('pricing.whatsapp.pro.features.agents'),
        t('pricing.whatsapp.pro.features.inboxes'),
        t('pricing.whatsapp.pro.features.channels'),
        t('pricing.whatsapp.pro.features.websiteEmail'),
        t('pricing.whatsapp.pro.features.aiCredits'),
        t('pricing.whatsapp.pro.features.includesStarter'),
        t('pricing.whatsapp.pro.features.sla'),
        t('pricing.whatsapp.pro.features.noBranding'),
        t('pricing.whatsapp.pro.features.googleReviews'),
        t('pricing.whatsapp.pro.features.leads'),
        t('pricing.whatsapp.pro.features.helpCenter'),
      ]
    },
    {
      name: t('pricing.whatsapp.enterprise.name'),
      subtitle: t('pricing.whatsapp.enterprise.subtitle'),
      price: '1.297',
      period: 'R$',
      suffix: t('pricing.perMonth'),
      features: [
        t('pricing.whatsapp.enterprise.features.agents'),
        t('pricing.whatsapp.enterprise.features.inboxes'),
        t('pricing.whatsapp.enterprise.features.channels'),
        t('pricing.whatsapp.enterprise.features.websiteEmail'),
        t('pricing.whatsapp.enterprise.features.aiCredits'),
        t('pricing.whatsapp.enterprise.features.includesPro'),
        t('pricing.whatsapp.enterprise.features.leads'),
        t('pricing.whatsapp.enterprise.features.customRoles'),
        t('pricing.whatsapp.enterprise.features.customIntegrations'),
        t('pricing.whatsapp.enterprise.features.onboarding'),
        t('pricing.whatsapp.enterprise.features.priority'),
        t('pricing.whatsapp.enterprise.features.successManager'),
      ]
    }
  ];

  const automationPlans = [
    {
      name: t('pricing.automation.simple.name'),
      price: '597',
      period: 'R$',
      features: [
        t('pricing.automation.simple.features.triggers'),
        t('pricing.automation.simple.features.actions'),
        t('pricing.automation.simple.features.training'),
      ]
    },
    {
      name: t('pricing.automation.package.name'),
      subtitle: t('pricing.automation.package.subtitle'),
      price: '2.997',
      period: 'R$',
      featured: true,
      features: [
        t('pricing.automation.package.features.automations'),
        t('pricing.automation.package.features.integrations'),
        t('pricing.automation.package.features.maintenance'),
      ]
    },
    {
      name: t('pricing.automation.maintenance.name'),
      price: '397',
      period: 'R$',
      suffix: t('pricing.perMonth'),
      features: [
        t('pricing.automation.maintenance.features.monitoring'),
        t('pricing.automation.maintenance.features.adjustments'),
        t('pricing.automation.maintenance.features.support'),
        t('pricing.automation.maintenance.features.updates'),
      ]
    }
  ];

  const supportPlans = [
    {
      name: t('pricing.support.basic.name'),
      subtitle: t('pricing.support.basic.subtitle'),
      price: '197',
      period: 'R$',
      suffix: t('pricing.support.basic.suffix'),
      features: [
        t('pricing.support.basic.features.pluginUpdates'),
        t('pricing.support.basic.features.themeUpdates'),
        t('pricing.support.basic.features.weeklyBackup'),
        t('pricing.support.basic.features.monitoring'),
      ]
    },
    {
      name: t('pricing.support.professional.name'),
      subtitle: t('pricing.support.professional.subtitle'),
      price: '397',
      period: 'R$',
      suffix: t('pricing.support.professional.suffix'),
      featured: true,
      features: [
        t('pricing.support.professional.features.pluginUpdates'),
        t('pricing.support.professional.features.themeUpdates'),
        t('pricing.support.professional.features.weeklyBackup'),
        t('pricing.support.professional.features.monitoring'),
        t('pricing.support.professional.features.performance'),
        t('pricing.support.professional.features.devHours'),
      ]
    },
    {
      name: t('pricing.support.enterprise.name'),
      subtitle: t('pricing.support.enterprise.subtitle'),
      price: '697',
      period: 'R$',
      suffix: t('pricing.support.enterprise.suffix'),
      features: [
        t('pricing.support.enterprise.features.pluginUpdates'),
        t('pricing.support.enterprise.features.themeUpdates'),
        t('pricing.support.enterprise.features.weeklyBackup'),
        t('pricing.support.enterprise.features.monitoring'),
        t('pricing.support.enterprise.features.performance'),
        t('pricing.support.enterprise.features.devHours'),
      ]
    }
  ];

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PricingSection
          badge={t('pricing.badge')}
          title={<>{t('pricing.developmentTitle')} <span className="gradient-text">{t('pricing.developmentHighlight')}</span></>}
          plans={developmentPlans}
          ctaText={t('pricing.cta')}
        />

        <PricingSection
          badge={t('pricing.whatsapp.badge')}
          title={<>{t('pricing.whatsapp.title')} <span className="gradient-text">{t('pricing.whatsapp.titleHighlight')}</span></>}
          plans={whatsappPlans}
          ctaText={t('pricing.whatsapp.trialCta')}
          ctaUrl="https://chat.ajax.dev.br"
        />

        <PricingSection
          badge={t('pricing.automation.badge')}
          title={<>{t('pricing.automation.title')} <span className="gradient-text">{t('pricing.automation.titleHighlight')}</span></>}
          plans={automationPlans}
          ctaText={t('pricing.cta')}
        />

        <div className="mb-0">
          <PricingSection
            badge={t('pricing.badge')}
            title={<>{t('pricing.supportTitle')} <span className="gradient-text">{t('pricing.supportHighlight')}</span></>}
            plans={supportPlans}
            ctaText={t('pricing.cta')}
          />
        </div>
      </div>
    </section>
  );
}
