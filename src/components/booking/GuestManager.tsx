'use client';


import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';

export interface Guest {
  name: string;
  email: string;
}

interface GuestManagerProps {
  guests: Guest[];
  onGuestsChange: (guests: Guest[]) => void;
  maxGuests?: number;
}

export function GuestManager({ guests, onGuestsChange, maxGuests = 5 }: GuestManagerProps) {
  const { t } = useLanguage();
  const [errors, setErrors] = useState<{[key: number]: {name?: string; email?: string}}>({});

  const addGuest = () => {
    if (guests.length < maxGuests) {
      onGuestsChange([...guests, { name: '', email: '' }]);
    }
  };

  const removeGuest = (index: number) => {
    const newGuests = guests.filter((_, i) => i !== index);
    onGuestsChange(newGuests);
    
    // Remove erros do convidado removido
    const newErrors = { ...errors };
    delete newErrors[index];
    setErrors(newErrors);
  };

  const updateGuest = (index: number, field: keyof Guest, value: string) => {
    const newGuests = [...guests];
    newGuests[index] = { ...newGuests[index], [field]: value };
    onGuestsChange(newGuests);

    // Limpa erro quando o usuário começa a digitar
    if (errors[index]?.[field]) {
      setErrors(prev => ({
        ...prev,
        [index]: { ...prev[index], [field]: undefined }
      }));
    }
  };

  const validateGuest = (guest: Guest, index: number) => {
    const guestErrors: {name?: string; email?: string} = {};
    
    if (guest.name && guest.name.length < 2) {
      guestErrors.name = t('booking.guest.nameError', 'Nome deve ter pelo menos 2 caracteres');
    }
    
    if (guest.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email)) {
      guestErrors.email = t('booking.guest.emailError', 'Email inválido');
    }

    if (Object.keys(guestErrors).length > 0) {
      setErrors(prev => ({ ...prev, [index]: guestErrors }));
      return false;
    }
    
    return true;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">
          {t('booking.guests', 'Convidados')} ({guests.length}/{maxGuests})
        </Label>
        {guests.length < maxGuests && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addGuest}
            className="flex items-center gap-2"
          >
            <SolarIcon name="user-plus" className="h-4 w-4" />
            {t('booking.addGuest', 'Adicionar')}
          </Button>
        )}
      </div>

      {guests.length > 0 && (
        <div className="space-y-3">
          {guests.map((guest, index) => (
            <div key={index} className="p-4 border border-border rounded-lg bg-card/50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">
                  {t('booking.guest.title', 'Convidado')} {index + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeGuest(index)}
                  className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                >
                  <SolarIcon name="x" className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor={`guest-name-${index}`} className="text-xs">
                    {t('booking.guest.name', 'Nome')}
                  </Label>
                  <Input
                    id={`guest-name-${index}`}
                    value={guest.name}
                    onChange={(e) => updateGuest(index, 'name', e.target.value)}
                    onBlur={() => validateGuest(guest, index)}
                    placeholder={t('booking.guest.namePlaceholder', 'Nome do convidado')}
                    className={`h-9 ${errors[index]?.name ? 'border-red-500' : ''}`}
                  />
                  {errors[index]?.name && (
                    <p className="text-red-500 text-xs">{errors[index]?.name}</p>
                  )}
                </div>
                
                <div className="space-y-1">
                  <Label htmlFor={`guest-email-${index}`} className="text-xs">
                    {t('booking.guest.email', 'Email')}
                  </Label>
                  <Input
                    id={`guest-email-${index}`}
                    type="email"
                    value={guest.email}
                    onChange={(e) => updateGuest(index, 'email', e.target.value)}
                    onBlur={() => validateGuest(guest, index)}
                    placeholder={t('booking.guest.emailPlaceholder', 'email@exemplo.com')}
                    className={`h-9 ${errors[index]?.email ? 'border-red-500' : ''}`}
                  />
                  {errors[index]?.email && (
                    <p className="text-red-500 text-xs">{errors[index]?.email}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        {t('booking.guest.description', 'Os convidados receberão uma cópia do convite da reunião.')}
      </p>
    </div>
  );
}
