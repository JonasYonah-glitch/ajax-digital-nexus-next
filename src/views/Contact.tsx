'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SolarIcon } from '@/components/ui/Icon';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';
import { useLanguage } from '@/contexts/LanguageContext';
import { SEO } from '@/components/SEO';
import { PAGE_SEO } from '@/config/seo';
import { analytics } from '@/hooks/useAnalytics';
import { GSAPReveal } from '@/components/motion/GSAPReveal';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    analytics.formStart('contact_form');

    try {
      await fetch('https://n8n-hook.ajax.dev.br/webhook/a0307d59-51c7-459e-a360-0693d3103230', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'contact', date: new Date().toISOString() }),
      });
    } catch {
      // Continue even if webhook fails
    }

    setIsSubmitting(false);
    setSubmitted(true);
    analytics.formSubmit('contact_form', true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleContactClick = (type: string, href: string) => {
    analytics.buttonClick(`contact_${type}`, 'contact_page');
    if (type === 'whatsapp') {
      analytics.whatsappClick('contact_page');
    }
  };

  const handleSocialClick = (platform: string, url: string) => {
    analytics.externalLink(url);
    analytics.buttonClick(`social_${platform}`, 'contact_page');
  };

  return (
    <>
      <SEO
        title={PAGE_SEO.contact.title}
        description={PAGE_SEO.contact.description}
        keywords={PAGE_SEO.contact.keywords}
        url={PAGE_SEO.contact.path}
      />
      <div className="relative overflow-hidden bg-ajax-surface dark:bg-ajax-black min-h-[calc(100vh-200px)]">

        <div className="relative z-10 pt-20 pb-20 px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="container mx-auto mb-4">
            <PageBreadcrumbs />
          </div>
          {/* Hero Section */}
          <GSAPReveal animation="fadeUp" className="container mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-ajax-purple/10 dark:bg-ajax-purple/20 border border-ajax-purple/20 dark:border-ajax-purple/30 px-4 py-2 text-ajax-purple dark:text-[#7B3FFF] text-sm font-medium uppercase tracking-wider mb-6">
              <SolarIcon name="mail" className="w-4 h-4" />
              {t('contact.badge', 'Entre em Contato')}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-ajax-black dark:text-ajax-white">
              {t('contact.title', 'Vamos')} <span className="gradient-text">{t('contact.titleHighlight', 'Conversar')}</span>
            </h1>
            <p className="text-lg md:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-2xl mx-auto leading-relaxed">
              {t('contact.description', 'Transforme suas ideias em realidade digital. Nossa equipe está pronta para criar soluções inovadoras para o seu negócio.')}
            </p>
          </GSAPReveal>

          {/* Contact Section */}
          <section className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Contact Form */}
              <GSAPReveal animation="fadeLeft" className="lg:col-span-2">
                <Card className="border border-ajax-black/10 dark:border-white/10 bg-ajax-white dark:bg-ajax-depth shadow-xl overflow-hidden rounded-none">
                  <CardHeader className="bg-ajax-surface dark:bg-ajax-depth border-b border-ajax-black/10 dark:border-white/10 p-4 sm:p-6 md:p-8">
                    <CardTitle className="text-xl sm:text-2xl md:text-3xl font-extrabold text-ajax-black dark:text-ajax-white flex items-center gap-3">
                      <div className="p-2.5 bg-ajax-purple">
                        <SolarIcon name="edit-3" className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      </div>
                      {t('contact.form.title', 'Envie uma Mensagem')}
                    </CardTitle>
                    <p className="text-ajax-black/55 dark:text-ajax-white/55 mt-2 text-sm sm:text-base flex items-center gap-2">
                      <SolarIcon name="clock" className="h-4 w-4" />
                      {t('contact.form.responseTime', 'Responderemos em até 24 horas')}
                    </p>
                  </CardHeader>
                  <CardContent className="p-6 sm:p-8">
                    {submitted ? (
                      <div className="text-center py-12 animate-fade-in">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-ajax-purple/10 dark:bg-ajax-purple/20 mb-4">
                          <SolarIcon name="sparkles" className="h-8 w-8 text-ajax-purple" />
                        </div>
                        <h3 className="text-xl font-extrabold text-ajax-black dark:text-ajax-white mb-2">{t('contact.form.successTitle', 'Mensagem Enviada!')}</h3>
                        <p className="text-ajax-black/60 dark:text-ajax-white/60">{t('contact.form.successMessage', 'Entraremos em contato em breve.')}</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-semibold uppercase tracking-wider text-ajax-black/70 dark:text-ajax-white/70">{t('contact.form.name', 'Nome Completo')} *</Label>
                            <div className="relative">
                              <SolarIcon name="user" className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                              <Input
                                id="name"
                                type="text"
                                required
                                placeholder={t('contact.form.namePlaceholder', 'Seu nome completo')}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="pl-10 h-12 rounded-none bg-ajax-surface dark:bg-ajax-black border border-ajax-black/20 dark:border-white/20 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-semibold uppercase tracking-wider text-ajax-black/70 dark:text-ajax-white/70">{t('contact.form.email', 'E-mail')} *</Label>
                            <div className="relative">
                              <SolarIcon name="mail" className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                              <Input
                                id="email"
                                type="email"
                                required
                                placeholder={t('contact.form.emailPlaceholder', 'seu.email@exemplo.com')}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="pl-10 h-12 rounded-none bg-ajax-surface dark:bg-ajax-black border border-ajax-black/20 dark:border-white/20 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-sm font-semibold uppercase tracking-wider text-ajax-black/70 dark:text-ajax-white/70">{t('contact.form.subject', 'Assunto')} *</Label>
                          <div className="relative">
                            <SolarIcon name="tag" className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                            <Input
                              id="subject"
                              type="text"
                              required
                              placeholder={t('contact.form.subjectPlaceholder', 'Sobre o que gostaria de falar?')}
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              className="pl-10 h-12 rounded-none bg-ajax-surface dark:bg-ajax-black border border-ajax-black/20 dark:border-white/20 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-sm font-semibold uppercase tracking-wider text-ajax-black/70 dark:text-ajax-white/70">{t('contact.form.message', 'Mensagem')} *</Label>
                          <Textarea
                            id="message"
                            required
                            rows={6}
                            placeholder={t('contact.form.messagePlaceholder', 'Digite sua mensagem detalhada aqui...')}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="rounded-none bg-ajax-surface dark:bg-ajax-black border border-ajax-black/20 dark:border-white/20 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 resize-none transition-all"
                          />
                        </div>

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full h-14 text-lg font-semibold uppercase tracking-wider rounded-none bg-ajax-purple hover:bg-ajax-purple/90 text-white border-0 shadow-lg shadow-ajax-purple/25 hover:shadow-ajax-purple/40 transition-all duration-300 hover:scale-[1.02]"
                        >
                          {isSubmitting ? (
                            <div className="flex items-center justify-center gap-3">
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white animate-spin"></div>
                              {t('contact.form.sending', 'Enviando...')}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center gap-2">
                              <SolarIcon name="send" className="w-5 h-5" />
                              {t('contact.form.submit', 'Enviar Mensagem')}
                            </div>
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </GSAPReveal>

              {/* Contact Info Sidebar */}
              <div className="space-y-6">
                {/* Informações de Contato */}
                <GSAPReveal animation="fadeUp">
                <Card className="border border-ajax-black/10 dark:border-white/10 bg-ajax-white dark:bg-ajax-depth rounded-none">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg sm:text-xl font-extrabold text-ajax-black dark:text-ajax-white flex items-center gap-2 uppercase tracking-wider">
                      <SolarIcon name="message-circle" className="h-5 w-5 text-ajax-purple" />
                      {t('contact.info.title', 'Fale Conosco')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      {
                        iconName: "mail",
                        labelKey: "contact.info.email",
                        label: "E-mail",
                        type: "email",
                        value: "contato@ajax.dev.br",
                        href: "mailto:contato@ajax.dev.br",
                      },
                      {
                        iconName: "phone",
                        labelKey: "contact.info.whatsapp",
                        label: "WhatsApp",
                        type: "whatsapp",
                        value: "+55 (48) 96249-916",
                        href: "https://wa.me/554896249916?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ajax%20Hub.",
                      },
                      {
                        iconName: "map-pin",
                        labelKey: "contact.info.location",
                        label: "Localização",
                        type: "location",
                        value: "Florianópolis, SC - Brasil",
                        href: "#",
                      }
                    ].map(item => (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        onClick={() => handleContactClick(item.type, item.href)}
                        className="flex items-center gap-4 p-3 bg-ajax-surface dark:bg-ajax-black border border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple transition-all duration-300 group"
                      >
                        <div className="p-2.5 bg-ajax-purple">
                          <SolarIcon name={item.iconName} className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-ajax-black/55 dark:text-ajax-white/55 text-xs uppercase tracking-wider">{t(item.labelKey, item.label)}</h3>
                          <p className="text-ajax-black dark:text-ajax-white text-sm font-medium truncate group-hover:text-ajax-purple transition-colors">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    ))}
                  </CardContent>
                </Card>
                </GSAPReveal>

                {/* Redes Sociais */}
                <GSAPReveal animation="fadeUp" delay={0.1}>
                <Card className="border border-ajax-black/10 dark:border-white/10 bg-ajax-white dark:bg-ajax-depth rounded-none">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg sm:text-xl font-extrabold text-ajax-black dark:text-ajax-white flex items-center gap-2 uppercase tracking-wider">
                      <SolarIcon name="sparkles" className="h-5 w-5 text-ajax-purple" />
                      {t('contact.social.title', 'Redes Sociais')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4">
                      {[
                        {
                          iconName: "instagram",
                          href: "https://www.instagram.com/ajax_hub/",
                          label: "Instagram",
                          platform: "instagram",
                        },
                        {
                          iconName: "linkedin",
                          href: "https://www.linkedin.com/company/ajax-hub/",
                          label: "LinkedIn",
                          platform: "linkedin",
                        }
                      ].map(social => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          onClick={() => handleSocialClick(social.platform, social.href)}
                          className="flex items-center justify-center w-12 h-12 bg-ajax-surface dark:bg-ajax-black border border-ajax-black/10 dark:border-white/10 text-ajax-black dark:text-ajax-white hover:bg-ajax-purple hover:text-white hover:border-ajax-purple transition-all duration-300"
                        >
                          <SolarIcon name={social.iconName} className="w-5 h-5" />
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                </GSAPReveal>

                {/* Horário de Atendimento */}
                <GSAPReveal animation="fadeUp" delay={0.2}>
                <Card className="border border-ajax-black/10 dark:border-white/10 bg-ajax-white dark:bg-ajax-depth rounded-none">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg sm:text-xl font-extrabold text-ajax-black dark:text-ajax-white flex items-center gap-2 uppercase tracking-wider">
                      <SolarIcon name="clock" className="h-5 w-5 text-ajax-purple" />
                      {t('contact.hours.title', 'Horário de Atendimento')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center py-3 px-4 bg-ajax-surface dark:bg-ajax-black border border-ajax-black/10 dark:border-white/10">
                      <span className="text-sm font-medium text-ajax-black/55 dark:text-ajax-white/55">{t('contact.hours.weekdays', 'Segunda - Sexta')}</span>
                      <span className="text-sm font-semibold text-ajax-purple flex items-center gap-2">
                        <span className="w-2 h-2 bg-ajax-purple animate-pulse" />
                        09:00 - 18:00
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-3 px-4 bg-ajax-surface dark:bg-ajax-black border border-ajax-black/10 dark:border-white/10">
                      <span className="text-sm font-medium text-ajax-black/55 dark:text-ajax-white/55">{t('contact.hours.weekend', 'Fim de semana')}</span>
                      <span className="text-sm font-semibold text-ajax-black/50 dark:text-ajax-white/50">{t('contact.hours.closed', 'Fechado')}</span>
                    </div>
                  </CardContent>
                </Card>
                </GSAPReveal>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Contact;
