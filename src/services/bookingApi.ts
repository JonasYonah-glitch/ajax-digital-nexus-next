
import { supabase } from '@/integrations/supabase/client';
import { Guest } from '@/components/booking/GuestManager';

export interface BookingFormData {
  date: string;
  time: string;
  timezone?: string;
  client_name: string;
  client_email: string;
  client_phone?: string;
  client_company?: string;
  description?: string;
  challenge?: string;
  guests?: Guest[];
}

export interface Booking {
  id: string;
  date: string;
  time: string;
  status: 'blocked' | 'available' | 'release' | 'pending' | 'confirmed' | 'cancelled';
  client_name?: string;
  client_email?: string;
  client_phone?: string;
  client_company?: string;
  guests?: Guest[];
  created_at: string;
  updated_at: string;
}

// Webhook URL para integração com n8n (Google Calendar)
const N8N_BASE_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_BASE_URL || 'https://n8n-hook.ajax.dev.br/webhook';
const N8N_WEBHOOK_URL = `${N8N_BASE_URL}/agenda-ajax-site`;

// Função para enviar dados ao webhook n8n
async function sendToN8NWebhook(bookingData: any): Promise<boolean> {
  try {
    const webhookPayload = {
      event: 'booking.created',
      timestamp: new Date().toISOString(),
      booking: {
        id: bookingData.id,
        date: bookingData.date,
        time: bookingData.time,
        timezone: bookingData.timezone || 'America/Sao_Paulo',
        status: bookingData.status,
        client: {
          name: bookingData.client_name,
          email: bookingData.client_email,
          phone: bookingData.client_phone || null,
          company: bookingData.client_company || null,
        },
        description: bookingData.description || 'Reunião agendada via Ajax Hub',
        guests: bookingData.guests || [],
        created_at: bookingData.created_at,
      },
      // Dados formatados para Google Calendar
      calendar_event: {
        summary: `Reuniao - ${bookingData.client_name}${bookingData.client_company ? ` (${bookingData.client_company})` : ''}`,
        description: [
          `Cliente: ${bookingData.client_name}`,
          `Email: ${bookingData.client_email}`,
          bookingData.client_phone ? `Telefone: ${bookingData.client_phone}` : null,
          bookingData.client_company ? `Empresa: ${bookingData.client_company}` : null,
          '',
          bookingData.description ? `Sobre a empresa: ${bookingData.description}` : null,
          bookingData.challenge ? `Desafio/Problema: ${bookingData.challenge}` : null,
          bookingData.guests && bookingData.guests.length > 0 ? `Convidados: ${bookingData.guests.map((g: Guest) => `${g.name} (${g.email})`).join(', ')}` : null,
          '',
          'Agendado via Ajax Hub'
        ].filter(Boolean).join('\n'),
        start_date: bookingData.date,
        start_time: bookingData.time,
        timezone: bookingData.timezone || 'America/Sao_Paulo',
        duration_minutes: 30,
        attendees: [
          { email: bookingData.client_email, name: bookingData.client_name },
          ...(bookingData.guests || []).filter((g: Guest) => g.email).map((g: Guest) => ({ email: g.email, name: g.name }))
        ],
      }
    };

    // Token de autenticação do webhook (deve ser configurado no n8n)
    const webhookToken = process.env.NEXT_PUBLIC_N8N_WEBHOOK_TOKEN;
    
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        ...(webhookToken && { 'X-Webhook-Token': webhookToken }),
      },
      body: JSON.stringify(webhookPayload),
    });

    if (!response.ok) {
      return false;
    }

    return true;
  } catch (error) {
    return false;
  }
}

export const bookingApi = {
  async fetchExistingBookings(date: string): Promise<Array<{ time: string; status: string }> | null> {
    const { data: existingBookings, error } = await supabase
      .from('bookings')
      .select('time, status')
      .eq('date', date);

    if (error) {
      throw new Error('Erro ao verificar disponibilidade de horários');
    }

    return existingBookings;
  },

  async checkTimeAvailability(date: string, time: string): Promise<Array<{ id: string; status: string }> | null> {
    const { data: existingBookings, error } = await supabase
      .from('bookings')
      .select('id, status')
      .eq('date', date)
      .eq('time', time);

    if (error) {
      throw new Error('Erro ao verificar disponibilidade do horário');
    }

    return existingBookings;
  },

  async createBooking(bookingData: BookingFormData, userId?: string) {
    // Preparar dados dos convidados
    const validGuests = (bookingData.guests || []).filter(guest =>
      guest.name.trim() !== '' || guest.email.trim() !== ''
    );

    // Payload estruturado para envio direto ao Supabase
    const payload: any = {
      date: bookingData.date,
      time: bookingData.time,
      status: 'pending',
      client_name: bookingData.client_name,
      client_email: bookingData.client_email,
      client_phone: bookingData.client_phone || null,
      client_company: bookingData.client_company || null,
      description: bookingData.description || null,
      challenge: bookingData.challenge || null,
      timezone: bookingData.timezone || 'America/Sao_Paulo',
      guests: validGuests.length > 0 ? (validGuests as any) : []
    };

    // Adicionar user_id se o usuário estiver logado
    if (userId) {
      payload.user_id = userId;
    }

    // Inserir dados direto na tabela bookings
    const { data: insertedBooking, error } = await supabase
      .from('bookings')
      .insert(payload)
      .select()
      .single();

    if (error) {
      throw new Error(`Erro ao criar agendamento: ${error.message}`);
    }

    // Disparar webhook para n8n (integração com Google Calendar)
    const webhookData = {
      ...insertedBooking,
      timezone: bookingData.timezone,
      description: bookingData.description,
      challenge: bookingData.challenge,
    };

    // Enviar webhook de forma assíncrona (não bloqueia o fluxo principal)
    sendToN8NWebhook(webhookData);

    return insertedBooking;
  }
};
