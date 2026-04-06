'use client';


import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { bookingApi, type BookingFormData, type Booking } from '@/services/bookingApi';
import { bookingValidation } from '@/services/bookingValidation';

export { type Booking, type BookingFormData } from '@/services/bookingApi';

export const useBookings = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const { toast } = useToast();

  const fetchAvailableSlots = useCallback(async (date: string): Promise<string[]> => {
    try {
      setIsLoading(true);
      
      const existingBookings = await bookingApi.fetchExistingBookings(date);
      const slots = bookingValidation.getAvailableSlots(existingBookings);

      setAvailableSlots(slots);
      return slots;
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Erro ao verificar disponibilidade",
        variant: "destructive",
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const createBooking = useCallback(async (bookingData: BookingFormData, userId?: string): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Verificar disponibilidade do horário antes de agendar
      const existingBookings = await bookingApi.checkTimeAvailability(
        bookingData.date, 
        bookingData.time
      );

      const isTimeBlocked = bookingValidation.isTimeBlocked(existingBookings);

      if (isTimeBlocked) {
        toast({
          title: "Horário Indisponível",
          description: "Este horário já foi agendado. Escolha outro horário.",
          variant: "destructive",
        });
        return false;
      }

      // Criar agendamento (status será 'pending' por padrão)
      const newBooking = await bookingApi.createBooking(bookingData, userId);

      // Atualização imediata: remover o horário da lista local
      setAvailableSlots(prevSlots => 
        prevSlots.filter(slot => slot !== bookingData.time)
      );

      // Buscar novamente do banco para garantir consistência após um delay
      setTimeout(() => {
        fetchAvailableSlots(bookingData.date);
      }, 1000);

      toast({
        title: "Agendamento Confirmado!",
        description: `Reunião agendada para ${bookingData.date} às ${bookingData.time}`,
      });

      return true;
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Erro inesperado. Tente novamente.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [toast, fetchAvailableSlots]);

  return {
    isLoading,
    availableSlots,
    fetchAvailableSlots,
    createBooking,
  };
};
