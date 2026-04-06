'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { clienteBookingsApi, ClienteBooking } from '@/services/clienteBookingsApi';
import { SolarIcon } from '@/components/ui/Icon';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DateTimeStep } from '@/components/booking/DateTimeStep';
import { useBookingState } from '@/hooks/useBookingState';

export default function ClienteAgendamentos() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();
  const router = useRouter();
  const [bookings, setBookings] = useState<ClienteBooking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<ClienteBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('');
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [rescheduleDialogOpen, setRescheduleDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<ClienteBooking | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    selectedDate,
    selectedTime,
    selectedTimezone,
    timeFormat,
    setSelectedDate,
    setSelectedTime,
    setSelectedTimezone,
    setTimeFormat,
    resetBookingState,
  } = useBookingState();

  useEffect(() => {
    loadBookings();
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [bookings, statusFilter, dateFilter]);

  const loadBookings = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      const userBookings = await clienteBookingsApi.fetchUserBookings(user.id, user.email);
      setBookings(userBookings);
    } catch (error) {
      toast({
        title: t('bookings.error', 'Erro'),
        description: t('bookings.loadError', 'Não foi possível carregar seus agendamentos.'),
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...bookings];
    filtered = clienteBookingsApi.filterByStatus(filtered, statusFilter);

    if (dateFilter) {
      filtered = filtered.filter(booking => booking.date === dateFilter);
    }

    filtered.sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateB.getTime() - dateA.getTime();
    });

    setFilteredBookings(filtered);
  };

  const handleCancel = async () => {
    if (!selectedBooking) return;

    try {
      setIsProcessing(true);
      await clienteBookingsApi.cancelBooking(selectedBooking.id);
      toast({
        title: t('bookings.success', 'Sucesso'),
        description: t('bookings.cancelSuccess', 'Agendamento cancelado com sucesso.'),
      });
      setCancelDialogOpen(false);
      setSelectedBooking(null);
      await loadBookings();
    } catch (error) {
      toast({
        title: t('bookings.error', 'Erro'),
        description: error instanceof Error ? error.message : t('bookings.cancelError', 'Não foi possível cancelar o agendamento.'),
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReschedule = async () => {
    if (!selectedBooking || !selectedDate || !selectedTime) {
      toast({
        title: t('bookings.error', 'Erro'),
        description: t('bookings.selectDateTime', 'Por favor, selecione uma data e horário para reagendar.'),
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsProcessing(true);
      const dateString = selectedDate.toISOString().split('T')[0];
      await clienteBookingsApi.rescheduleBooking(selectedBooking.id, dateString, selectedTime, user?.id);
      toast({
        title: t('bookings.success', 'Sucesso'),
        description: t('bookings.rescheduleSuccess', 'Agendamento reagendado com sucesso.'),
      });
      setRescheduleDialogOpen(false);
      setSelectedBooking(null);
      resetBookingState();
      await loadBookings();
    } catch (error) {
      toast({
        title: t('bookings.error', 'Erro'),
        description: error instanceof Error ? error.message : t('bookings.rescheduleError', 'Não foi possível reagendar.'),
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { label: t('bookings.status.pending', 'Pendente'), bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-500/30' },
      confirmed: { label: t('bookings.status.confirmed', 'Confirmado'), bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-500/30' },
      cancelled: { label: t('bookings.status.cancelled', 'Cancelado'), bg: 'bg-red-500/10', text: 'text-red-600 dark:text-red-400', border: 'border-red-500/30' },
      rescheduled: { label: t('bookings.status.rescheduled', 'Reagendado'), bg: 'bg-blue-500/10', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-500/30' },
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatTime = (timeString: string) => timeString.substring(0, 5);

  const isPastBooking = (booking: ClienteBooking) => {
    const bookingDate = new Date(`${booking.date}T${booking.time}`);
    return bookingDate < new Date();
  };

  if (isLoading) {
    return (
      <div className="relative overflow-hidden bg-ajax-surface dark:bg-ajax-black min-h-screen flex items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-ajax-purple" />
        <div className="flex flex-col items-center gap-4 relative z-10">
          <SolarIcon name="loader-2" className="h-12 w-12 animate-spin text-ajax-purple" />
          <p className="text-ajax-purple">{t('bookings.loading', 'Carregando...')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-ajax-surface dark:bg-ajax-black min-h-screen">
      {/* Geometric accents */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-ajax-purple" />
      <div className="absolute top-24 right-0 w-48 h-28 bg-ajax-purple/5 dark:bg-ajax-purple/10 skew-x-[-12deg] translate-x-12" />
      <div className="absolute bottom-40 left-0 w-32 h-20 bg-ajax-purple/5 dark:bg-ajax-purple/10 skew-x-[12deg] -translate-x-8" />

      <div className="relative z-10 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Button onClick={() => router.push('/cliente')} variant="ghost" size="icon" className="rounded-none bg-white dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 hover:border-ajax-purple hover:shadow-hard-purple-sm">
                  <SolarIcon name="arrow-left" className="h-5 w-5 text-ajax-black/60 dark:text-ajax-white/70" />
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-ajax-black dark:text-ajax-white">
                    {t('bookings.myTitle', 'Meus')} <span className="text-ajax-purple">{t('bookings.bookings', 'Agendamentos')}</span>
                  </h1>
                  <p className="text-sm text-ajax-black/55 dark:text-ajax-white/55">{t('bookings.subtitle', 'Gerencie seus agendamentos')}</p>
                </div>
              </div>
              <Button onClick={() => router.push('/agendamento')} className="rounded-none bg-ajax-purple hover:bg-ajax-purple/90 text-ajax-white hover:shadow-hard-purple-sm transition-all">
                <SolarIcon name="plus" className="h-4 w-4 mr-2" />
                {t('bookings.newBooking', 'Novo Agendamento')}
              </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-none bg-white dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15">
              <div className="flex items-center gap-2 text-sm text-ajax-black/55 dark:text-ajax-white/55">
                <SolarIcon name="filter" className="h-4 w-4" />
                <span>{t('bookings.filters', 'Filtros')}:</span>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px] rounded-none bg-ajax-surface dark:bg-ajax-black border-ajax-black/15 dark:border-white/15">
                  <SelectValue placeholder={t('bookings.filterByStatus', 'Status')} />
                </SelectTrigger>
                <SelectContent className="rounded-none bg-white dark:bg-ajax-black border-ajax-black/15 dark:border-white/15">
                  <SelectItem value="all">{t('bookings.allStatus', 'Todos')}</SelectItem>
                  <SelectItem value="pending">{t('bookings.status.pending', 'Pendente')}</SelectItem>
                  <SelectItem value="confirmed">{t('bookings.status.confirmed', 'Confirmado')}</SelectItem>
                  <SelectItem value="cancelled">{t('bookings.status.cancelled', 'Cancelado')}</SelectItem>
                  <SelectItem value="rescheduled">{t('bookings.status.rescheduled', 'Reagendado')}</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative flex-1 sm:flex-none">
                <SolarIcon name="calendar-days" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/50 dark:text-ajax-white/50" />
                <Input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="w-full sm:w-[180px] pl-10 rounded-none bg-ajax-surface dark:bg-ajax-black border-ajax-black/15 dark:border-white/15" />
              </div>
              {dateFilter && (
                <Button variant="ghost" size="sm" onClick={() => setDateFilter('')} className="rounded-none text-ajax-black/55 dark:text-ajax-white/50 hover:text-ajax-black dark:hover:text-ajax-white">
                  <SolarIcon name="x" className="h-4 w-4 mr-1" />
                  {t('bookings.clearDate', 'Limpar')}
                </Button>
              )}
            </div>
          </div>

          {/* Bookings List */}
          <div>
            {filteredBookings.length === 0 ? (
              <div className="animate-fade-in">
                <Card className="rounded-none border border-ajax-black/15 dark:border-white/15 bg-white dark:bg-ajax-depth">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-20 h-20 rounded-none bg-ajax-surface dark:bg-ajax-depth flex items-center justify-center mb-6">
                      <SolarIcon name="calendar" className="h-10 w-10 text-ajax-black/50 dark:text-ajax-white/50" />
                    </div>
                    <h3 className="text-xl font-semibold text-ajax-black dark:text-ajax-white mb-2">{t('bookings.noBookingsFound', 'Nenhum agendamento encontrado')}</h3>
                    <p className="text-ajax-black/55 dark:text-ajax-white/55 mb-6 max-w-md">
                      {bookings.length === 0 ? t('bookings.noBookingsYet', 'Você ainda não possui agendamentos.') : t('bookings.noMatchingFilters', 'Nenhum agendamento corresponde aos filtros.')}
                    </p>
                    {bookings.length === 0 && (
                      <Button onClick={() => router.push('/agendamento')} className="rounded-none bg-ajax-purple hover:bg-ajax-purple/90 text-ajax-white hover:shadow-hard-purple-sm transition-all">
                        <SolarIcon name="calendar" className="h-4 w-4 mr-2" />
                        {t('bookings.makeBooking', 'Fazer Agendamento')}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                {filteredBookings.map((booking, index) => {
                  const statusConfig = getStatusConfig(booking.status);
                  const past = isPastBooking(booking);

                  return (
                    <div key={booking.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                      <Card className={`group rounded-none border border-ajax-black/15 dark:border-white/15 overflow-hidden transition-all duration-300 ${past ? 'bg-ajax-surface dark:bg-ajax-depth/50' : 'bg-white dark:bg-ajax-depth'} hover:shadow-hard-purple-sm`}>
                        <CardContent className="p-0">
                          <div className="flex flex-col sm:flex-row">
                            {/* Date Column */}
                            <div className={`flex-shrink-0 p-5 flex flex-col items-center justify-center sm:w-28 ${past ? 'bg-ajax-black/10 dark:bg-ajax-white/10' : 'bg-ajax-purple/5 dark:bg-ajax-purple/10'}`}>
                              <span className={`text-3xl font-bold ${past ? 'text-ajax-black/50 dark:text-ajax-white/50' : 'text-ajax-purple'}`}>
                                {new Date(booking.date).getDate()}
                              </span>
                              <span className={`text-sm uppercase ${past ? 'text-ajax-black/50 dark:text-ajax-white/50' : 'text-ajax-purple/70'}`}>
                                {new Date(booking.date).toLocaleDateString('pt-BR', { month: 'short' })}
                              </span>
                              <span className={`text-xs ${past ? 'text-ajax-black/50 dark:text-ajax-white/50' : 'text-ajax-black/55 dark:text-ajax-white/55'}`}>
                                {new Date(booking.date).getFullYear()}
                              </span>
                            </div>

                            {/* Content */}
                            <div className="flex-1 p-5">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                <div className="space-y-3">
                                  <div className="flex items-center gap-3">
                                    <Badge className={`rounded-none ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border} border`}>
                                      {statusConfig.label}
                                    </Badge>
                                    {past && <span className="text-xs text-ajax-black/50 dark:text-ajax-white/50">{t('bookings.past', 'Passado')}</span>}
                                  </div>

                                  <div className="flex items-center gap-2 text-sm">
                                    <SolarIcon name="clock" className="h-4 w-4 text-ajax-black/50 dark:text-ajax-white/50" />
                                    <span className="text-ajax-black/70 dark:text-ajax-white/70 font-medium">{formatTime(booking.time)}</span>
                                    <span className="text-ajax-black/50 dark:text-ajax-white/50">|</span>
                                    <span className="text-ajax-black/55 dark:text-ajax-white/55">{formatDate(booking.date)}</span>
                                  </div>

                                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ajax-black/55 dark:text-ajax-white/55">
                                    {booking.client_name && (
                                      <div className="flex items-center gap-1.5">
                                        <SolarIcon name="user" className="h-3.5 w-3.5" />
                                        <span>{booking.client_name}</span>
                                      </div>
                                    )}
                                    {booking.client_email && (
                                      <div className="flex items-center gap-1.5">
                                        <SolarIcon name="mail" className="h-3.5 w-3.5" />
                                        <span className="truncate max-w-[180px]">{booking.client_email}</span>
                                      </div>
                                    )}
                                    {booking.client_phone && (
                                      <div className="flex items-center gap-1.5">
                                        <SolarIcon name="phone" className="h-3.5 w-3.5" />
                                        <span>{booking.client_phone}</span>
                                      </div>
                                    )}
                                    {booking.client_company && (
                                      <div className="flex items-center gap-1.5">
                                        <SolarIcon name="building" className="h-3.5 w-3.5" />
                                        <span>{booking.client_company}</span>
                                      </div>
                                    )}
                                    {booking.guests && Array.isArray(booking.guests) && booking.guests.length > 0 && (
                                      <div className="flex items-center gap-1.5">
                                        <Users className="h-3.5 w-3.5" />
                                        <span>{booking.guests.length} {t('bookings.guests', 'convidado(s)')}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Actions */}
                                {!past && booking.status !== 'cancelled' && (
                                  <div className="flex gap-2 sm:flex-col">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="flex-1 sm:flex-none rounded-none bg-white dark:bg-ajax-black border-ajax-black/15 dark:border-white/15 hover:border-ajax-purple hover:shadow-hard-purple-sm transition-all"
                                      onClick={() => {
                                        setSelectedBooking(booking);
                                        setRescheduleDialogOpen(true);
                                      }}
                                    >
                                      <SolarIcon name="refresh-cw" className="h-4 w-4 mr-1.5" />
                                      {t('bookings.reschedule', 'Reagendar')}
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="flex-1 sm:flex-none rounded-none bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20"
                                      onClick={() => {
                                        setSelectedBooking(booking);
                                        setCancelDialogOpen(true);
                                      }}
                                    >
                                      <SolarIcon name="x" className="h-4 w-4 mr-1.5" />
                                      {t('bookings.cancel', 'Cancelar')}
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reschedule Dialog */}
      <Dialog open={rescheduleDialogOpen} onOpenChange={(open) => {
        setRescheduleDialogOpen(open);
        if (!open) {
          setSelectedBooking(null);
          resetBookingState();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-hidden flex flex-col rounded-none bg-white dark:bg-ajax-black border-ajax-black/15 dark:border-white/15 p-0">
          <DialogHeader className="p-6 pb-4 border-b border-ajax-black/15 dark:border-white/15">
            <DialogTitle className="flex items-center gap-3 text-xl text-ajax-black dark:text-ajax-white">
              <div className="w-10 h-10 rounded-none bg-ajax-purple flex items-center justify-center">
                <SolarIcon name="refresh-cw" className="h-5 w-5 text-ajax-white" />
              </div>
              {t('bookings.rescheduleTitle', 'Reagendar Agendamento')}
            </DialogTitle>
            {selectedBooking && (
              <div className="mt-3 p-3 rounded-none bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 flex items-center gap-3">
                <div className="w-12 h-12 rounded-none bg-ajax-purple/10 dark:bg-ajax-purple/20 flex flex-col items-center justify-center">
                  <span className="text-sm font-bold text-ajax-purple">{new Date(selectedBooking.date).getDate()}</span>
                  <span className="text-[10px] text-ajax-purple/70">{new Date(selectedBooking.date).toLocaleDateString('pt-BR', { month: 'short' })}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-ajax-black dark:text-ajax-white">{t('bookings.currentSchedule', 'Agendamento atual')}</p>
                  <p className="text-xs text-ajax-black/55 dark:text-ajax-white/55">{formatDate(selectedBooking.date)} às {formatTime(selectedBooking.time)}</p>
                </div>
                <SolarIcon name="chevron-right" className="h-5 w-5 text-ajax-black/50 dark:text-ajax-white/50 ml-auto" />
              </div>
            )}
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-6">
            <p className="text-sm text-ajax-black/55 dark:text-ajax-white/55 mb-4">{t('bookings.selectNewDateTime', 'Selecione a nova data e horário:')}</p>
            <DateTimeStep
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedTimezone={selectedTimezone}
              timeFormat={timeFormat}
              onDateSelect={setSelectedDate}
              onTimeSelect={setSelectedTime}
              onTimezoneChange={setSelectedTimezone}
              onTimeFormatChange={setTimeFormat}
              onAdvance={() => {}}
            />
          </div>

          <div className="p-6 pt-4 border-t border-ajax-black/15 dark:border-white/15 flex gap-3">
            <Button
              variant="outline"
              className="flex-1 rounded-none bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 hover:bg-ajax-surface dark:hover:bg-ajax-depth"
              onClick={() => {
                setRescheduleDialogOpen(false);
                setSelectedBooking(null);
                resetBookingState();
              }}
            >
              {t('bookings.cancel', 'Cancelar')}
            </Button>
            <Button
              onClick={handleReschedule}
              disabled={!selectedDate || !selectedTime || isProcessing}
              className="flex-1 rounded-none bg-ajax-purple hover:bg-ajax-purple/90 text-ajax-white hover:shadow-hard-purple-sm transition-all"
            >
              {isProcessing ? (
                <>
                  <SolarIcon name="loader-2" className="h-4 w-4 mr-2 animate-spin" />
                  {t('bookings.processing', 'Processando...')}
                </>
              ) : (
                <>
                  <SolarIcon name="refresh-cw" className="h-4 w-4 mr-2" />
                  {t('bookings.confirmReschedule', 'Confirmar')}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cancel Dialog */}
      <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <AlertDialogContent className="rounded-none bg-white dark:bg-ajax-black border-ajax-black/15 dark:border-white/15">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-3 text-ajax-black dark:text-ajax-white">
              <div className="w-10 h-10 rounded-none bg-red-100 dark:bg-red-500/20 flex items-center justify-center">
                <SolarIcon name="x" className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              {t('bookings.cancelBookingTitle', 'Cancelar Agendamento?')}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-ajax-black/55 dark:text-ajax-white/55">
              {t('bookings.cancelBookingDescription', 'Tem certeza que deseja cancelar este agendamento? Esta ação não pode ser desfeita.')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel disabled={isProcessing} className="rounded-none bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black/70 dark:text-ajax-white/70 hover:bg-ajax-surface dark:hover:bg-ajax-depth">
              {t('bookings.no', 'Não, manter')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleCancel} disabled={isProcessing} className="rounded-none bg-red-600 hover:bg-red-700 text-white">
              {isProcessing ? (
                <>
                  <SolarIcon name="loader-2" className="h-4 w-4 mr-2 animate-spin" />
                  {t('bookings.cancelling', 'Cancelando...')}
                </>
              ) : (
                t('bookings.yesCancel', 'Sim, cancelar')
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
