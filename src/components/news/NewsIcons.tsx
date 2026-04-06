import { cn } from '@/lib/utils';

interface IconProps {
  className?: string;
}

// All categories - Grid/newspaper
export function AllIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

// Tecnologia - Circuit chip
export function TechIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.3" />
      <line x1="9" y1="3" x2="9" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="15" y1="3" x2="15" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="9" y1="18" x2="9" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="15" y1="18" x2="15" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="3" y1="9" x2="6" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="3" y1="15" x2="6" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="18" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="18" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// IA - Brain/neural
export function AIIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <path d="M12 3C7.58 3 4 6.58 4 11c0 2.12.83 4.04 2.18 5.47L6 21h12l-.18-4.53A7.96 7.96 0 0020 11c0-4.42-3.58-8-8-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="9" cy="10" r="1.2" fill="currentColor" />
      <circle cx="15" cy="10" r="1.2" fill="currentColor" />
      <path d="M9 10L12 13L15 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="9" y1="21" x2="15" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Marketing - Megaphone/bullhorn
export function MarketingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <path d="M19 4L9 8H5a2 2 0 00-2 2v1a2 2 0 002 2h4l10 4V4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 8v5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 13v3a2 2 0 002 2h1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21" cy="10" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="21" cy="14" r="0.7" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

// Desenvolvimento - Terminal/code
export function DevIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <rect x="2" y="4" width="20" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5" cy="6" r="0.7" fill="currentColor" />
      <circle cx="7.5" cy="6" r="0.7" fill="currentColor" />
      <circle cx="10" cy="6" r="0.7" fill="currentColor" />
      <polyline points="6,13 9,15.5 6,18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="18" x2="17" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Negocios - Chart/growth
export function BusinessIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <rect x="2" y="3" width="20" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <polyline points="6,16 10,11 14,14 18,8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="8" r="1.5" fill="currentColor" opacity="0.4" />
      <polyline points="16,8 18,8 18,10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Sidebar icons - smaller, simpler versions

// Website - monitor
export function WebIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <line x1="8" y1="17" x2="16" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="6" y1="8" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="6" y1="11" x2="10" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

// Cart
export function CartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <path d="M4 4h2l3.6 12h8.8l2.6-8H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="20" r="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="20" r="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

// Bot/AI
export function BotIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <rect x="4" y="8" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="9" cy="14" r="1.5" fill="currentColor" />
      <circle cx="15" cy="14" r="1.5" fill="currentColor" />
      <line x1="12" y1="4" x2="12" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="1" y1="13" x2="4" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="20" y1="13" x2="23" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// WhatsApp/Chat
export function ChatIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <path d="M21 12a9 9 0 01-9 9 8.94 8.94 0 01-4.24-1.06L3 21l1.06-4.76A8.94 8.94 0 013 12a9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="8" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="8" y1="14" x2="13" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

// Automation/Gears
export function GearIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <circle cx="9" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="9" cy="10" r="1.2" fill="currentColor" opacity="0.3" />
      <circle cx="17" cy="15" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="15" r="0.8" fill="currentColor" opacity="0.3" />
      <path d="M12 8.5L14.5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M3 4l2.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19.5 17.5l2 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// CRM/People
export function PeopleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <circle cx="8" cy="7" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M2 20c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <path d="M16 20c0-2.5 1.5-4.5 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

// Sparkle/star for header
export function SparkleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('w-4 h-4', className)}>
      <path d="M12 2L14.5 8.5L21 12L14.5 15.5L12 22L9.5 15.5L3 12L9.5 8.5L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
