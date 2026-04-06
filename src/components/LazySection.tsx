'use client';

import { useState, useEffect, useRef, ReactNode } from 'react';

interface LazySectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  rootMargin?: string;
  minHeight?: string;
}

export function LazySection({
  children,
  id,
  className = '',
  rootMargin = '200px',
  minHeight = '200px'
}: LazySectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If URL hash matches this section's id, render immediately
    if (id && window.location.hash === `#${id}`) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, id]);

  // Listen for hash changes — render ALL sections when any hash nav happens
  // This ensures full page height is available for accurate scroll positioning
  useEffect(() => {
    if (isVisible) return;

    const handleHashChange = () => {
      if (window.location.hash) {
        setIsVisible(true);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isVisible]);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{
        minHeight: isVisible ? undefined : minHeight,
        contentVisibility: isVisible ? 'visible' : 'auto',
        containIntrinsicSize: isVisible ? undefined : `auto ${minHeight}`,
      } as React.CSSProperties}
    >
      {isVisible ? children : null}
    </div>
  );
}
