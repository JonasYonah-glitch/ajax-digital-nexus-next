
import { BookingForm } from '@/components/booking/BookingForm';
import { Guest } from '@/components/booking/GuestManager';
import type { FormData } from '@/types/booking';

interface FormStepProps {
  formData: FormData;
  guests: Guest[];
  isSubmitting: boolean;
  maxPhoneLength: number;
  onFormDataChange: (data: FormData) => void;
  onGuestsChange: (guests: Guest[]) => void;
  onPhoneChange: (value: string) => void;
  onCountryCodeChange: (countryCode: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}

export function FormStep({
  formData,
  guests,
  isSubmitting,
  maxPhoneLength,
  onFormDataChange,
  onGuestsChange,
  onPhoneChange,
  onCountryCodeChange,
  onSubmit,
  onBack
}: FormStepProps) {
  return (
    <div className="animate-fade-in">
      <BookingForm
        formData={formData}
        onFormDataChange={onFormDataChange}
        onSubmit={onSubmit}
        onBack={onBack}
        isSubmitting={isSubmitting}
        onPhoneChange={onPhoneChange}
        onCountryCodeChange={onCountryCodeChange}
        maxPhoneLength={maxPhoneLength}
        guests={guests}
        onGuestsChange={onGuestsChange}
      />
    </div>
  );
}
