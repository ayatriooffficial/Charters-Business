"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { trackAnalyticsEvent } from "@/lib/analytics";
import GoogleAnalytics from "./GoogleAnalytics";

const GTM_ID = "GTM-KJ2D3MLL";
const LOAD_TIMEOUT_MS = 3000;
const interactionEvents = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    __metaPixelConsentGrantedPushed?: boolean;
    __metaPixelConsentRevokedPushed?: boolean;
  }
}

export default function GoogleTagManager() {
  const [loadScripts, setLoadScripts] = useState(false);

  useEffect(() => {
    const load = () => {
      cleanup();
      setLoadScripts(true);
    };

    const timeout = window.setTimeout(load, LOAD_TIMEOUT_MS);
    const idleCallback = window.requestIdleCallback?.(load);

    function cleanup() {
      window.clearTimeout(timeout);
      if (idleCallback !== undefined) window.cancelIdleCallback(idleCallback);
      for (const event of interactionEvents) {
        window.removeEventListener(event, load, true);
      }
    }

    for (const event of interactionEvents) {
      window.addEventListener(event, load, { capture: true, passive: true });
    }

    return cleanup;
  }, []);

  useEffect(() => {
    const trackLinkClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      if (link.protocol === "tel:") {
        trackAnalyticsEvent({ event: "phone_click" });
      } else if (
        link.protocol === "https:" &&
        (link.hostname === "wa.me" || link.hostname === "api.whatsapp.com")
      ) {
        trackAnalyticsEvent({ event: "whatsapp_click" });
      }
    };

    document.addEventListener("click", trackLinkClick);
    return () => document.removeEventListener("click", trackLinkClick);
  }, []);

  useEffect(() => {
    const handleConsentAccepted = () => {
      window.__metaPixelConsentRevokedPushed = false;
      window.gtag?.("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
        functionality_storage: "granted",
        personalization_storage: "granted",
        security_storage: "granted",
      });

      if (!window.__metaPixelConsentGrantedPushed) {
        window.__metaPixelConsentGrantedPushed = true;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "meta_pixel_consent_granted" });
      }
    };

    const handleConsentDenied = () => {
      window.__metaPixelConsentGrantedPushed = false;
      window.gtag?.("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });

      if (!window.__metaPixelConsentRevokedPushed) {
        window.__metaPixelConsentRevokedPushed = true;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "meta_pixel_consent_revoked" });
      }
    };

    window.addEventListener("consent:accepted", handleConsentAccepted);
    window.addEventListener("consent:necessary", handleConsentDenied);
    window.addEventListener("consent:rejected", handleConsentDenied);
    return () => {
      window.removeEventListener("consent:accepted", handleConsentAccepted);
      window.removeEventListener("consent:necessary", handleConsentDenied);
      window.removeEventListener("consent:rejected", handleConsentDenied);
    };
  }, []);

  return (
    <>
      <script
        id="gtm-consent-defaults"
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var priorConsent = null;
  try {
    priorConsent = localStorage.getItem('cookie_consent_v1');
  } catch(e) {}

  if (priorConsent === 'accepted') {
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      functionality_storage: 'granted',
      personalization_storage: 'granted',
      security_storage: 'granted',
    });
    if (!window.__metaPixelConsentGrantedPushed) {
      window.__metaPixelConsentGrantedPushed = true;
      window.dataLayer.push({ event: 'meta_pixel_consent_granted' });
    }
  } else {
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
    });
  }
})();
          `,
        }}
      />
      <GoogleAnalytics loadScript={loadScripts} />
      {loadScripts && (
        <Script
          id="gtm-script"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
      )}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
