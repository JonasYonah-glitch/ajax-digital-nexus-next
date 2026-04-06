'use client';


import React, { useState } from 'react';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { GuestManager, Guest } from './GuestManager';
import { useLanguage } from '@/contexts/LanguageContext';

interface Country {
  code: string;
  name: string;
  flag: string;
}

const countries: Country[] = [
  { code: '+55', name: 'Brasil', flag: '🇧🇷' },
  { code: '+1', name: 'Estados Unidos', flag: '🇺🇸' },
  { code: '+1', name: 'Canadá', flag: '🇨🇦' },
  { code: '+44', name: 'Reino Unido', flag: '🇬🇧' },
  { code: '+33', name: 'França', flag: '🇫🇷' },
  { code: '+49', name: 'Alemanha', flag: '🇩🇪' },
  { code: '+39', name: 'Itália', flag: '🇮🇹' },
  { code: '+34', name: 'Espanha', flag: '🇪🇸' },
  { code: '+31', name: 'Países Baixos', flag: '🇳🇱' },
  { code: '+41', name: 'Suíça', flag: '🇨🇭' },
  { code: '+43', name: 'Áustria', flag: '🇦🇹' },
  { code: '+32', name: 'Bélgica', flag: '🇧🇪' },
  { code: '+45', name: 'Dinamarca', flag: '🇩🇰' },
  { code: '+46', name: 'Suécia', flag: '🇸🇪' },
  { code: '+47', name: 'Noruega', flag: '🇳🇴' },
  { code: '+358', name: 'Finlândia', flag: '🇫🇮' },
  { code: '+351', name: 'Portugal', flag: '🇵🇹' },
  { code: '+7', name: 'Rússia', flag: '🇷🇺' },
  { code: '+48', name: 'Polônia', flag: '🇵🇱' },
  { code: '+420', name: 'República Tcheca', flag: '🇨🇿' },
  { code: '+36', name: 'Hungria', flag: '🇭🇺' },
  { code: '+30', name: 'Grécia', flag: '🇬🇷' },
  { code: '+90', name: 'Turquia', flag: '🇹🇷' },
  { code: '+81', name: 'Japão', flag: '🇯🇵' },
  { code: '+82', name: 'Coreia do Sul', flag: '🇰🇷' },
  { code: '+86', name: 'China', flag: '🇨🇳' },
  { code: '+91', name: 'Índia', flag: '🇮🇳' },
  { code: '+61', name: 'Austrália', flag: '🇦🇺' },
  { code: '+64', name: 'Nova Zelândia', flag: '🇳🇿' },
  { code: '+27', name: 'África do Sul', flag: '🇿🇦' },
  { code: '+52', name: 'México', flag: '🇲🇽' },
  { code: '+54', name: 'Argentina', flag: '🇦🇷' },
  { code: '+56', name: 'Chile', flag: '🇨🇱' },
  { code: '+57', name: 'Colômbia', flag: '🇨🇴' },
  { code: '+51', name: 'Peru', flag: '🇵🇪' },
  { code: '+58', name: 'Venezuela', flag: '🇻🇪' },
  { code: '+593', name: 'Equador', flag: '🇪🇨' },
  { code: '+595', name: 'Paraguai', flag: '🇵🇾' },
  { code: '+598', name: 'Uruguai', flag: '🇺🇾' },
  { code: '+591', name: 'Bolívia', flag: '🇧🇴' },
  { code: '+20', name: 'Egito', flag: '🇪🇬' },
  { code: '+971', name: 'Emirados Árabes', flag: '🇦🇪' },
  { code: '+966', name: 'Arábia Saudita', flag: '🇸🇦' },
  { code: '+65', name: 'Singapura', flag: '🇸🇬' },
  { code: '+60', name: 'Malásia', flag: '🇲🇾' },
  { code: '+66', name: 'Tailândia', flag: '🇹🇭' },
  { code: '+62', name: 'Indonésia', flag: '🇮🇩' },
  { code: '+84', name: 'Vietnã', flag: '🇻🇳' },
  { code: '+63', name: 'Filipinas', flag: '🇵🇭' },
  { code: '+234', name: 'Nigéria', flag: '🇳🇬' },
  { code: '+254', name: 'Quênia', flag: '🇰🇪' },
  { code: '+212', name: 'Marrocos', flag: '🇲🇦' }
];

interface CountryCodeSelectorProps {
  selectedCode: string;
  onCodeChange: (code: string) => void;
}

export function CountryCodeSelector({ selectedCode, onCodeChange }: CountryCodeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();

  const selectedCountry = countries.find(country => country.code === selectedCode) || countries[0];
  
  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.includes(searchTerm)
  );

  const handleSelect = (code: string) => {
    onCodeChange(code);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative w-full">
      <Button
        type="button"
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-10 px-3 justify-between font-normal"
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-lg">{selectedCountry.flag}</span>
          <span className="font-mono text-sm">{selectedCountry.code}</span>
          <span className="text-sm truncate">{selectedCountry.name}</span>
        </div>
        <SolarIcon name="chevron-down" className="h-4 w-4 opacity-50 flex-shrink-0" />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-popover border border-border shadow-lg max-h-[300px] overflow-hidden">
          <div className="p-3 border-b border-border">
            <div className="relative">
              <SolarIcon name="search" className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t('booking.searchCountry', 'Buscar país ou código...')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-9 py-2 text-sm h-9"
              />
              {searchTerm && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
                >
                  <SolarIcon name="x" className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          <div className="max-h-[240px] overflow-y-auto">
            {filteredCountries.map((country, index) => (
              <Button
                key={`${country.code}-${country.name}-${index}`}
                type="button"
                variant="ghost"
                onClick={() => handleSelect(country.code)}
                className="w-full px-3 py-3 text-left hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground justify-start h-auto"
              >
                <div className="flex items-center gap-3 w-full">
                  <span className="text-lg flex-shrink-0">{country.flag}</span>
                  <span className="font-mono text-sm flex-shrink-0 min-w-[50px]">{country.code}</span>
                  <span className="text-sm truncate flex-1">{country.name}</span>
                </div>
              </Button>
            ))}
            {filteredCountries.length === 0 && (
              <div className="p-4 text-center text-muted-foreground text-sm">
                {t('booking.noCountryFound', 'Nenhum país encontrado')}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface FormData {
  name: string;
  email: string;
  company: string;
  description: string;
  challenge: string;
  context: string;
  decisionMaker: string;
  countryCode: string;
  phone: string;
}

interface BookingFormProps {
  formData: FormData;
  onFormDataChange: (data: FormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
  isSubmitting: boolean;
  onPhoneChange?: (value: string) => void;
  onCountryCodeChange?: (code: string) => void;
  maxPhoneLength?: number;
  guests?: Guest[];
  onGuestsChange?: (guests: Guest[]) => void;
}

export function BookingForm({ 
  formData, 
  onFormDataChange, 
  onSubmit, 
  onBack, 
  isSubmitting,
  onPhoneChange,
  onCountryCodeChange,
  maxPhoneLength = 20,
  guests = [],
  onGuestsChange
}: BookingFormProps) {
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const { t } = useLanguage();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (name === 'phone' && onPhoneChange) {
      onPhoneChange(value);
    } else {
      onFormDataChange({ ...formData, [name]: value });
    }
  };

  const handleCountryCodeChange = (code: string) => {
    if (onCountryCodeChange) {
      onCountryCodeChange(code);
    } else {
      onFormDataChange({ ...formData, countryCode: code, phone: '' });
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t('booking.nameRequired', 'Nome é obrigatório');
    } else if (formData.name.length < 2) {
      newErrors.name = t('booking.nameMinLength', 'Nome deve ter pelo menos 2 caracteres');
    } else if (formData.name.length > 100) {
      newErrors.name = t('booking.nameMaxLength', 'Nome deve ter no máximo 100 caracteres');
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t('booking.emailRequired', 'Email é obrigatório');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('booking.emailInvalid', 'Email inválido');
    } else if (formData.email.length > 150) {
      newErrors.email = t('booking.emailMaxLength', 'Email deve ter no máximo 150 caracteres');
    }
    
    if (!formData.company.trim()) {
      newErrors.company = t('booking.companyRequired', 'Nome da empresa é obrigatório');
    } else if (formData.company.length < 2) {
      newErrors.company = t('booking.companyMinLength', 'Nome da empresa deve ter pelo menos 2 caracteres');
    } else if (formData.company.length > 200) {
      newErrors.company = t('booking.companyMaxLength', 'Nome da empresa deve ter no máximo 200 caracteres');
    }
    
    if (!formData.description.trim()) {
      newErrors.description = t('booking.descriptionRequired', 'Descrição do negócio é obrigatória');
    } else if (formData.description.length < 10) {
      newErrors.description = t('booking.descriptionMinLength', 'Descrição deve ter pelo menos 10 caracteres');
    } else if (formData.description.length > 500) {
      newErrors.description = t('booking.descriptionMaxLength', 'Descrição deve ter no máximo 500 caracteres');
    }

    if (!formData.challenge.trim()) {
      newErrors.challenge = t('booking.challengeRequired', 'Descrever seu desafio é obrigatório');
    } else if (formData.challenge.length < 10) {
      newErrors.challenge = t('booking.challengeMinLength', 'Descrição do desafio deve ter pelo menos 10 caracteres');
    } else if (formData.challenge.length > 500) {
      newErrors.challenge = t('booking.challengeMaxLength', 'Descrição do desafio deve ter no máximo 500 caracteres');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(e);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-card dark:bg-slate-800/60 shadow-xl p-6 sm:p-8 border border-border/60">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-foreground p-2 -ml-2"
        >
          <SolarIcon name="arrow-left" className="w-4 h-4 mr-2" />
          <span className="text-sm sm:text-base">{t('client.back', 'Voltar')}</span>
        </Button>
        
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
          {t('booking.yourData', 'Seus dados')}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                {t('contact.name', 'Nome')} *
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('booking.fullNamePlaceholder', 'Seu nome completo')}
                maxLength={100}
                required
                className={`${errors.name ? 'border-red-500 focus:border-red-500' : ''} h-10`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                {t('contact.email', 'Email')} *
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('booking.emailPlaceholder', 'seu.email@empresa.com')}
                maxLength={150}
                required
                className={`${errors.email ? 'border-red-500 focus:border-red-500' : ''} h-10`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="company" className="text-sm font-medium">
              {t('booking.companyName', 'Nome da empresa')} *
            </Label>
            <Input
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder={t('booking.companyPlaceholder', 'Nome da sua empresa')}
              maxLength={200}
              required
              className={`${errors.company ? 'border-red-500 focus:border-red-500' : ''} h-10`}
            />
            {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              {t('booking.businessDescription', 'Descreva o que sua empresa faz')} *
            </Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder={t('booking.businessPlaceholder', 'Descreva brevemente o que sua empresa faz, seus principais produtos ou serviços...')}
              maxLength={500}
              rows={3}
              required
              className={`${errors.description ? 'border-red-500 focus:border-red-500' : ''} resize-none`}
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            <p className="text-xs text-muted-foreground">{formData.description.length}/500 {t('booking.characters', 'caracteres')}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="challenge" className="text-sm font-medium">
              {t('booking.challengeLabel', 'Qual o principal desafio ou problema que você quer resolver?')} *
            </Label>
            <Textarea
              id="challenge"
              name="challenge"
              value={formData.challenge}
              onChange={handleChange}
              placeholder={t('booking.challengePlaceholder', 'Descreva o problema ou desafio que sua empresa enfrenta e que você gostaria de resolver com nossa ajuda...')}
              maxLength={500}
              rows={3}
              required
              className={`${errors.challenge ? 'border-red-500 focus:border-red-500' : ''} resize-none`}
            />
            {errors.challenge && <p className="text-red-500 text-sm mt-1">{errors.challenge}</p>}
            <p className="text-xs text-muted-foreground">{formData.challenge.length}/500 {t('booking.characters', 'caracteres')}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">
              {t('booking.contactPhone', 'Telefone para contato')}
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              <div className="sm:col-span-2">
                <CountryCodeSelector
                  selectedCode={formData.countryCode}
                  onCodeChange={handleCountryCodeChange}
                />
              </div>
              
              <div className="sm:col-span-3">
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t('booking.phonePlaceholder', 'Número do telefone')}
                  maxLength={maxPhoneLength}
                  className="h-10"
                />
              </div>
            </div>
          </div>

          {/* Campo de Convidados */}
          {onGuestsChange && (
            <GuestManager
              guests={guests}
              onGuestsChange={onGuestsChange}
              maxGuests={5}
            />
          )}
          
          <Button 
            type="submit" 
            className="w-full h-12 text-base font-medium mt-8" 
            disabled={isSubmitting}
          >
            {isSubmitting ? t('booking.scheduling', 'Agendando...') : t('booking.scheduleButton', 'Agendar reunião')}
          </Button>
        </form>
      </div>
    </div>
  );
}
