"use client";

import { useEffect } from "react";
import { hasTrackingConsent } from "@/lib/Tracking";
import { initMetaPixel, revokeMetaPixelConsent } from "@/lib/meta-pixel";

export default function MetaPixel() {
  useEffect(() => {
    const handleConsentAccepted = () => {
      initMetaPixel();
    };

    const handleConsentRevoked = () => {
      revokeMetaPixelConsent();
    };

    try {
      if (hasTrackingConsent()) {
        initMetaPixel();
      }
    } catch {
      // Unavailable storage must not interrupt page rendering.
    }

    window.addEventListener("consent:accepted", handleConsentAccepted);
    window.addEventListener("consent:necessary", handleConsentRevoked);
    window.addEventListener("consent:rejected", handleConsentRevoked);

    return () => {
      window.removeEventListener("consent:accepted", handleConsentAccepted);
      window.removeEventListener("consent:necessary", handleConsentRevoked);
      window.removeEventListener("consent:rejected", handleConsentRevoked);
    };
  }, []);

  return null;
}
