'use client';

import React, { useEffect } from 'react';
import { DateTimeStep } from '@/components/booking/DateTimeStep';
import { FormStep } from '@/components/booking/FormStep';
import { SuccessStep } from '@/components/booking/SuccessStep';
import { AuthStep } from '@/components/booking/AuthStep';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBookings } from '@/hooks/useBookings';
import { useBookingState } from '@/hooks/useBookingState';
import { useAuth } from '@/hooks/useAuth';
import { applyPhoneMask, getMaxLength } from '@/utils/phoneUtils';
import { SEO } from '@/components/SEO';
import { PAGE_SEO } from '@/config/seo';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';
import { analytics } from '@/hooks/useAnalytics';

const Booking = () => {
  const { t } = useLanguage();
  const { createBooking, isLoading: isCreatingBooking } = useBookings();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const {
    currentStep,
    selectedDate,
    selectedTime,
    selectedTimezone,
    timeFormat,
    bookingData,
    guests,
    formData,
    setCurrentStep,
    setSelectedDate,
    setSelectedTime,
    setSelectedTimezone,
    setTimeFormat,
    setBookingData,
    setGuests,
    setFormData,
    resetBookingState,
  } = useBookingState();

  // Auto-fill form data when user is authenticated
  useEffect(() => {
    if (user && !formData.email) {
      const userName = user.user_metadata?.name || user.user_metadata?.full_name || '';
      const userEmail = user.email || '';
      setFormData(prev => ({
        ...prev,
        name: userName,
        email: userEmail,
      }));
    }
  }, [user, formData.email, setFormData]);

  const handlePhoneChange = (value: string) => {
    const maskedValue = applyPhoneMask(value, formData.countryCode);
    setFormData(prev => ({ ...prev, phone: maskedValue }));
  };

  const handleCountryCodeChange = (newCountryCode: string) => {
    setFormData(prev => ({
      ...prev,
      countryCode: newCountryCode,
      phone: ''
    }));
  };

  const handleDateTimeNext = () => {
    if (selectedDate && selectedTime) {
      analytics.bookingStep('datetime_selected', 1);
      // If user is already logged in, skip auth step
      if (user) {
        setCurrentStep('form');
        analytics.bookingStep('form_step', 2);
      } else {
        setCurrentStep('auth');
        analytics.bookingStep('auth_step', 2);
      }
    }
  };

  const handleAuthComplete = () => {
    analytics.authSuccess('booking_auth');
    setCurrentStep('form');
    analytics.bookingStep('form_step', 3);
  };

  const handleAuthSkip = () => {
    analytics.buttonClick('skip_auth', 'booking');
    setCurrentStep('form');
    analytics.bookingStep('form_step', 3);
  };
  
  const handleFormSubmit = async (e: React.FormEvent) => { 
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      toast({
        title: t('booking.error', 'Erro'),
        description: t('booking.dateTimeRequired', 'Data e horário são obrigatórios'),
        variant: "destructive",
      });
      return;
    }

    if (!formData.name || !formData.email) {
      toast({
        title: t('booking.error', 'Erro'),
        description: t('booking.nameEmailRequired', 'Nome e email são obrigatórios'),
        variant: "destructive",
      });
      return;
    }

    const dateString = selectedDate.toISOString().split('T')[0];
    const cleanPhone = formData.phone.replace(/\D/g, '');
    
    // Filtrar convidados válidos
    const validGuests = guests.filter(guest => 
      guest.name.trim() !== '' || guest.email.trim() !== ''
    );

    const bookingFormData = {
      date: dateString,
      time: selectedTime,
      timezone: selectedTimezone,
      client_name: formData.name,
      client_email: formData.email,
      client_phone: formData.countryCode + cleanPhone,
      client_company: formData.company,
      description: formData.description,
      challenge: formData.challenge,
      guests: validGuests
    };

    const success = await createBooking(bookingFormData, user?.id);
    
    if (success) {
      // Track booking completion
      analytics.bookingComplete('consultation');
      analytics.formSubmit('booking_form', true);

      setBookingData({
        date: dateString,
        time: selectedTime,
        timezone: selectedTimezone,
        client: {
          name: formData.name,
          email: formData.email,
          company: formData.company,
        },
        guests: validGuests.map(g => g.name),
      });

      setCurrentStep('success');
      analytics.bookingStep('success', 4);

      // A atualização dos horários disponíveis já é feita dentro do createBooking
      // Não precisamos chamar fetchAvailableSlots novamente aqui
    } else {
      analytics.formSubmit('booking_form', false);
    }
  };

  return (
    <>
      <SEO
        title={PAGE_SEO.booking.title}
        description={PAGE_SEO.booking.description}
        keywords={PAGE_SEO.booking.keywords}
        url={PAGE_SEO.booking.path}
      />
      <div className="min-h-screen custom-scrollbar bg-ajax-white dark:bg-ajax-black relative overflow-hidden">

      <main className="pt-6 sm:pt-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <PageBreadcrumbs className="mb-4" />
        {currentStep === 'datetime' && (
          <DateTimeStep
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            selectedTimezone={selectedTimezone}
            timeFormat={timeFormat}
            onDateSelect={setSelectedDate}
            onTimeSelect={setSelectedTime}
            onTimezoneChange={setSelectedTimezone}
            onTimeFormatChange={setTimeFormat}
            onAdvance={handleDateTimeNext}
          />
        )}

        {currentStep === 'auth' && (
          <AuthStep
            onAuthenticated={handleAuthComplete}
            onSkip={handleAuthSkip}
          />
        )}

        {currentStep === 'form' && (
          <FormStep
            formData={formData}
            guests={guests}
            isSubmitting={isCreatingBooking}
            maxPhoneLength={getMaxLength(formData.countryCode)}
            onFormDataChange={setFormData}
            onGuestsChange={setGuests}
            onPhoneChange={handlePhoneChange}
            onCountryCodeChange={handleCountryCodeChange}
            onSubmit={handleFormSubmit}
            onBack={() => setCurrentStep(user ? 'datetime' : 'auth')}
          />
        )}

        {currentStep === 'success' && bookingData && (
          <SuccessStep
            bookingData={bookingData}
            onNewBooking={resetBookingState}
          />
        )}
      </main>
      </div>
    </>
  );
};

export default Booking;
