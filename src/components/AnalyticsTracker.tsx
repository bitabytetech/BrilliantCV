'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackEvent } from '@/utils/analytics';

/**
 * Sends a single deduplicated page_view event to GA4 on initial load and
 * on every client-side SPA route change (paired with send_page_view: false).
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    if (lastTrackedPath.current === pagePath) return;
    lastTrackedPath.current = pagePath;

    trackEvent('page_view', {
      page_path: pagePath,
      page_title: typeof document !== 'undefined' ? document.title : 'BrilliantCV',
    });
  }, [pathname, searchParams]);

  return null;
}
