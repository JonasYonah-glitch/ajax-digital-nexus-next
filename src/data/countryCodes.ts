
export interface CountryCode {
  code: string;
  countryKey: string;
  defaultName: string;
  flag: string;
}

export const allCountryCodes: CountryCode[] = [
  { code: '+55', countryKey: 'BR', defaultName: 'Brasil', flag: '🇧🇷' },
  { code: '+1', countryKey: 'US', defaultName: 'Estados Unidos', flag: '🇺🇸' },
  { code: '+44', countryKey: 'GB', defaultName: 'Reino Unido', flag: '🇬🇧' },
  { code: '+33', countryKey: 'FR', defaultName: 'França', flag: '🇫🇷' },
  { code: '+49', countryKey: 'DE', defaultName: 'Alemanha', flag: '🇩🇪' },
];
