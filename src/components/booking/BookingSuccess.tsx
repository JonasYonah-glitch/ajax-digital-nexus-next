
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';

interface BookingData {
  date: string;
  time: string;
  timezone: string;
  client: { name: string; email: string; company: string; };
  guests: string[];
}

interface BookingSuccessProps {
  bookingData: BookingData;
  onNewBooking: () => void;
}

const confettiShapes = [
  { left: '10%', top: '15%', size: 12, rotate: 45, delay: '0.1s' },
  { left: '85%', top: '20%', size: 8, rotate: 30, delay: '0.2s' },
  { left: '5%', top: '70%', size: 10, rotate: 60, delay: '0.3s' },
  { left: '90%', top: '65%', size: 14, rotate: 15, delay: '0.15s' },
  { left: '50%', top: '5%', size: 9, rotate: 80, delay: '0.25s' },
  { left: '20%', top: '90%', size: 11, rotate: 35, delay: '0.35s' },
  { left: '75%', top: '85%', size: 7, rotate: 55, delay: '0.05s' },
];

export function BookingSuccess({ bookingData }: BookingSuccessProps) {
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div
      className="max-w-2xl mx-auto text-center animate-fade-in"
      style={{ animation: 'fadeInUp 0.6s ease-out both' }}
    >
      <div className="bg-card dark:bg-slate-800/60 shadow-xl p-8 border border-border/60 relative overflow-hidden">
        {/* Geometric confetti shapes */}
        {confettiShapes.map((shape, i) => (
          <div
            key={i}
            className="absolute bg-ajax-purple/20 pointer-events-none"
            style={{
              left: shape.left,
              top: shape.top,
              width: shape.size,
              height: shape.size,
              transform: `rotate(${shape.rotate}deg) scale(1)`,
              opacity: 1,
              animation: `scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1) ${shape.delay} both`,
            }}
          />
        ))}

        <div style={{ animation: 'scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.1s both' }}>
          <SolarIcon name="check-circle" className="w-16 h-16 text-green-500 mx-auto mb-4" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Reunião agendada com sucesso!</h2>
        <p className="text-muted-foreground mb-6">
          Sua reunião foi agendada para {formatDate(bookingData.date)} às {bookingData.time}.
        </p>
        <Button asChild>
          <a href="https://www.instagram.com/ajax_hub/" target="_blank" rel="noopener noreferrer">
            <SolarIcon name="instagram" className="w-5 h-5 mr-2" />
            Siga-nos no Instagram
          </a>
        </Button>
      </div>
    </div>
  );
}
