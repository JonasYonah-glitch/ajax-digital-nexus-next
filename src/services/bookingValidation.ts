
export const bookingValidation = {
  // Lista completa de horários disponíveis
  getAllTimeSlots(): string[] {
    return [
      "09:00", "09:30", "10:00", "10:30", // Matutino
      "14:00", "14:30", "15:00", "15:30"  // Vespertino
    ];
  },

  // Verificar se um horário está bloqueado (status 'blocked')
  getBlockedTimes(existingBookings: Array<{ time: string; status: string }> | null): string[] {
    if (!existingBookings) return [];
    
    // Se o backend só retorna bloqueados, mapeie o tempo e remova os segundos.
    return existingBookings.map(booking => {
 return booking.time.substring(0, 5); // Pega apenas "HH:mm"
 });
  },

  // Calcular horários disponíveis (somente horários sem agendamento ou com status 'release')
  getAvailableSlots(existingBookings: Array<{ time: string; status: string }> | null): string[] {
    const allTimeSlots = this.getAllTimeSlots();
    
    if (!existingBookings || existingBookings.length === 0) {
      return allTimeSlots;
    }
    
    // Obter horários bloqueados
    // Criar um conjunto de horários bloqueados para lookup rápido
    // Se existingBookings JÁ SÃO os bloqueados, mapeamos o tempo e removemos os segundos.
    const blockedTimesSet = new Set(existingBookings.map(booking => booking.time.substring(0, 5)));

    // Filtrar horários disponíveis (remover os bloqueados)
    return allTimeSlots.filter(time => !blockedTimesSet.has(time));
  },

  // Verificar se um horário específico está bloqueado
  isTimeBlocked(existingBookings: Array<{ id: string; status: string }> | null): boolean {
    if (!existingBookings || existingBookings.length === 0) return false;
    
    // Se existe qualquer agendamento com status 'blocked', o horário está indisponível
    return existingBookings.some(booking => booking.status === 'blocked');
  }
};
