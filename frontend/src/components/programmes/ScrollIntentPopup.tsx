"use client";

import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SCROLL_TRIGGER_DEPTH = 0.6;
const ScrollIntentModal = lazy(() => import("./ScrollIntentModal"));

export default function ScrollIntentPopup() {
  const pathname = usePathname();
  const storageKey = `scrollPopupShown:${pathname}`;
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const hasIntent = openForPath === pathname;

  const dismiss = useCallback(() => setOpenForPath(null), []);

  useEffect(() => {
    if (hasIntent || sessionStorage.getItem(storageKey)) return;

    let triggered = false;

    const handleScroll = () => {
      if (triggered || sessionStorage.getItem(storageKey)) return;

      const scrollY = window.scrollY;
      const maxScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollY <= 0 || maxScrollable <= 0) return;

      const scrollProgress = scrollY / maxScrollable;
      if (scrollProgress >= SCROLL_TRIGGER_DEPTH) {
        triggered = true;
        window.removeEventListener("scroll", handleScroll);
        setOpenForPath(pathname);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasIntent, pathname, storageKey]);

  if (!hasIntent) return null;

  return (
    <Suspense fallback={null}>
      <ScrollIntentModal storageKey={storageKey} onClose={dismiss} />
    </Suspense>
  );
}
