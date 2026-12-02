"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import GoogleAnalytics from "./GoogleAnalytics";

const GTM_ID = "GTM-KJ2D3MLL";
const LOAD_TIMEOUT_MS = 3000;
const interactionEvents = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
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
    const handler = () => {
      window.gtag?.("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
        functionality_storage: "granted",
        personalization_storage: "granted",
        security_storage: "granted",
      });
    };

    window.addEventListener("consent:accepted", handler);
    return () => window.removeEventListener("consent:accepted", handler);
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
