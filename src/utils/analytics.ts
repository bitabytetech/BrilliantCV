'use client';

export const GTM_ID = 'GTM-WT8ZZNVT';
export const GA4_MEASUREMENT_ID = 'G-MBB9GZ6NV0';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Push a PII-free event to Google Tag Manager dataLayer.
 * Never pass user names, emails, phones, or resume text.
 */
export function trackEvent(event: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ga4_measurement_id: GA4_MEASUREMENT_ID,
    ...params,
  });
}
