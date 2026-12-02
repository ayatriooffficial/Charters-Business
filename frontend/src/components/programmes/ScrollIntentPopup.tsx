"use client";

import { lazy, Suspense, useCallback, useEffect, useState } from "react";

const ScrollIntentModal = lazy(() => import("./ScrollIntentModal"));

export default function ScrollIntentPopup() {
  const [hasIntent, setHasIntent] = useState(false);

  const dismiss = useCallback(() => setHasIntent(false), []);

  useEffect(() => {
    if (hasIntent || sessionStorage.getItem("scrollPopupShown")) return;

    let lastScrollY = window.scrollY;
    let triggerPointY: number | undefined;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const depth = (scrollY + window.innerHeight) / document.documentElement.scrollHeight;

      if (triggerPointY === undefined && depth > 0.9) {
        triggerPointY = scrollY;
      }

      if (triggerPointY !== undefined) {
        if (scrollY < lastScrollY && triggerPointY - scrollY > 50) {
          window.removeEventListener("scroll", handleScroll);
          setHasIntent(true);
        } else if (scrollY > lastScrollY) {
          triggerPointY = scrollY;
        }
      }

      lastScrollY = scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasIntent]);

  if (!hasIntent) return null;

  return (
    <Suspense fallback={null}>
      <ScrollIntentModal onClose={dismiss} />
    </Suspense>
  );
}
