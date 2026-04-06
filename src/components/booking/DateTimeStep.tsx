
import { CompanyInfo } from '@/components/booking/CompanyInfo';
import { TimezonePopover } from '@/components/booking/TimezonePopover';
import { DateTimeSection } from '@/components/booking/DateTimeSection';

interface DateTimeStepProps {
  selectedDate: Date | null;
  selectedTime: string;
  selectedTimezone: string;
  timeFormat: '12h' | '24h';
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
  onTimezoneChange: (timezone: string) => void;
  onTimeFormatChange: (format: '12h' | '24h') => void;
  onAdvance: () => void;
}

export function DateTimeStep({
  selectedDate,
  selectedTime,
  selectedTimezone,
  timeFormat,
  onDateSelect,
  onTimeSelect,
  onTimezoneChange,
  onTimeFormatChange,
  onAdvance
}: DateTimeStepProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-10">
      <aside className="lg:col-span-1 space-y-4 sm:space-y-6 lg:sticky lg:top-24 self-start">
        <CompanyInfo />
      </aside>

      <section className="lg:col-span-2 bg-card dark:bg-slate-800/60 rounded-xl shadow-xl p-4 sm:p-6 lg:p-8 border border-border/60 animate-fade-in">
        <TimezonePopover
          selectedTimezone={selectedTimezone}
          onTimezoneChange={onTimezoneChange}
          timeFormat={timeFormat}
          onTimeFormatChange={onTimeFormatChange}
        />
        
        <DateTimeSection
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          onDateSelect={onDateSelect}
          onTimeSelect={onTimeSelect}
          onAdvance={onAdvance}
          timeFormat={timeFormat}
        />
      </section>
    </div>
  );
}
