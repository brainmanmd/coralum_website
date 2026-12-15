// Thin wrapper around the global fbq() the Meta Pixel snippet installs, so
// call sites don't need to know about window typing or check it exists.

type Fbq = (...args: unknown[]) => void;

export function trackMetaLead(params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const fbq = (window as Window & { fbq?: Fbq }).fbq;
  fbq?.('track', 'Lead', params);
}
