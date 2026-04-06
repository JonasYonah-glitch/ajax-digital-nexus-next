import { useTheme } from '@/contexts/ThemeContext';

interface LogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  variant?: 'mark' | 'full';
}

const sizeClasses = {
  xs: 'h-4 w-4',
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
  xl: 'h-12 w-12',
  '2xl': 'h-14 w-14',
  '3xl': 'h-16 w-16',
  '4xl': 'h-20 w-20',
};

const sizePx = {
  xs: 16,
  sm: 24,
  md: 32,
  lg: 40,
  xl: 48,
  '2xl': 56,
  '3xl': 64,
  '4xl': 80,
};

const fullSizeClasses = {
  xs: 'h-4',
  sm: 'h-6',
  md: 'h-8',
  lg: 'h-10',
  xl: 'h-12',
  '2xl': 'h-14',
  '3xl': 'h-16',
  '4xl': 'h-20',
};

export function Logo({
  className = '',
  size = 'md',
  variant = 'mark',
}: LogoProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (variant === 'full') {
    const src = isDark
      ? '/img/logo ajax hub branco.svg'
      : '/img/logo ajax hub preto.svg';
    return (
      <img
        src={src}
        alt="Ajax Hub"
        className={`${fullSizeClasses[size]} w-auto ${className}`}
        width={sizePx[size]}
        height={sizePx[size]}
        draggable={false}
      />
    );
  }

  const src = isDark ? '/img/BRANCO.svg' : '/img/PRETO.svg';
  return (
    <img
      src={src}
      alt="Ajax Hub"
      className={`${sizeClasses[size]} ${className}`}
      width={sizePx[size]}
      height={sizePx[size]}
      draggable={false}
    />
  );
}
