// Captures ad attribution (utm_source/medium/campaign/content/term) from the
// URL a visitor lands on and holds it in sessionStorage, so the waitlist form
// can still tag a signup with its campaign even if the visitor navigates
// around the site (e.g. to /privacy) before submitting.

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORAGE_KEY = 'coralum_attribution';

export function captureAttribution(): void {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const pairs = UTM_KEYS.filter((key) => params.has(key)).map(
    (key) => `${key}=${params.get(key)}`
  );

  if (pairs.length > 0) {
    sessionStorage.setItem(STORAGE_KEY, pairs.join('&'));
  }
}

export function getAttributionSource(fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  return sessionStorage.getItem(STORAGE_KEY) || fallback;
}
