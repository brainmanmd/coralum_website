'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { sendGAEvent } from '@next/third-parties/google';
import { getAttributionSource } from '@/lib/waitlist/attribution';

// Renders nothing — listens for clicks on any element marked data-cta and
// reports which one, so the funnel (page view -> cta_click -> form_start ->
// form_submit_success) can be built in GA4. One delegated listener instead
// of an onClick on every button, so a new CTA just needs the attribute.
export default function CtaClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const ctaEl = target.closest<HTMLElement>('[data-cta]');
      if (!ctaEl) return;

      sendGAEvent('event', 'cta_click', {
        cta: ctaEl.dataset.cta,
        landing_page: getAttributionSource(pathname),
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname]);

  return null;
}
