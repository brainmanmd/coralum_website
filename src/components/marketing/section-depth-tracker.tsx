'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { sendGAEvent } from '@next/third-parties/google';

// Renders nothing — reports which named sections of the page a visitor
// actually reaches (by element id), once each, so drop-off can be read as
// "got to Coverage" rather than an abstract scroll percentage.
//
// Checks each section's midpoint against the viewport's vertical center on
// scroll, rather than using IntersectionObserver: that API only notifies on
// the moment a threshold is crossed, which can be missed entirely during a
// fast scroll if a frame is skipped. This check is idempotent — a section
// that's already past center stays caught on the next tick regardless.
export default function SectionDepthTracker({ sectionIds }: { sectionIds: readonly string[] }) {
  const pathname = usePathname();
  const firedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    firedRef.current = new Set();
    let ticking = false;

    const check = () => {
      ticking = false;
      const viewportCenter = window.innerHeight / 2;

      for (const id of sectionIds) {
        if (firedRef.current.has(id)) continue;
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const sectionMiddle = rect.top + rect.height / 2;

        if (sectionMiddle <= viewportCenter) {
          firedRef.current.add(id);
          sendGAEvent('event', 'section_view', {
            section: id,
            landing_page: pathname,
          });
        }
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname, sectionIds]);

  return null;
}
