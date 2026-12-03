
"use client";

import { useFileDownload } from "@/hooks/useFileDownload";

import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import { desktopHeroImage, desktopHeroMedia, mobileHeroImage, mobileHeroSrcSet } from "./hero-images";

const GlobalLoginModal = dynamic(() => import("@/components/shared/GlobalLoginModal"), { ssr: false, loading: () => <div /> });

const heroData = {
  cta: {
    buttonText: "Placement Report",
    buttonAriaLabel: "2025 Placement Report",
  },
};

function ChartersUnionHero() {
  const { download, downloadError } = useFileDownload();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      {downloadError}
      <div className="h-[44px] md:h-[80px]" />
      <section
        className="relative w-full h-auto overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Banner */}
        <button
          type="button"
          aria-label="Book free 1:1 career counselling"
          className="absolute top-[10%] md:top-[20%] left-1/2 -translate-x-1/2 z-10 w-max max-w-[95%] cursor-pointer transition-transform hover:scale-[1.02] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B30437] focus-visible:ring-offset-2"
          onClick={() => {
            setIsLoginModalOpen(true);
            document.body.style.overflow = 'hidden';
          }}
        >
          <div className="bg-[#222222] border border-gray-200 p-[2px] flex items-center gap-1 sm:gap-1.5 w-full">
            <div className="bg-white text-[#222222] px-1 py-[2px] text-[8px] sm:text-[12px] md:text-[12px] font-bold tracking-wide shrink-0">
              Free!
            </div>
            <div className="text-white text-[10px] sm:text-[12px] md:text-[12px] font-semibold flex items-center justify-center whitespace-nowrap gap-0.5">
              <span>1:1 Career Counselling with CareerPathx™</span>
            </div>
            <div className="px-[2px] sm:px-[2px] flex items-center justify-center shrink-0">

            </div>
          </div>
        </button>

        <div className="relative w-full aspect-[375/667] sm:aspect-[4/3] md:aspect-[1920/940] max-h-[85vh] overflow-hidden [container-type:size]">
          {/* Keep the backing aligned to the artwork as it scales and crops. */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-[515/698] w-[min(100cqw,73.782cqh)] md:aspect-[1280/525] md:w-[max(100cqw,243.81cqh)] [container-type:inline-size]">
            <picture>
              <source
                media={desktopHeroMedia}
                srcSet={desktopHeroImage}
                width={1280}
                height={525}
              />
              <img
                src={mobileHeroImage}
                srcSet={mobileHeroSrcSet}
                sizes="100vw"
                width={515}
                height={698}
                alt=""
                fetchPriority="high"
                decoding="sync"
                className="absolute inset-0 h-full w-full"
              />
            </picture>

            <div className="pointer-events-none absolute inset-0 text-center text-black">
              <div aria-hidden="true" className="absolute inset-0 [&>span]:absolute [&>span]:bg-white [&>span]:shadow-[0_0_0.9cqw_0.6cqw_white]">
                <span className="inset-x-[7%] top-[14.7%] h-[18.6%] md:inset-x-[37%] md:top-[33.2%] md:h-[4%]" />
                <span className="hidden md:block md:inset-x-[33.7%] md:top-[41.7%] md:h-[7.3%]" />
                <span className="hidden md:block md:inset-x-[31.9%] md:top-[50.7%] md:h-[7.1%]" />
              </div>
              <div className="absolute inset-x-[5%] top-[14.8%] md:inset-x-[31.5%] md:top-[33.4%]">
                <p className="font-serif text-[clamp(0.875rem,4cqw,1.5rem)] leading-tight font-bold italic md:text-[clamp(0.875rem,1.6cqw,2rem)]">
                  Making Accountants &amp; Marketers
                </p>
                <h1 id="hero-heading" className="mt-[2.5cqw] font-serif text-[clamp(1.375rem,7.5cqw,2.75rem)] leading-none font-bold italic md:mt-[1.35cqw] md:text-[clamp(1.5rem,2.9cqw,3.75rem)]">
                  AI-Powered Job-Ready
                </h1>
                <p className="mx-auto mt-[2.4cqw] max-w-[83cqw] text-[clamp(0.6875rem,2.55cqw,1rem)] leading-tight md:mt-[1.05cqw] md:text-[clamp(0.6875rem,1.2cqw,1.375rem)]">
                  The process of planning, organizing, leading, and controlling an organization's resources to achieve its goals effectively.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden absolute bottom-[8%] left-0 right-0 z-10 flex justify-center px-4 sm:px-4 md:px4">
          <div className="flex flex-col gap-2 sm:gap-3 items-center justify-center w-full w-full">

            {/* JOIN WEBINAR BUTTON */}
            <button
              aria-label={heroData.cta.buttonAriaLabel}
              onClick={() => download("https://res.cloudinary.com/ducgcl4dg/image/upload/v1784611644/charters-placement-report-2026_gyuu4p.avif", "charters-placement-report-2025.avif")}
              className="w-full bg-[#B30437] hover:bg-[#222222] text-white cursor-pointer py-3 px-3 text-[11px] sm:text-xs font-medium transition-all duration-300 whitespace-nowrap"
            >
              {heroData.cta.buttonText}
            </button>

            {/* TRACK CAREER BUTTON */}
            <Link
              href="/career-path"
              className="inline-flex items-center justify-center w-full bg-white hover:bg-[#efefef] cursor-pointer text-black py-3 px-2 border border-black text-[11px] sm:text-xs font-medium transition-all duration-300 whitespace-nowrap"
            >
              Track Your Career Path
            </Link>

          </div>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex absolute bottom-[22%] left-0 right-0 z-10 justify-center">
          <div className="flex flex-row gap-4 items-center">

            {/* JOIN WEBINAR BUTTON */}
            <button
              aria-label={heroData.cta.buttonAriaLabel}
              onClick={() => download("https://res.cloudinary.com/ducgcl4dg/image/upload/v1784611644/charters-placement-report-2026_gyuu4p.avif", "charters-placement-report-2025.avif")}
              className="bg-[#B30437] hover:bg-[#B30437] text-white cursor-pointer py-1.5 px-10 text-sm font-medium transition-all duration-300 hover:scale-105"
            >
              {heroData.cta.buttonText}
            </button>

            {/* TRACK CAREER BUTTON */}
            <Link
              href="/career-path"
              className="inline-flex items-center justify-center bg-white hover:bg-[#F6F4F2] cursor-pointer text-black py-1.5 px-8 border border-black text-sm font-medium transition-all duration-300 hover:scale-105"
            >
              Track Your Career Path
            </Link>

          </div>
        </div>

        {isLoginModalOpen && (
          <GlobalLoginModal
            isOpen={isLoginModalOpen}
            onClose={() => {
              setIsLoginModalOpen(false);
              document.body.style.overflow = 'auto';
            }}
          />
        )}
      </section>
    </>
  );
}

export default ChartersUnionHero;
