export type GtagEventParams = {
  page_location?: string;
  page_title?: string;
  link_url?: string;
  content_type?: string;
  content_name?: string;
  project_name?: string;
  [key: string]: string | number | boolean | undefined;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Safely dispatches a GA4 custom event without duplicating the base gtag script.
 */
export function trackEvent(eventName: string, params: GtagEventParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", eventName, {
      page_location: window.location.href,
      page_title: document.title,
      ...params,
    });
  } catch {
    // Never disrupt user navigation if analytics is blocked
  }
}
