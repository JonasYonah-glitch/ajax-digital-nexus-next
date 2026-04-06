'use client';

// Google Tag Manager & Meta Pixel Analytics Hook
// Uses GA4 recommended event names for compatibility with Google Ads conversions

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    fbq: (
      action: string,
      event: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

// ── Facebook Pixel helper ──────────────────────────────────────────────

function trackFBPixel(event: string, params?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', event, params);
    if (process.env.NODE_ENV === "development") {
      console.log('[FB Pixel]', event, params);
    }
  }
}

// ── DataLayer helper ───────────────────────────────────────────────────

function pushToDataLayer(event: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
  if (process.env.NODE_ENV === "development") {
    console.log('[Analytics]', event);
  }
}

// ── Core tracking (GA4 recommended events) ─────────────────────────────

export interface TrackEventParams {
  event: string;
  params?: Record<string, unknown>;
}

export function trackEvent({ event, params }: TrackEventParams): void {
  pushToDataLayer({ event, ...params });
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  pushToDataLayer({
    event: 'page_view',
    page_path: pagePath,
    page_title: pageTitle,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
  });
}

// ── Pre-built tracking functions ───────────────────────────────────────

export const analytics = {
  // ── Conversions (Google Ads ready) ──────────────────────────────────

  /** CTA click that leads to a conversion funnel (agendamento, consulta) */
  ctaClick: (ctaName: string, destination?: string) => {
    pushToDataLayer({
      event: 'generate_lead',
      cta_name: ctaName,
      link_url: destination,
    });
    if (ctaName.includes('agendar') || ctaName.includes('consulta') || ctaName.includes('whatsapp')) {
      trackFBPixel('Lead', { content_name: ctaName });
    }
  },

  /** Booking completed — main conversion */
  bookingComplete: (bookingType?: string) => {
    pushToDataLayer({
      event: 'generate_lead',
      lead_type: 'booking_complete',
      booking_type: bookingType || 'consultation',
    });
    trackFBPixel('CompleteRegistration', {
      content_name: bookingType || 'consultation',
      status: 'completed',
    });
  },

  /** WhatsApp click — contact conversion */
  whatsappClick: (location: string) => {
    pushToDataLayer({
      event: 'contact',
      method: 'whatsapp',
      contact_location: location,
    });
    trackFBPixel('Lead', {
      content_name: 'whatsapp',
      content_category: location,
    });
  },

  // ── Forms ───────────────────────────────────────────────────────────

  formStart: (formName: string) => {
    pushToDataLayer({
      event: 'form_start',
      form_name: formName,
    });
    if (formName === 'booking_form') {
      trackFBPixel('InitiateCheckout', { content_name: formName });
    }
  },

  formSubmit: (formName: string, success: boolean) => {
    pushToDataLayer({
      event: success ? 'form_submit' : 'form_error',
      form_name: formName,
    });
    if (success) {
      if (formName === 'contact_form') {
        trackFBPixel('Contact', { content_name: formName });
      } else if (formName === 'booking_form') {
        trackFBPixel('Schedule', { content_name: formName });
      }
    }
  },

  // ── Booking funnel ──────────────────────────────────────────────────

  bookingStep: (step: string, stepNumber: number) => {
    pushToDataLayer({
      event: 'booking_step',
      booking_step_name: step,
      booking_step_number: stepNumber,
    });
  },

  // ── Navigation & engagement ─────────────────────────────────────────

  buttonClick: (buttonName: string, location?: string) => {
    pushToDataLayer({
      event: 'select_content',
      content_type: 'button',
      content_id: buttonName,
      content_location: location,
    });
  },

  navClick: (linkName: string, location?: string) => {
    pushToDataLayer({
      event: 'select_content',
      content_type: 'navigation',
      content_id: linkName,
      content_location: location,
    });
  },

  externalLink: (url: string) => {
    pushToDataLayer({
      event: 'click',
      link_url: url,
      outbound: true,
    });
  },

  // ── Content views ───────────────────────────────────────────────────

  serviceView: (serviceName: string) => {
    pushToDataLayer({
      event: 'view_item',
      item_name: serviceName,
      item_category: 'service',
    });
    trackFBPixel('ViewContent', {
      content_name: serviceName,
      content_type: 'service',
    });
  },

  sectionView: (sectionName: string) => {
    pushToDataLayer({
      event: 'view_item',
      item_name: sectionName,
      item_category: 'section',
    });
  },

  // ── Scroll depth ───────────────────────────────────────────────────

  scrollDepth: (percentage: number) => {
    pushToDataLayer({
      event: 'scroll',
      percent_scrolled: percentage,
    });
  },

  // ── Chat interactions ───────────────────────────────────────────────

  chatOpen: () => {
    pushToDataLayer({
      event: 'select_content',
      content_type: 'chat',
      content_id: 'ai_chat_opened',
    });
  },

  chatMessage: (isUserMessage: boolean) => {
    pushToDataLayer({
      event: 'select_content',
      content_type: 'chat_message',
      content_id: isUserMessage ? 'user_message' : 'ai_response',
    });
  },

  // ── Theme ───────────────────────────────────────────────────────────

  themeChange: (newTheme: string) => {
    pushToDataLayer({
      event: 'select_content',
      content_type: 'theme',
      content_id: newTheme,
    });
  },

  // ── Video ───────────────────────────────────────────────────────────

  videoPlay: (videoName: string) => {
    pushToDataLayer({
      event: 'video_start',
      video_title: videoName,
    });
  },

  // ── Auth ────────────────────────────────────────────────────────────

  authAttempt: (method: string) => {
    pushToDataLayer({
      event: 'login',
      method,
    });
  },

  authSuccess: (method: string) => {
    pushToDataLayer({
      event: 'sign_up',
      method,
    });
  },

  // ── Errors ──────────────────────────────────────────────────────────

  error: (errorType: string, errorMessage?: string) => {
    pushToDataLayer({
      event: 'exception',
      error_type: errorType,
      description: errorMessage,
    });
  },
};

// ── React hook ─────────────────────────────────────────────────────────

export function useAnalytics() {
  return {
    trackEvent,
    trackPageView,
    ...analytics,
  };
}

export default useAnalytics;
