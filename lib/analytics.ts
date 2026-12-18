type TrackEvent =
  | 'booking_start'
  | 'booking_complete'
  | 'generate_lead'
  | 'phone_click'
  | 'whatsapp_click'
  | 'email_click';

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  mlsAnalyticsConsent?: boolean;
};

/**
 * Sends a conversion event only when analytics exists on the page and the
 * visitor has granted consent. No tracking ID is set here. Events are
 * deduplicated per key so a retry cannot record twice.
 */
export function trackEvent(name: TrackEvent, params: Record<string, string> = {}, dedupeKey?: string) {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  if (!w.gtag && !Array.isArray(w.dataLayer)) return;
  if (!w.mlsAnalyticsConsent) return;
  if (dedupeKey) {
    const key = `mls-event:${dedupeKey}`;
    try {
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, '1');
    } catch {
      // Continue without deduplication when storage is blocked.
    }
  }
  const payload = {event: name, ...params};
  try {
    if (w.gtag) w.gtag('event', name, params);
    else w.dataLayer?.push(payload);
  } catch {
    // Analytics must never block a form or contact action.
  }
}
