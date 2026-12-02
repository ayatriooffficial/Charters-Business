"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getCountdownData, type CountdownData } from "@/lib/utils/timer";

export default function NavbarCountdown({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const [countdown, setCountdown] = useState<CountdownData | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const getActiveSlug = (path: string) => {
      const decoded = decodeURIComponent(path);
      if (decoded.includes("certified-business-accountant")) return "certified-business-accountant";
      if (decoded.includes("digital-growth-and-marketing")) return "digital-growth-and-marketing";
      if (decoded.includes("technology-and-business-management")) return "technology-and-business-management";
      return "certified-business-accountant"; // default
    };

    const activeSlug = getActiveSlug(pathname);

    const updateNavbarTimer = () => {
      setCountdown(getCountdownData(activeSlug));
    };

    updateNavbarTimer();
    const interval = setInterval(updateNavbarTimer, 1000);
    return () => clearInterval(interval);
  }, [pathname, enabled]);

  return countdown ? (
    <div className="flex items-center gap-1">
      <span>Final Deadline:</span>
      <span>{countdown.dateStr}</span>
      <span className="font-medium text-black ml-1">Ends In:</span>
      <div className="flex items-center gap-0.5 font-bold">
        <span className="text-[#ff3b30] font-bold text-[14px]">{countdown.days}</span>
        <span className="text-black text-[13px] font-bold mr-0.5">D</span>
        <span className="text-black font-light text-[11px]">:</span>
        <span className="text-[#ff3b30] font-bold text-[14px]">{countdown.hours}</span>
        <span className="text-black text-[13px] font-medium mr-0.5">H</span>
        <span className="text-black font-light text-[11px]">:</span>
        <span className="text-[#ff3b30] font-bold text-[14px]">{countdown.minutes}</span>
        <span className="text-black text-[13px] font-medium mr-0.5">M</span>
        <span className="text-black font-light text-[11px]">:</span>
        <span className="text-[#ff3b30] font-bold text-[14px]">{countdown.seconds}</span>
        <span className="text-black text-[13px] font-medium">S</span>
      </div>
      <span className="mx-1.5 text-black text-[13px] font-medium">|</span>
      <span>Talk to Us:</span>
      <a
        href="tel:+918910204292"
        className="font-bold text-[14px] text-[#222222] hover:text-black transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        +91 8910204292
      </a>
    </div>
  ) : (
    <p className="m-0">Loading Deadline...</p>
  );
}
