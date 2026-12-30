'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackEvent } from '@/utils/analytics';

/**
 * Tracks client-side SPA route changes in Next.js App Router without duplicating
 * the initial page_view already captured by GTM's All Pages trigger.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    trackEvent('page_view', {
      page_path: pagePath,
      page_title: typeof document !== 'undefined' ? document.title : 'BrilliantCV',
    });
  }, [pathname, searchParams]);

  return null;
}
