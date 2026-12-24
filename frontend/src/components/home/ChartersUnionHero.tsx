
"use client";

import { useFileDownload } from "@/hooks/useFileDownload";

import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import { desktopHeroImage, desktopHeroMedia, mobileHeroImage, mobileHeroSrcSet } from "./hero-images";

const GlobalLoginModal = dynamic(() => import("@/components/shared/GlobalLoginModal"), { ssr: false, loading: () => <div /> });

const heroData = {

  availableBadge: "Available Now",
  title: "Job-Oriented Accounting & Digital Marketing Courses with Paid Internship in kolkata",
  description:
    "Kolkata's AI-first Job Ready training institute. 3 programs: Certified Business Accountant, Digital Growth & Marketing, Technology & Business Management. AICPA/ACCA/HBS/Google aligned. 4–6 month paid internship in 7 countries. Corporate English. AI interview coaching. Placement support. Book free democlass.",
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
      <div className="h-[52px] md:h-[80px]" />
      <section
        className="relative w-full h-auto overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <h1 id="hero-heading" className="sr-only">
          {heroData.title}
        </h1>

        {/* Mobile Hero — recreated to match reference composition */}
        <div className="md:hidden w-full">
          <div className="relative w-full aspect-[515/648] overflow-hidden [container-type:inline-size]">
            <img
              src={mobileHeroImage}
              srcSet={mobileHeroSrcSet}
              sizes="100vw"
              width={515}
              height={698}
              alt="Job-Oriented Accounting & Digital Marketing Courses in Kolkata with a Paid Internship"
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />

            {/* Promotional Badge — centered inside upper arch band */}
            <button
              type="button"
              aria-label="Book free 1:1 career counselling"
              className="absolute top-[5.6%] left-1/2 -translate-x-1/2 z-10 w-max max-w-[92%] cursor-pointer transition-transform hover:scale-[1.02] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B30437] focus-visible:ring-offset-2"
              onClick={() => {
                setIsLoginModalOpen(true);
                document.body.style.overflow = "hidden";
              }}
            >
              <div className="bg-[#222222] border border-gray-200 p-[2.5px] flex items-center gap-[1.4cqw]">
                <span className="bg-white text-[#222222] px-[1.5cqw] py-[0.55cqw] text-[clamp(0.5rem,2.5cqw,0.6875rem)] leading-none font-bold tracking-wide shrink-0">
                  Free!
                </span>
                <span className="text-white pr-[1.5cqw] text-[clamp(0.5625rem,2.8cqw,0.75rem)] leading-none font-semibold whitespace-nowrap">
                  1:1 Career Counselling with CareerPathx™
                </span>
              </div>
            </button>

            {/* Heading & Description — pinned proportionally to the artwork */}
            <div className="pointer-events-none absolute inset-x-[4%] top-[12.5%] z-10 text-center text-black">
              <p className="font-serif text-[clamp(0.875rem,4.3cqw,1.25rem)] leading-tight font-bold italic">
                Making Accountants &amp; Marketers
              </p>
              <h2 className="mt-[1.8cqw] font-serif text-[clamp(1.5rem,7.5cqw,2.4rem)] leading-[1.02] font-bold italic">
                AI-Powered Job-Ready
              </h2>
              <p className="mx-auto mt-[1.6cqw] max-w-[86cqw] text-[clamp(0.6875rem,2.75cqw,0.85rem)] leading-[1.28]">
                The process of planning, organizing, leading, and controlling an organization&apos;s resources to achieve its goals effectively.
              </p>
            </div>

            {/* Placement Report button — positioned OVER the hero image */}
            <div className="absolute bottom-[3.8%] inset-x-[3%] z-10">
              <button
                aria-label={heroData.cta.buttonAriaLabel}
                onClick={() => download("https://res.cloudinary.com/ducgcl4dg/image/upload/v1784611644/charters-placement-report-2026_gyuu4p.avif", "charters-placement-report-2025.avif")}
                className="w-full bg-[#B30437] hover:bg-[#222222] text-white cursor-pointer py-[3.2cqw] px-3 text-[clamp(0.75rem,3.3cqw,0.875rem)] font-semibold transition-all duration-300 whitespace-nowrap"
              >
                {heroData.cta.buttonText}
              </button>
            </div>
          </div>

          {/* Track Your Career Path button — positioned cleanly BELOW the hero image */}
          <div className="w-full px-[3%] pt-0 pb-2 [container-type:inline-size]">
            <Link
              href="/career-path"
              className="inline-flex items-center justify-center w-full bg-white hover:bg-[#efefef] cursor-pointer text-black py-[3.2cqw] px-3 border border-black text-[clamp(0.75rem,3.3cqw,0.875rem)] font-semibold transition-all duration-300 whitespace-nowrap"
            >
              Track Your Career Path
            </Link>
          </div>
        </div>

        {/* Desktop Hero — preserved unchanged */}
        <div className="hidden md:block">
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

          <div className="relative w-full aspect-[375/667] sm:aspect-[4/3] md:aspect-[1920/940] min-h-[min(125vw,32rem)] max-h-[85vh] overflow-hidden [container-type:size] md:min-h-0 md:max-h-[max(85vh,41.015625vw)]">
            {/* Use the artwork as the coordinate system for its overlays. */}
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
                  alt="Job-Oriented Accounting & Digital Marketing Courses in Kolkata with a Paid Internship"
                  fetchPriority="high"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full"
                />
              </picture>

              <div className="pointer-events-none absolute inset-0 text-center text-black">
                <div className="absolute inset-x-[5%] top-[14.8%] md:inset-x-[31.5%] md:top-[33.4%]">
                  <p className="font-serif text-[clamp(0.875rem,4cqw,1.5rem)] leading-tight font-bold italic md:text-[clamp(0.875rem,1.6cqw,2rem)]">
                    Making Accountants &amp; Marketers
                  </p>
                  <h2 className="mt-[2.5cqw] font-serif text-[clamp(1.375rem,7.5cqw,2.75rem)] leading-none font-bold italic md:mt-[1.35cqw] md:text-[clamp(1.5rem,2.9cqw,3.75rem)]">
                    AI-Powered Job-Ready
                  </h2>
                  <p className="mx-auto mt-[2.4cqw] max-w-[83cqw] text-[clamp(0.6875rem,2.55cqw,1rem)] leading-tight md:mt-[1.05cqw] md:text-[clamp(0.6875rem,1.2cqw,1.375rem)]">
                    The process of planning, organizing, leading, and controlling an organization&apos;s resources to achieve its goals effectively.
                  </p>
                </div>

                <div className="hidden md:block text-left leading-tight text-white [text-shadow:0_1px_3px_rgb(0_0_0/70%)]">
                  <div className="absolute bottom-[5.8%] left-[30.7%]">
                    <p className="text-[1.5cqw] font-medium">Subhash Das</p>
                    <p className="text-[1cqw]">CA, CPA(USA), CPA(AUS)</p>
                  </div>
                  <div className="absolute bottom-[6.1%] left-[58.8%]">
                    <p className="text-[1.5cqw] font-medium">Abijiet Banerjee</p>
                    <p className="text-[1cqw]">MBA(MIT), Ex CMO at Horizen</p>
                  </div>
                </div>
              </div>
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
