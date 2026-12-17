// Lightweight wrappers around the analytics globals injected by
// components/Analytics.tsx. Every call is a safe no-op when the
// corresponding pixel isn't configured (its global never exists).

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;
interface Ttq {
  page: () => void;
  track: (event: string, params?: Record<string, unknown>) => void;
}

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    ttq?: Ttq;
  }
}

// Fires a Meta pixel event and mirrors it to /api/meta-capi, which forwards it
// through the Conversions API so ad blockers and browser tracking limits don't
// lose it. Both copies share one event ID, so Meta counts the event once.
function trackMeta(eventName: string, customData?: Record<string, unknown>) {
  if (!window.fbq) return;
  const eventId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}.${Math.random().toString(36).slice(2)}`;
  window.fbq('track', eventName, customData ?? {}, { eventID: eventId });
  fetch('/api/meta-capi', {
    method: 'POST',
    keepalive: true,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      event_name: eventName,
      event_id: eventId,
      event_source_url: window.location.href,
      custom_data: customData,
    }),
  }).catch(() => {});
}

export function trackPageView(path: string) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'page_view', { page_path: path });
  trackMeta('PageView');
  window.ttq?.page();
}

export interface AddToCartPayload {
  contentId: string;
  contentName: string;
  value: number;
  currency: string;
  quantity: number;
}

export function trackAddToCart({ contentId, contentName, value, currency, quantity }: AddToCartPayload) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'add_to_cart', {
    currency,
    value,
    items: [{ item_id: contentId, item_name: contentName, quantity }],
  });
  trackMeta('AddToCart', {
    content_ids: [contentId],
    content_name: contentName,
    content_type: 'product',
    value,
    currency,
  });
  window.ttq?.track('AddToCart', {
    content_id: contentId,
    content_name: contentName,
    content_type: 'product',
    value,
    currency,
    quantity,
  });
}
