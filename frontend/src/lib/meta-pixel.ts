import { CONSENT_KEY } from "@/lib/Tracking";

export const META_PIXEL_ID = "2435383077195491";
const META_PIXEL_SCRIPT_SRC = "https://connect.facebook.net/en_US/fbevents.js";

type FbqFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
    __metaPixelInitialized?: boolean;
    __metaPixelInitialPageViewFired?: boolean;
  }
}

/**
 * Runs synchronously in <head> before React hydration.
 * Only loads fbevents.js, initializes the Pixel, and fires the initial PageView
 * if the visitor has already accepted cookies (cookie_consent_v1 === "accepted").
 *
 * The unconditional <noscript> <img> fallback is intentionally omitted because
 * consent lives in localStorage and requires JavaScript — firing a <noscript>
 * pixel would send tracking requests to Meta before consent can be checked.
 */
export const META_PIXEL_HEAD_SCRIPT = `(function() {
  var priorConsent = null;
  try {
    priorConsent = localStorage.getItem('${CONSENT_KEY}');
  } catch (e) {}
  if (priorConsent !== 'accepted') return;
  if (window.__metaPixelInitialized) return;
  window.__metaPixelInitialized = true;

  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  '${META_PIXEL_SCRIPT_SRC}');

  window.fbq('consent', 'grant');
  window.fbq('init', '${META_PIXEL_ID}');
  if (!window.__metaPixelInitialPageViewFired) {
    window.__metaPixelInitialPageViewFired = true;
    window.fbq('track', 'PageView');
  }
})();`;

export function initMetaPixel(): void {
  if (typeof window === "undefined") return;

  if (window.__metaPixelInitialized) {
    window.fbq?.("consent", "grant");
    return;
  }

  window.__metaPixelInitialized = true;

  if (!window.fbq) {
    const n: FbqFunction = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue?.push(args);
      }
    };
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    window.fbq = n;
    if (!window._fbq) window._fbq = n;

    const script = document.createElement("script");
    script.async = true;
    script.src = META_PIXEL_SCRIPT_SRC;
    const firstScript = document.getElementsByTagName("script")[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  }

  window.fbq("consent", "grant");
  window.fbq("init", META_PIXEL_ID);

  if (!window.__metaPixelInitialPageViewFired) {
    window.__metaPixelInitialPageViewFired = true;
    window.fbq("track", "PageView");
  }
}

export function revokeMetaPixelConsent(): void {
  if (typeof window === "undefined") return;
  if (window.__metaPixelInitialized) {
    window.fbq?.("consent", "revoke");
  }
}
