'use client';


import { useState } from 'react';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { useLanguage } from '@/contexts/LanguageContext';
import { allTimezones } from '@/data/timezones';

interface TimezonePopoverProps {
  selectedTimezone: string;
  onTimezoneChange: (timezone: string) => void;
  timeFormat: '12h' | '24h';
  onTimeFormatChange: (format: '12h' | '24h') => void;
}

export function TimezonePopover({ 
  selectedTimezone, 
  onTimezoneChange, 
  timeFormat, 
  onTimeFormatChange 
}: TimezonePopoverProps) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const getCurrentTimeInTimezone = (timezone: string, format: '12h' | '24h'): string => {
    try {
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: format === '12h',
        timeZone: timezone,
      };
      return new Intl.DateTimeFormat('pt-BR', options).format(new Date());
    } catch (e) {
      return '--:--'; 
    }
  };

  const filteredTimezones = allTimezones.filter(tz => {
    const label = t(tz.labelKey, tz.defaultLabel).toLowerCase();
    const keywords = t(`timezone.keywords.${tz.value.toLowerCase().replace(/\//g,'_').replace(/\+/g,'p').replace(/-/g,'m')}`, tz.keywords).toLowerCase();
    const searchTermLower = searchTerm.toLowerCase();
    return label.includes(searchTermLower) || keywords.includes(searchTermLower) || tz.value.toLowerCase().includes(searchTermLower);
  });

  const groupedFilteredTimezones = filteredTimezones.reduce((acc, tz) => {
    const groupName = t(tz.groupKey, tz.defaultGroup);
    if (!acc[groupName]) acc[groupName] = [];
    acc[groupName].push(tz);
    return acc;
  }, {} as Record<string, typeof allTimezones>);

  const selectedTimezoneDisplayLabel = selectedTimezone 
    ? t(allTimezones.find(tz => tz.value === selectedTimezone)?.labelKey || '', 
        allTimezones.find(tz => tz.value === selectedTimezone)?.defaultLabel || selectedTimezone.replace(/_/g, ' '))
    : t('booking.datetime.selectTimezonePlaceholder', "Selecione um fuso horário...");
  
  const selectedTimezoneCurrentTime = getCurrentTimeInTimezone(selectedTimezone, timeFormat);

  return (
    <div className="mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-border/60">
      <Label className="flex items-center text-foreground font-semibold mb-2 text-sm">
        <SolarIcon name="globe" className="w-4 h-4 mr-2 text-primary" />
        {t('booking.datetime.timezoneLabel', 'Seu Fuso Horário')}
      </Label>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={isOpen}
            className="w-full justify-between h-11 text-sm font-normal text-muted-foreground data-[state=open]:ring-2 data-[state=open]:ring-ring hover:bg-muted/50"
            aria-label={t('booking.datetime.selectTimezoneAria', 'Selecionar fuso horário')}
          >
            <span className="truncate flex items-center gap-1.5">
              {selectedTimezoneDisplayLabel}
              <span className="text-xs text-primary/90 dark:text-primary/70">({selectedTimezoneCurrentTime})</span>
            </span>
            <SolarIcon name="chevrons-up-down" className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 max-h-[60vh] sm:max-h-[50vh] overflow-hidden flex flex-col shadow-2xl border-border">
          <Command>
            <div className="p-2 border-b border-border">
              <CommandInput 
                placeholder={t('booking.datetime.searchTimezonePlaceholder', 'Procurar fuso horário...')}
                value={searchTerm}
                onValueChange={setSearchTerm}
                aria-label={t('booking.datetime.searchTimezoneAria', 'Campo de busca para fuso horário')}
                className="text-sm h-9"
              />
            </div>
            <div className="px-3 py-2.5 border-b border-border flex justify-between items-center">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t('booking.timezone.listTitle', 'Fuso Horário')}
              </span>
              <div className="flex items-center space-x-2">
                <Label htmlFor="time-format-toggle-popover" className="text-xs text-muted-foreground cursor-pointer select-none">
                  {timeFormat === '12h' ? 'AM/PM' : '24H'}
                </Label>
                <Switch
                  id="time-format-toggle-popover"
                  checked={timeFormat === '12h'}
                  onCheckedChange={(checked) => onTimeFormatChange(checked ? '12h' : '24h')}
                  className="data-[state=checked]:bg-primary h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:translate-x-0.5 data-[state=checked]:[&>span]:translate-x-3.5"
                  aria-label={t('booking.datetime.toggleTimeFormat', 'Alternar formato da hora')}
                />
              </div>
            </div>
            <CommandList className="custom-chat-scrollbar max-h-[calc(60vh-120px)] sm:max-h-[calc(50vh-120px)]">
              <CommandEmpty>{t('booking.datetime.noTimezoneFound', 'Nenhum fuso horário encontrado.')}</CommandEmpty>
              {Object.entries(groupedFilteredTimezones).map(([group, timezonesInGroup]) => (
                <CommandGroup key={group} heading={<span className="font-semibold text-xs px-2 py-1.5 text-muted-foreground block sticky top-0 bg-popover z-[1]">{group}</span>}>
                  {timezonesInGroup.map((tz) => (
                    <CommandItem
                      key={tz.value}
                      value={tz.value + " " + t(tz.labelKey, tz.defaultLabel) + " " + tz.keywords}
                      onSelect={() => {
                        onTimezoneChange(tz.value);
                        setIsOpen(false);
                        setSearchTerm('');
                      }}
                      className="text-sm cursor-pointer flex justify-between items-center w-full hover:bg-accent aria-selected:bg-accent"
                    >
                      <span>{t(tz.labelKey, tz.defaultLabel)}</span>
                      <span className="text-xs text-muted-foreground/80 dark:text-muted-foreground/60">
                        {getCurrentTimeInTimezone(tz.value, timeFormat)}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
