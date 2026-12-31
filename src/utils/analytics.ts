'use client';

export const GTM_ID = 'GTM-WT8ZZNVT';
export const GA4_MEASUREMENT_ID = 'G-MBB9GZ6NV0';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send a PII-free event to GA4 (via gtag) and GTM dataLayer.
 * Never pass user names, emails, phones, or resume text.
 */
export function trackEvent(event: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      ...params,
    });
  }
}
