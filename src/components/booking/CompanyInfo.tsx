import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';
export function CompanyInfo() {
  const {
    t
  } = useLanguage();
  return <div className="border-2 border-ajax-purple/20 dark:border-ajax-purple/30 bg-ajax-surface dark:bg-ajax-depth p-6 py-[17px] my-[100px]">
      
      
      <h1 className="text-2xl font-bold gradient-text mb-4">
        {t('booking.discoveryCall.title', 'Discovery Call')}
      </h1>
      <div className="flex items-center gap-2 text-ajax-black/60 dark:text-ajax-white/60 mb-6">
        <SolarIcon name="clock" className="w-4 h-4" />
        <span>{t('booking.discoveryCall.duration', '30 min')}</span>
      </div>
      <div className="text-ajax-black/70 dark:text-ajax-white/70 space-y-4">
        <p>{t('booking.discoveryCall.description', 'Agende uma chamada de 30 minutos para descobrirmos como implementar tecnologias que convertem de verdade na sua empresa.')}</p>
        <p>{t('booking.discoveryCall.attendanceNote', 'Se você não conseguir comparecer à chamada, nos deixe cientes antecipadamente.')}</p>
        <p className="font-medium">{t('booking.discoveryCall.thanks', 'Obrigado :)')}</p>
      </div>
    </div>;
}