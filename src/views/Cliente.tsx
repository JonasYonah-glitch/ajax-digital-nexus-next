'use client';


import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { clienteBookingsApi, ClienteBooking } from '@/services/clienteBookingsApi';
import { SolarIcon } from '@/components/ui/Icon';

export default function Cliente() {
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [upcomingBookings, setUpcomingBookings] = useState<ClienteBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, upcoming: 0, past: 0 });

  useEffect(() => {
    loadBookings();
  }, [user]);

  const loadBookings = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      const bookings = await clienteBookingsApi.fetchUserBookings(user.id, user.email);

      const now = new Date();
      const upcoming = bookings.filter(b => {
        const bookingDate = new Date(`${b.date}T${b.time}`);
        return bookingDate >= now && b.status !== 'cancelled';
      }).sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time}`);
        const dateB = new Date(`${b.date}T${b.time}`);
        return dateA.getTime() - dateB.getTime();
      }).slice(0, 3);

      const past = bookings.filter(b => {
        const bookingDate = new Date(`${b.date}T${b.time}`);
        return bookingDate < now || b.status === 'cancelled';
      });

      setUpcomingBookings(upcoming);
      setStats({
        total: bookings.length,
        upcoming: upcoming.length,
        past: past.length
      });
    } catch (error) {
      // Silently handle error in production
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const formatTime = (timeString: string) => {
    return timeString.substring(0, 5);
  };

  return (
    <div className="relative overflow-hidden bg-ajax-surface dark:bg-ajax-black min-h-screen">
      {/* Geometric accent — solid purple line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-ajax-purple" />
      {/* Parallelogram detail */}
      <div className="absolute top-24 right-0 w-40 h-24 bg-ajax-purple/5 dark:bg-ajax-purple/10 skew-x-[-12deg] translate-x-10" />

      <div className="relative z-10 pt-24 pb-20 px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-none bg-ajax-purple flex items-center justify-center">
                    <SolarIcon name="user" className="h-8 w-8 text-ajax-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-ajax-purple rounded-none border-2 border-ajax-surface dark:border-ajax-black flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-none" />
                  </div>
                </div>
                <div>
                  <p className="text-ajax-black/55 dark:text-ajax-white/55 text-sm">{t('client.welcome', 'Bem-vindo')}</p>
                  <h1 className="text-2xl sm:text-3xl font-bold text-ajax-black dark:text-ajax-white">
                    {user?.user_metadata?.name || user?.email?.split('@')[0]}
                  </h1>
                </div>
              </div>
              <Button
                onClick={signOut}
                variant="ghost"
                size="sm"
                className="rounded-none text-ajax-black/55 hover:text-red-500 dark:text-ajax-white/55 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
              >
                <SolarIcon name="log-out" className="h-4 w-4 mr-2" />
                {t('client.logout', 'Sair')}
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="text-center p-4 sm:p-6 rounded-none bg-ajax-white dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 rounded-none bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                <SolarIcon name="calendar" className="h-5 w-5 sm:h-6 sm:w-6 text-ajax-purple" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-ajax-black dark:text-ajax-white">{stats.total}</p>
              <p className="text-xs sm:text-sm text-ajax-black/55 dark:text-ajax-white/55">{t('client.total', 'Total')}</p>
            </div>
            <div className="text-center p-4 sm:p-6 rounded-none bg-ajax-white dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 rounded-none bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                <SolarIcon name="calendar-check" className="h-5 w-5 sm:h-6 sm:w-6 text-ajax-purple" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-ajax-black dark:text-ajax-white">{stats.upcoming}</p>
              <p className="text-xs sm:text-sm text-ajax-black/55 dark:text-ajax-white/55">{t('client.upcoming', 'Próximos')}</p>
            </div>
            <div className="text-center p-4 sm:p-6 rounded-none bg-ajax-white dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 rounded-none bg-ajax-surface dark:bg-ajax-depth/50 flex items-center justify-center">
                <SolarIcon name="calendar-x" className="h-5 w-5 sm:h-6 sm:w-6 text-ajax-black/50 dark:text-ajax-white/50" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-ajax-black dark:text-ajax-white">{stats.past}</p>
              <p className="text-xs sm:text-sm text-ajax-black/55 dark:text-ajax-white/55">{t('client.past', 'Passados')}</p>
            </div>
          </div>

          {/* Upcoming Bookings */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-ajax-black dark:text-ajax-white">
                {t('client.nextBookings', 'Próximos Agendamentos')}
              </h2>
              <Button
                onClick={() => router.push('/agendamento')}
                size="sm"
                className="rounded-none bg-ajax-purple hover:bg-ajax-purple/90 text-ajax-white hover:shadow-hard-purple-sm transition-all"
              >
                <SolarIcon name="plus" className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{t('client.newBooking', 'Novo')}</span>
              </Button>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <SolarIcon name="loader-2" className="h-8 w-8 animate-spin text-ajax-purple" />
              </div>
            ) : upcomingBookings.length > 0 ? (
              <div className="space-y-3">
                {upcomingBookings.map((booking, index) => (
                  <div
                    key={booking.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                  >
                    <Card className="group overflow-hidden rounded-none border border-ajax-black/15 dark:border-white/15 bg-ajax-white dark:bg-ajax-depth hover:shadow-hard-purple-sm transition-all duration-300">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0 w-14 h-14 rounded-none bg-ajax-purple/10 dark:bg-ajax-purple/20 flex flex-col items-center justify-center border border-ajax-purple/20 dark:border-ajax-purple/30">
                            <span className="text-lg font-bold text-ajax-purple">
                              {new Date(booking.date).getDate()}
                            </span>
                            <span className="text-[10px] uppercase text-ajax-purple/70">
                              {new Date(booking.date).toLocaleDateString('pt-BR', { month: 'short' })}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-ajax-black dark:text-ajax-white">
                              {formatDate(booking.date)}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-ajax-black/55 dark:text-ajax-white/55">
                              <SolarIcon name="clock" className="h-3.5 w-3.5" />
                              <span>{formatTime(booking.time)}</span>
                            </div>
                          </div>
                          <div className={`px-3 py-1 rounded-none text-xs font-medium border ${
                            booking.status === 'confirmed'
                              ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/30'
                              : 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-500/30'
                          }`}>
                            {booking.status === 'confirmed' ? t('bookings.confirmed', 'Confirmado') : t('bookings.pending', 'Pendente')}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            ) : (
              <Card className="rounded-none border border-ajax-black/15 dark:border-white/15 bg-ajax-white dark:bg-ajax-depth">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-none bg-ajax-surface dark:bg-ajax-depth/50 flex items-center justify-center mb-4">
                    <SolarIcon name="calendar" className="h-8 w-8 text-ajax-black/40 dark:text-ajax-white/40" />
                  </div>
                  <p className="text-ajax-black/55 dark:text-ajax-white/55 mb-4">
                    {t('client.noUpcoming', 'Nenhum agendamento próximo')}
                  </p>
                  <Button
                    onClick={() => router.push('/agendamento')}
                    className="rounded-none bg-ajax-purple hover:bg-ajax-purple/90 text-ajax-white hover:shadow-hard-purple-sm transition-all"
                  >
                    <SolarIcon name="plus" className="h-4 w-4 mr-2" />
                    {t('client.scheduleNow', 'Agendar Agora')}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* View All Button */}
          <div className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <Button
              onClick={() => router.push('/cliente/agendamentos')}
              variant="outline"
              className="w-full py-6 rounded-none bg-ajax-white dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 hover:border-ajax-purple dark:hover:border-ajax-purple hover:shadow-hard-purple-sm transition-all group"
            >
              <span className="text-ajax-black/70 dark:text-ajax-white/70 group-hover:text-ajax-purple">
                {t('client.viewAll', 'Ver Todos os Agendamentos')}
              </span>
              <SolarIcon name="arrow-right" className="ml-2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40 group-hover:text-ajax-purple group-hover:translate-x-1 transition-all" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
