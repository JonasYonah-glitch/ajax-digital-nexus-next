import { supabase } from '@/integrations/supabase/client';
import { BookingFormData } from './bookingApi';

export interface ClienteBooking {
  id: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'rescheduled' | 'blocked' | 'available';
  client_name: string | null;
  client_email: string | null;
  client_phone: string | null;
  client_company: string | null;
  guests: any[] | null;
  created_at: string;
  updated_at: string;
  user_id: string | null;
}

export const clienteBookingsApi = {
  /**
   * Busca todos os agendamentos do usuário logado
   */
  async fetchUserBookings(userId: string, email?: string): Promise<ClienteBooking[]> {
    try {
      // Buscar por user_id primeiro, depois por email se não encontrar
      let query = supabase
        .from('bookings')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false })
        .order('time', { ascending: false });

      const { data: bookingsByUserId, error: errorUserId } = await query;

      // Se não encontrar por user_id e temos email, buscar por email
      if ((!bookingsByUserId || bookingsByUserId.length === 0) && email) {
        const { data: bookingsByEmail, error: errorEmail } = await supabase
          .from('bookings')
          .select('*')
          .eq('client_email', email)
          .order('date', { ascending: false })
          .order('time', { ascending: false });

        if (errorEmail) {
          throw new Error('Erro ao buscar agendamentos');
        }

        return bookingsByEmail || [];
      }

      if (errorUserId) {
        throw new Error('Erro ao buscar agendamentos');
      }

      return bookingsByUserId || [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Busca um agendamento específico por ID
   */
  async fetchBookingById(bookingId: string): Promise<ClienteBooking | null> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('id', bookingId)
        .single();

      if (error) {
        throw new Error('Erro ao buscar agendamento');
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Cancela um agendamento
   */
  async cancelBooking(bookingId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ 
          status: 'cancelled',
          updated_at: new Date().toISOString()
        })
        .eq('id', bookingId);

      if (error) {
        throw new Error('Erro ao cancelar agendamento');
      }
    } catch (error) {
      throw error;
    }
  },

  /**
   * Reagenda um agendamento (cancela o antigo e cria um novo)
   */
  async rescheduleBooking(
    bookingId: string, 
    newDate: string, 
    newTime: string,
    userId?: string
  ): Promise<ClienteBooking> {
    try {
      // Buscar o agendamento atual
      const currentBooking = await this.fetchBookingById(bookingId);
      
      if (!currentBooking) {
        throw new Error('Agendamento não encontrado');
      }

      // Verificar disponibilidade do novo horário
      const { data: existingBookings } = await supabase
        .from('bookings')
        .select('id, status')
        .eq('date', newDate)
        .eq('time', newTime);

      const isTimeBlocked = existingBookings?.some(
        booking => booking.status === 'blocked' || 
                   booking.status === 'confirmed' || 
                   booking.status === 'pending'
      );

      if (isTimeBlocked) {
        throw new Error('Este horário já está ocupado. Escolha outro horário.');
      }

      // Cancelar o agendamento antigo
      await this.cancelBooking(bookingId);

      // Criar novo agendamento
      const newBookingData: BookingFormData = {
        date: newDate,
        time: newTime,
        client_name: currentBooking.client_name || '',
        client_email: currentBooking.client_email || '',
        client_phone: currentBooking.client_phone || undefined,
        client_company: currentBooking.client_company || undefined,
        guests: currentBooking.guests || []
      };

      const { data: newBooking, error: createError } = await supabase
        .from('bookings')
        .insert({
          ...newBookingData,
          status: 'pending',
          user_id: userId || currentBooking.user_id
        })
        .select()
        .single();

      if (createError) {
        throw new Error('Erro ao reagendar');
      }

      return newBooking;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Filtra agendamentos por status
   */
  filterByStatus(bookings: ClienteBooking[], status: string): ClienteBooking[] {
    if (!status || status === 'all') {
      return bookings;
    }
    return bookings.filter(booking => booking.status === status);
  },

  /**
   * Filtra agendamentos por data
   */
  filterByDateRange(
    bookings: ClienteBooking[], 
    startDate?: string, 
    endDate?: string
  ): ClienteBooking[] {
    if (!startDate && !endDate) {
      return bookings;
    }

    return bookings.filter(booking => {
      const bookingDate = new Date(booking.date);
      
      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        return bookingDate >= start && bookingDate <= end;
      }
      
      if (startDate) {
        const start = new Date(startDate);
        return bookingDate >= start;
      }
      
      if (endDate) {
        const end = new Date(endDate);
        return bookingDate <= end;
      }

      return true;
    });
  }
};


