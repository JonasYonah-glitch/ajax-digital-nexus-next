import { useLanguage } from '@/contexts/LanguageContext';
import { GSAPStagger } from '@/components/motion/GSAPStagger';

export function SlantStripe() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Angled stripe background */}
      <div className="absolute inset-0">
        <div
          className="hidden dark:block absolute inset-0 bg-ajax-purple"
          style={{ transform: 'skewY(-3deg)', transformOrigin: 'top left' }}
        />
        <div
          className="dark:hidden absolute inset-0 bg-ajax-black"
          style={{ transform: 'skewY(-3deg)', transformOrigin: 'top left' }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GSAPStagger animation="scaleIn" className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2">50+</p>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
              {t('slant.projects') || 'Projetos Entregues'}
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2">98%</p>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
              {t('slant.satisfaction') || 'Satisfação dos Clientes'}
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2">24/7</p>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
              {t('slant.support') || 'Suporte Disponível'}
            </p>
          </div>
        </GSAPStagger>
      </div>
    </section>
  );
}
