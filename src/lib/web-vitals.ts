/**
 * Web Vitals reporter using PerformanceObserver API.
 * Pushes CLS, LCP, FID, INP, and TTFB metrics to window.dataLayer for GTM.
 * No external dependencies required.
 */

interface WebVitalMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
}

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

function pushToDataLayer(metric: WebVitalMetric): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'web_vital',
    metric_name: metric.name,
    metric_value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    metric_rating: metric.rating,
  });
}

function getRating(name: string, value: number): WebVitalMetric['rating'] {
  const thresholds: Record<string, [number, number]> = {
    CLS: [0.1, 0.25],
    LCP: [2500, 4000],
    FID: [100, 300],
    INP: [200, 500],
    TTFB: [800, 1800],
  };
  const [good, poor] = thresholds[name] ?? [0, Infinity];
  if (value <= good) return 'good';
  if (value <= poor) return 'needs-improvement';
  return 'poor';
}

function observeCLS(): void {
  let clsValue = 0;
  let clsEntries: PerformanceEntry[] = [];

  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      // Only count layout shifts without recent user input
      if (!(entry as PerformanceEventTiming).hadRecentInput) {
        clsEntries.push(entry);
        clsValue += (entry as PerformanceEventTiming).value as unknown as number;
      }
    }
  });

  try {
    observer.observe({ type: 'layout-shift', buffered: true });
  } catch {
    return;
  }

  // Report CLS on page hide / visibility change (final score)
  const reportFinal = () => {
    if (clsEntries.length === 0) return;
    pushToDataLayer({ name: 'CLS', value: clsValue, rating: getRating('CLS', clsValue) });
    clsEntries = [];
    clsValue = 0;
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') reportFinal();
  });
  window.addEventListener('pagehide', reportFinal, { once: true });
}

function observeLCP(): void {
  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries();
    const lastEntry = entries[entries.length - 1] as PerformancePaintTiming;
    if (!lastEntry) return;
    const value = lastEntry.startTime;
    pushToDataLayer({ name: 'LCP', value, rating: getRating('LCP', value) });
  });

  try {
    observer.observe({ type: 'largest-contentful-paint', buffered: true });
  } catch {
    return;
  }

  // Stop observing on first user interaction (LCP is locked)
  ['keydown', 'click', 'pointerdown'].forEach((type) => {
    window.addEventListener(type, () => observer.disconnect(), { once: true, capture: true });
  });
}

function observeFID(): void {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const e = entry as PerformanceEventTiming;
      const value = e.processingStart - e.startTime;
      pushToDataLayer({ name: 'FID', value, rating: getRating('FID', value) });
      observer.disconnect();
      break;
    }
  });

  try {
    observer.observe({ type: 'first-input', buffered: true });
  } catch {
    return;
  }
}

function observeINP(): void {
  let maxDuration = 0;

  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const e = entry as PerformanceEventTiming;
      const duration = e.duration;
      if (duration > maxDuration) {
        maxDuration = duration;
      }
    }
  });

  try {
    observer.observe({ type: 'event', buffered: true, durationThreshold: 16 } as PerformanceObserverInit);
  } catch {
    return;
  }

  const reportFinal = () => {
    if (maxDuration === 0) return;
    pushToDataLayer({ name: 'INP', value: maxDuration, rating: getRating('INP', maxDuration) });
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') reportFinal();
  });
  window.addEventListener('pagehide', reportFinal, { once: true });
}

function observeTTFB(): void {
  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (entries.length === 0) return;
    const nav = entries[0];
    const value = nav.responseStart - nav.requestStart;
    pushToDataLayer({ name: 'TTFB', value, rating: getRating('TTFB', value) });
    observer.disconnect();
  });

  try {
    observer.observe({ type: 'navigation', buffered: true });
  } catch {
    return;
  }
}

/**
 * Initialise all Web Vitals observers.
 * Call this once after the app is idle (e.g. inside requestIdleCallback).
 */
export function reportWebVitals(): void {
  if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') return;

  observeCLS();
  observeLCP();
  observeFID();
  observeINP();
  observeTTFB();
}
