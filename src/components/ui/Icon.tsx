import { Icon as IconifyIcon } from '@iconify/react';
import { cn } from '@/lib/utils';

const SOLAR_MAP: Record<string, string> = {
  // Navigation & UI
  'arrow-left': 'solar:arrow-left-bold-duotone',
  'arrow-right': 'solar:arrow-right-bold-duotone',
  'arrow-up-right': 'solar:arrow-right-up-bold-duotone',
  'chevron-left': 'solar:alt-arrow-left-bold-duotone',
  'chevron-right': 'solar:alt-arrow-right-bold-duotone',
  'chevron-down': 'solar:alt-arrow-down-bold-duotone',
  'chevron-up': 'solar:alt-arrow-up-bold-duotone',
  'chevrons-up-down': 'solar:sort-vertical-bold-duotone',
  'x': 'solar:close-circle-bold-duotone',
  'menu': 'solar:hamburger-menu-bold-duotone',
  'home': 'solar:home-2-bold-duotone',
  'search': 'solar:magnifer-bold-duotone',
  'filter': 'solar:filter-bold-duotone',
  'external-link': 'solar:square-share-line-bold-duotone',

  // User & Auth
  'user': 'solar:user-bold-duotone',
  'user-plus': 'solar:user-plus-bold-duotone',
  'users': 'solar:users-group-two-rounded-bold-duotone',
  'log-out': 'solar:logout-2-bold-duotone',
  'lock': 'solar:lock-bold-duotone',
  'shield': 'solar:shield-bold-duotone',
  'eye': 'solar:eye-bold-duotone',
  'eye-off': 'solar:eye-closed-bold-duotone',
  'loader-2': 'solar:refresh-circle-bold-duotone',

  // Communication
  'mail': 'solar:letter-bold-duotone',
  'send': 'solar:plain-bold-duotone',
  'message-circle': 'solar:chat-round-dots-bold-duotone',
  'message-square': 'solar:chat-square-bold-duotone',
  'phone': 'solar:phone-bold-duotone',
  'mic': 'solar:microphone-bold-duotone',
  'mic-off': 'solar:microphone-bold-duotone',

  // Content & Media
  'calendar': 'solar:calendar-bold-duotone',
  'calendar-check': 'solar:calendar-mark-bold-duotone',
  'calendar-x': 'solar:calendar-minimalistic-bold-duotone',
  'calendar-days': 'solar:calendar-bold-duotone',
  'clock': 'solar:clock-circle-bold-duotone',
  'file-text': 'solar:document-text-bold-duotone',
  'image': 'solar:gallery-bold-duotone',
  'image-plus': 'solar:gallery-add-bold-duotone',
  'file-image': 'solar:gallery-bold-duotone',
  'tag': 'solar:tag-bold-duotone',
  'newspaper': 'solar:documents-bold-duotone',
  'book-open': 'solar:book-bold-duotone',

  // Actions
  'check': 'solar:check-read-bold-duotone',
  'check-circle': 'solar:check-circle-bold-duotone',
  'check-circle-2': 'solar:verified-check-bold-duotone',
  'circle': 'solar:record-circle-bold-duotone',
  'plus': 'solar:add-circle-bold-duotone',
  'minus': 'solar:minus-circle-bold-duotone',
  'edit': 'solar:pen-new-square-bold-duotone',
  'edit-3': 'solar:pen-bold-duotone',
  'trash-2': 'solar:trash-bin-trash-bold-duotone',
  'copy': 'solar:copy-bold-duotone',
  'save': 'solar:diskette-bold-duotone',
  'upload': 'solar:upload-bold-duotone',
  'refresh-cw': 'solar:refresh-bold-duotone',

  // Social
  'instagram': 'mdi:instagram',
  'linkedin': 'mdi:linkedin',
  'facebook': 'mdi:facebook',

  // Business & Tech
  'shopping-cart': 'solar:cart-large-2-bold-duotone',
  'credit-card': 'solar:card-bold-duotone',
  'truck': 'solar:delivery-bold-duotone',
  'bar-chart-3': 'solar:chart-bold-duotone',
  'trending-up': 'solar:graph-up-bold-duotone',
  'database': 'solar:database-bold-duotone',
  'globe': 'solar:global-bold-duotone',
  'code': 'solar:code-bold-duotone',
  'bot': 'solar:ghost-bold-duotone',
  'zap': 'solar:bolt-bold-duotone',
  'sparkles': 'solar:stars-bold-duotone',
  'smartphone': 'solar:smartphone-bold-duotone',
  'monitor': 'solar:monitor-bold-duotone',
  'layout': 'solar:widget-bold-duotone',
  'settings-2': 'solar:settings-bold-duotone',
  'cookie': 'solar:notification-unread-bold-duotone',
  'building': 'solar:buildings-bold-duotone',
  'map-pin': 'solar:map-point-bold-duotone',
  'qr-code': 'solar:qr-code-bold-duotone',
  'help-circle': 'solar:question-circle-bold-duotone',
  'alert-circle': 'solar:danger-circle-bold-duotone',

  // Misc
  'star': 'solar:star-bold-duotone',
  'flame': 'solar:fire-bold-duotone',
  'share-2': 'solar:share-bold-duotone',
  'type': 'solar:text-bold-duotone',
  'bold': 'solar:text-bold-bold-duotone',
  'italic': 'solar:text-italic-bold-duotone',
  'list': 'solar:list-bold-duotone',
  'list-ordered': 'solar:sort-by-alphabet-bold-duotone',
  'quote': 'solar:chat-square-bold-duotone',
  'heading-1': 'solar:text-bold-duotone',
  'heading-2': 'solar:text-bold-duotone',
  'heading-3': 'solar:text-bold-duotone',
  'link': 'solar:link-bold-duotone',
  'maximize-2': 'solar:maximize-square-bold-duotone',
  'square': 'solar:square-top-down-bold-duotone',
  'rectangle-horizontal': 'solar:widget-2-bold-duotone',
  'rotate-ccw': 'solar:restart-bold-duotone',
  'rotate-cw': 'solar:restart-bold-duotone',
  'zoom-in': 'solar:magnifer-zoom-in-bold-duotone',
  'zoom-out': 'solar:magnifer-zoom-out-bold-duotone',
  'crop': 'solar:crop-bold-duotone',
};

interface SolarIconProps {
  name: string;
  className?: string;
  'aria-hidden'?: boolean;
  'aria-label'?: string;
}

export function SolarIcon({ name, className, ...props }: SolarIconProps) {
  const solarName = SOLAR_MAP[name];
  if (!solarName) {
    if (process.env.NODE_ENV === "development") console.warn(`SolarIcon: no mapping for "${name}"`);
    return null;
  }
  return <IconifyIcon icon={solarName} className={cn('inline-block', className)} {...props} />;
}
