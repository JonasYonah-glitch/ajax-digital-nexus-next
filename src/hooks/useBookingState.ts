'use client';


import { useState } from 'react';
import { Guest } from '@/components/booking/GuestManager';
import { allCountryCodes } from '@/data/countryCodes';
import { allTimezones } from '@/data/timezones';
import type { FormData, BookingData, CurrentStep } from '@/types/booking';

export const useBookingState = () => {
  const defaultCountry = allCountryCodes.find(c => c.countryKey === 'BR') || allCountryCodes[0];
  const initialBrowserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const defaultTimezone = allTimezones.find(tz => tz.value === initialBrowserTimezone) 
                          ? initialBrowserTimezone 
                          : 'America/Sao_Paulo';

  const [currentStep, setCurrentStep] = useState<CurrentStep>('datetime');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedTimezone, setSelectedTimezone] = useState<string>(defaultTimezone);
  const [timeFormat, setTimeFormat] = useState<'12h' | '24h'>('24h');
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    description: '',
    challenge: '',
    context: '',
    decisionMaker: '',
    countryCode: defaultCountry.code,
    phone: '',
  });

  const resetBookingState = () => {
    setCurrentStep('datetime');
    setSelectedDate(null);
    setSelectedTime('');
    setFormData({
      name: '',
      email: '',
      company: '',
      description: '',
      challenge: '',
      context: '',
      decisionMaker: '',
      countryCode: defaultCountry.code,
      phone: '',
    });
    setGuests([]);
    setBookingData(null);
  };

  return {
    // State
    currentStep,
    selectedDate,
    selectedTime,
    selectedTimezone,
    timeFormat,
    bookingData,
    guests,
    formData,
    defaultCountry,
    
    // Setters
    setCurrentStep,
    setSelectedDate,
    setSelectedTime,
    setSelectedTimezone,
    setTimeFormat,
    setBookingData,
    setGuests,
    setFormData,
    
    // Actions
    resetBookingState,
  };
};
