'use client';


import { useState, useEffect } from 'react';
import { useBookings } from '@/hooks/useBookings';
import { useLanguage } from '@/contexts/LanguageContext';

interface ModernTimeSlotsProps {
  selectedDate: Date;
  selectedTime: string;
  onSelectTime: (time: string) => void;
  onAdvance: () => void;
  timeFormat: '12h' | '24h';
}

export function ModernTimeSlots({
  selectedDate,
  selectedTime,
  onSelectTime,
  onAdvance,
  timeFormat
}: ModernTimeSlotsProps) {
  const {
    fetchAvailableSlots,
    availableSlots,
    isLoading
  } = useBookings();
  
  const { t, language } = useLanguage();

  const formatTime = (time: string) => {
    if (timeFormat === "12h") {
      const [hours, minutes] = time.split(":").map(Number);
      const period = hours >= 12 ? "PM" : "AM";
      const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
    }
    return time;
  };

  const formatSelectedDate = (date: Date) => {
    const locale = language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';
    return date.toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  };

  // Buscar horários disponíveis quando a data mudar
  useEffect(() => {
    if (selectedDate) {
      const dateString = selectedDate.toISOString().split('T')[0];
      fetchAvailableSlots(dateString);
    }
  }, [selectedDate, fetchAvailableSlots]);

  // Verificar se um horário está disponível
  const isTimeSlotAvailable = (time: string) => {
    return availableSlots.includes(time);
  };

  // Todos os horários possíveis do sistema
  const allTimeSlots = ["09:00", "09:30", "10:00", "10:30",
  // Matutino
  "14:00", "14:30", "15:00", "15:30" // Vespertino
  ];

  return (
    <div className="mt-6">
      <h3 className="font-medium mb-4 text-ajax-black dark:text-ajax-white">
        {formatSelectedDate(selectedDate)}
      </h3>

      {isLoading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin h-8 w-8 border-b-2 border-ajax-purple"></div>
          <span className="ml-2 text-ajax-black/60 dark:text-ajax-white/50">
            {t('booking.timeslots.checking', 'Verificando disponibilidade...')}
          </span>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2 mb-6">
            {allTimeSlots.map(time => {
              const isAvailable = isTimeSlotAvailable(time);
              const isSelected = selectedTime === time;
              return (
                <button
                  key={time}
                  className={`p-3 border-2 rounded-md text-center transition-all relative ${
                    isSelected && isAvailable
                      ? "border-ajax-purple bg-ajax-purple text-white"
                      : isAvailable
                        ? "border-ajax-black/10 dark:border-white/10 hover:border-ajax-purple hover:bg-ajax-purple/5 dark:hover:bg-ajax-purple/10 text-ajax-black dark:text-ajax-white"
                        : "border-ajax-black/10 dark:border-white/10 bg-ajax-surface dark:bg-ajax-depth text-ajax-black/30 dark:text-ajax-white/30 cursor-not-allowed opacity-50"
                  }`}
                  onClick={() => isAvailable && onSelectTime(time)}
                  disabled={!isAvailable}
                  title={!isAvailable ? t('booking.timeslots.unavailable', 'Horário não disponível') : t('booking.timeslots.clickToSelect', 'Clique para selecionar')}
                >
                  {formatTime(time)}
                  {!isAvailable && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {availableSlots.length === 0 && !isLoading && (
            <div className="text-center py-4 text-ajax-black/55 dark:text-ajax-white/50">
              {t('booking.timeslots.noAvailable', 'Nenhum horário disponível para esta data.')}
              <br />
              <small className="text-xs opacity-75">
                {t('booking.timeslots.allOccupied', 'Todos os horários estão ocupados para esta data')}
              </small>
            </div>
          )}

          <button
            className={`w-full py-3 rounded-md font-semibold transition-colors ${
              selectedTime && isTimeSlotAvailable(selectedTime)
                ? "bg-ajax-purple text-white hover:bg-ajax-purple/90"
                : "bg-ajax-surface dark:bg-ajax-depth text-ajax-black/40 dark:text-ajax-white/40 cursor-not-allowed"
            }`}
            disabled={!selectedTime || !isTimeSlotAvailable(selectedTime)}
            onClick={onAdvance}
          >
            {selectedTime && isTimeSlotAvailable(selectedTime) 
              ? t('booking.timeslots.advance', 'Avançar') 
              : t('booking.timeslots.selectAvailable', 'Selecione um horário disponível')
            }
          </button>
        </>
      )}
    </div>
  );
}
