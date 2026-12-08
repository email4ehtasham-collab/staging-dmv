// Conversion tracking shared by both website forms.
// gtag() queues commands until gtag.js loads (see the loader in src/app/layout.tsx),
// so these calls are safe even before the script has downloaded.

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Call once a form has been sent successfully. formName: "estimate_form" | "contact_form". */
export function trackFormSuccess(formName: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  // For Tag Manager triggers (Custom Event: form_submit_success).
  window.dataLayer.push({ event: "form_submit_success", form_name: formName });
  // GA4 recommended lead event, also importable into Google Ads.
  window.gtag?.("event", "generate_lead", { form_name: formName });
  // Google Ads form conversion: add the line from the Ads account here, e.g.
  // window.gtag?.("event", "conversion", { send_to: "AW-18223679814/<form-label>" });
}
