import { hasTrackingConsent } from "@/lib/Tracking";

type AnalyticsEvent =
  | { event: "generate_lead"; form_name: string }
  | { event: "whatsapp_click" }
  | { event: "phone_click" }
  | { event: "brochure_download"; file_name?: string };

export function trackAnalyticsEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined" || !Array.isArray(window.dataLayer)) return;

  try {
    if (hasTrackingConsent()) window.dataLayer.push(event);
  } catch {
    // Unavailable storage or analytics must not interrupt the user's action.
  }
}
