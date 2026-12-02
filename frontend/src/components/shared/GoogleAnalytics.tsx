"use client";

import Script from "next/script";

export default function GoogleAnalytics({ loadScript }: { loadScript: boolean }) {
  return (
    <>
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FJRWDPGWBD');
          `,
        }}
      />
      {loadScript && (
        <Script
          id="gtag-script"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-FJRWDPGWBD"
        />
      )}
    </>
  );
}
