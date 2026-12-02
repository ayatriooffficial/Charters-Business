"use client";

import dynamic from "next/dynamic";

const LazyCookieConsent = dynamic(
  () => import("@/components/shared/CookieConsent"),
  { ssr: false }
);

export default LazyCookieConsent;
