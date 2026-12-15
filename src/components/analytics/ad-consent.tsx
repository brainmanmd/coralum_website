'use client';

import { useSyncExternalStore } from 'react';
import MetaPixel from './meta-pixel';
import { getConsent, getServerConsent, setConsent, subscribe } from '@/lib/analytics/ad-consent-store';

// Simple accept/reject gate for ad tracking. GA4 is treated as core site
// analytics and always runs; only the Meta Pixel (ad platform tracking)
// waits on consent, per the privacy policy's ad-partner disclosure.
export default function AdConsent() {
  const consent = useSyncExternalStore(subscribe, getConsent, getServerConsent);

  return (
    <>
      {consent === 'accepted' && <MetaPixel />}

      {consent === null && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto flex max-w-xl flex-col gap-3 rounded-2xl border border-coralum-navy/10 bg-white p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-body text-sm text-coralum-slate">
            We use cookies and other tracking technologies to personalize your experience, serve
            ads, and for marketing or other business purposes. To opt out click Reject or learn
            more in our{' '}
            <a href="/privacy" className="underline">
              privacy policy
            </a>
            .
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setConsent('rejected')}
              className="rounded-full border border-coralum-navy/15 px-4 py-2 font-body text-sm font-medium text-coralum-slate transition hover:bg-coralum-navy/5"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => setConsent('accepted')}
              className="rounded-full bg-coralum-navy px-4 py-2 font-body text-sm font-medium text-white transition hover:bg-coralum-navy/90"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
