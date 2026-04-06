import { useLanguage } from '@/contexts/LanguageContext';
import { SolarIcon } from '@/components/ui/Icon';
import { GSAPStagger } from '@/components/motion/GSAPStagger';

const FEATURE_KEYS = ['techExperts', 'performance', 'realSolutions', 'partnerTeam'] as const;

export function FeaturesList() {
  const { t } = useLanguage();

  return (
    <GSAPStagger animation="fadeLeft" className="space-y-3 mb-10">
      {FEATURE_KEYS.map((key) => (
        <div
          key={key}
          className="flex items-center gap-3 px-4 py-3 border border-ajax-purple/20 hover:border-ajax-purple/50 hover:translate-x-2 transition-all duration-300 group"
        >
          <div className="w-6 h-6 flex items-center justify-center bg-ajax-purple/15 flex-shrink-0">
            <SolarIcon name="check" className="w-4 h-4 text-ajax-purple" />
          </div>
          <span className="text-ajax-white/90 font-medium text-sm group-hover:text-white transition-colors">
            {t(`whyus.features.${key}`)}
          </span>
        </div>
      ))}
    </GSAPStagger>
  );
}
