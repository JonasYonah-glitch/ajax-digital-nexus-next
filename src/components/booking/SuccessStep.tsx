
import { BookingSuccess } from '@/components/booking/BookingSuccess';
import type { BookingData } from '@/types/booking';

interface SuccessStepProps {
  bookingData: BookingData;
  onNewBooking: () => void;
}

export function SuccessStep({ bookingData, onNewBooking }: SuccessStepProps) {
  return (
    <div className="animate-fade-in">
      <BookingSuccess
        bookingData={bookingData}
        onNewBooking={onNewBooking}
      />
    </div>
  );
}
