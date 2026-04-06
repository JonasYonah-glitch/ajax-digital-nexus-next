import { ModernCalendar } from './ModernCalendar';
import { ModernTimeSlots } from './ModernTimeSlots';
import { useLanguage } from '@/contexts/LanguageContext';
interface DateTimeSectionProps {
  selectedDate: Date | null;
  selectedTime: string;
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
  onAdvance: () => void;
  timeFormat: '12h' | '24h';
}
export function DateTimeSection({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
  onAdvance,
  timeFormat
}: DateTimeSectionProps) {
  const {
    t
  } = useLanguage();
  return <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 xl:gap-10 items-start">
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">
          {t('booking.datetime.selectDateTitle', '1. Selecione uma data')}
        </h3>
        <ModernCalendar onSelectDate={onDateSelect} selectedDate={selectedDate} />
      </div>
      {selectedDate && <div className="mt-6 xl:mt-0 mx-0 my-0">
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">
            {t('booking.datetime.selectTimeTitle', '2. Escolha um horário')}
          </h3>
          <ModernTimeSlots selectedDate={selectedDate} selectedTime={selectedTime} onSelectTime={onTimeSelect} onAdvance={onAdvance} timeFormat={timeFormat} />
        </div>}
    </div>;
}