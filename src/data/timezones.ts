
export interface Timezone {
  value: string;
  labelKey: string;
  defaultLabel: string;
  groupKey: string;
  defaultGroup: string;
  keywords: string;
  id: string;
}

export const allTimezones: Timezone[] = [
  // UTC
  { value: 'Etc/GMT+12', labelKey: 'timezone.utc.minus12', defaultLabel: 'UTC-12:00', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -12 internacional linha data idlw', id: 'Etc/GMT+12' },
  { value: 'Etc/GMT+11', labelKey: 'timezone.utc.minus11', defaultLabel: 'UTC-11:00', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -11 niue samoa americana', id: 'Etc/GMT+11' },
  { value: 'Etc/GMT+10', labelKey: 'timezone.utc.minus10', defaultLabel: 'UTC-10:00 (HST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -10 havaí aleutas cook taiti hst', id: 'Etc/GMT+10' },
  { value: 'Etc/GMT+9', labelKey: 'timezone.utc.minus9', defaultLabel: 'UTC-09:00 (AKST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -9 alasca gambier akst', id: 'Etc/GMT+9' },
  { value: 'Etc/GMT+8', labelKey: 'timezone.utc.minus8', defaultLabel: 'UTC-08:00 (PST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -8 pacífico los angeles vancouver pitcairn pst', id: 'Etc/GMT+8' },
  { value: 'Etc/GMT+7', labelKey: 'timezone.utc.minus7', defaultLabel: 'UTC-07:00 (MST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -7 montanhas denver arizona mst', id: 'Etc/GMT+7' },
  { value: 'Etc/GMT+6', labelKey: 'timezone.utc.minus6', defaultLabel: 'UTC-06:00 (CST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -6 central chicago cidade do mexico cst', id: 'Etc/GMT+6' },
  { value: 'Etc/GMT+5', labelKey: 'timezone.utc.minus5', defaultLabel: 'UTC-05:00 (EST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -5 leste new york bogotá lima est', id: 'Etc/GMT+5' },
  { value: 'Etc/GMT+4', labelKey: 'timezone.utc.minus4', defaultLabel: 'UTC-04:00 (AST)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -4 atlântico la paz manaus ast', id: 'Etc/GMT+4' },
  { value: 'America/Sao_Paulo', labelKey: 'timezone.america.sao_paulo', defaultLabel: 'UTC-03:00 (BRT)', groupKey: 'timezone.group.americas', defaultGroup: 'Américas', keywords: 'brasil são paulo rio de janeiro brasília brt bst america/sao_paulo utc gmt -3', id: 'America/Sao_Paulo' },
  { value: 'Etc/GMT+2', labelKey: 'timezone.utc.minus2', defaultLabel: 'UTC-02:00', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -2 geórgia do sul fernando de noronha', id: 'Etc/GMT+2' },
  { value: 'Etc/GMT+1', labelKey: 'timezone.utc.minus1', defaultLabel: 'UTC-01:00', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt -1 açores cabo verde', id: 'Etc/GMT+1' },
  { value: 'Etc/GMT', labelKey: 'timezone.utc.gmt', defaultLabel: 'UTC+00:00 (GMT)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt greenwich londres islandia gana', id: 'Etc/GMT' },
  { value: 'Etc/GMT-1', labelKey: 'timezone.utc.plus1', defaultLabel: 'UTC+01:00 (CET)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt +1 europa central paris berlim cest', id: 'Etc/GMT-1' },
  { value: 'Etc/GMT-2', labelKey: 'timezone.utc.plus2', defaultLabel: 'UTC+02:00 (EET)', groupKey: 'timezone.group.utc', defaultGroup: 'UTC', keywords: 'utc gmt +2 leste europeu cairo atenas istambul eet', id: 'Etc/GMT-2' },
  // Demais regiões
  { value: 'America/New_York', labelKey: 'timezone.america.new_york', defaultLabel: 'Leste (Nova Iorque)', groupKey: 'timezone.group.americas', defaultGroup: 'Américas', keywords: 'eua costa leste eastern new york miami toronto est edt america/new_york', id: 'America/New_York' },
  { value: 'Europe/London', labelKey: 'timezone.europe.london', defaultLabel: 'Greenwich (Londres)', groupKey: 'timezone.group.europe', defaultGroup: 'Europa', keywords: 'reino unido uk inglaterra londres dublin gmt bst wet europe/london', id: 'Europe/London' },
  { value: 'Asia/Tokyo', labelKey: 'timezone.asia.tokyo', defaultLabel: 'Japão (Tóquio)', groupKey: 'timezone.group.asia', defaultGroup: 'Ásia', keywords: 'japão tóquio jst asia/tokyo', id: 'Asia/Tokyo' },
];
