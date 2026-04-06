'use client';


import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/contexts/LanguageContext';

const languages = [
  { code: 'pt', label: 'Português', flag: '🇧🇷', short: 'BR' },
  { code: 'en', label: 'English', flag: '🇺🇸', short: 'EN' },
  { code: 'es', label: 'Español', flag: '🇪🇸', short: 'ES' },
];

interface LanguageSelectorProps {
  variant?: 'default' | 'transparent';
}

export function LanguageSelector({ variant = 'default' }: LanguageSelectorProps) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find(lang => lang.code === language);
  const isTransparent = variant === 'transparent';

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Selecionar idioma"
          className={`h-8 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
            isTransparent
              ? 'text-white hover:bg-white/20 hover:text-white'
              : 'text-ajax-black/70 dark:text-ajax-white/70 hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20 border border-ajax-black/10 dark:border-white/10'
          }`}
          title={currentLanguage?.label}
        >
          {currentLanguage?.short}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-ajax-white dark:bg-ajax-black border border-ajax-black/15 dark:border-white/15">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => {
              setLanguage(lang.code as 'pt' | 'en' | 'es');
              setIsOpen(false);
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20"
          >
            <span className="text-lg">{lang.flag}</span>
            <span>{lang.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
