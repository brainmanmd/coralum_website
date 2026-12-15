// Tiny external store for the ad-consent choice, read via
// useSyncExternalStore so the consent banner has no server/client mismatch:
// the server (and first client paint) always sees null, then it syncs to
// whatever's in localStorage once hydrated.

const STORAGE_KEY = 'coralum_ad_consent';

export type Consent = 'accepted' | 'rejected';

type Listener = () => void;
const listeners = new Set<Listener>();

function parse(value: string | null): Consent | null {
  return value === 'accepted' || value === 'rejected' ? value : null;
}

export function getConsent(): Consent | null {
  if (typeof window === 'undefined') return null;
  return parse(localStorage.getItem(STORAGE_KEY));
}

export function getServerConsent(): Consent | null {
  return null;
}

export function setConsent(value: Consent): void {
  localStorage.setItem(STORAGE_KEY, value);
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
