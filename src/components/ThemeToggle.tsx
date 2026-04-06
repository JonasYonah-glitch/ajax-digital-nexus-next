'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { analytics } from '@/hooks/useAnalytics';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Avoid hydration mismatch — render placeholder until mounted
  if (!mounted) {
    return (
      <div
        className="w-14 h-7 border-2 border-ajax-black/20 dark:border-ajax-white/20 bg-ajax-surface dark:bg-ajax-depth"
        style={{ clipPath: 'polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)' }}
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  const handleThemeToggle = () => {
    const newTheme = isDark ? 'light' : 'dark';
    analytics.themeChange(newTheme);
    setTheme(newTheme);
  };

  return (
    <button
      onClick={handleThemeToggle}
      className="relative w-14 h-7 border-2 border-ajax-black/20 dark:border-ajax-white/20 bg-ajax-surface dark:bg-ajax-depth transition-colors duration-300 overflow-hidden"
      style={{ clipPath: 'polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)' }}
      aria-label="Toggle theme"
    >
      <div
        className="absolute top-0.5 w-6 h-5 bg-ajax-purple transition-all duration-300 pointer-events-none"
        style={{
          clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
          left: isDark ? 'calc(100% - 28px)' : '2px',
        }}
      />
      <span className={`absolute left-1.5 top-1/2 -translate-y-1/2 text-[8px] font-bold uppercase tracking-wider transition-opacity duration-300 pointer-events-none ${isDark ? 'opacity-60' : 'opacity-0'}`} style={{ color: '#FAFAFA' }}>
        D
      </span>
      <span className={`absolute right-1.5 top-1/2 -translate-y-1/2 text-[8px] font-bold uppercase tracking-wider transition-opacity duration-300 pointer-events-none ${!isDark ? 'opacity-60' : 'opacity-0'}`} style={{ color: '#131313' }}>
        L
      </span>
    </button>
  );
}
