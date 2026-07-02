/**
 * Meta Pixel + GA4 event helpers.
 * Pixel is initialized in components/layout/MetaPixel.tsx.
 * All calls are safe to run even if the pixel hasn't loaded yet (no-ops).
 */

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

type PixelEvent =
  | "PageView"
  | "Lead"
  | "Contact"
  | "ViewContent"
  | "CompleteRegistration";

export function trackPixel(event: PixelEvent, params?: Record<string, any>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params);
}

export function trackGA(eventName: string, params?: Record<string, any>) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", eventName, params);
}

/** Fire both Meta Pixel + GA4 in one call for common conversion points. */
export function trackConversion(
  source:
    | "hero_cta"
    | "catalogue_request"
    | "whatsapp_click"
    | "lead_form_submit"
    | "thank_you_view",
  extra?: Record<string, any>
) {
  const map: Record<string, PixelEvent> = {
    hero_cta: "Lead",
    catalogue_request: "ViewContent",
    whatsapp_click: "Contact",
    lead_form_submit: "CompleteRegistration",
    thank_you_view: "Lead",
  };
  trackPixel(map[source] ?? "Lead", { source, ...extra });
  trackGA(source, extra);
}
