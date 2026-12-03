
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

const placements = {
  aqbal: {
    name: "AQBAL H",
    university: "Calcutta Uni",
    role: "Associate Accountant",
    employer: "Hub",
    country: "United Arab Emirates",
  },
  susmita: {
    name: "SUSMITA B",
    university: "Techno India",
    role: "Product Engineer",
    employer: "mosaic WELLNESS",
    country: "Singapore",
  },
} as const;

function PlacementCard({ student, className }: {
  student: keyof typeof placements;
  className: string;
}) {
  const { name, university, role, employer, country } = placements[student];

  return (
    <div className={`pointer-events-none absolute w-[10em] rounded-[0.5em] bg-white p-[0.7em] text-left leading-tight text-black shadow-sm [text-shadow:none] ${className}`}>
      <p className="font-bold">{name}</p>
      <p className="mt-[0.25em] flex items-center gap-[0.4em] text-[0.68em]">
        <span className="shrink-0">{university}</span>
        <span aria-hidden="true">↗</span>
        <span>{role}</span>
      </p>
      <p className="mt-[0.35em] flex items-center justify-between gap-[0.4em] font-bold">
        {student === "aqbal" ? (
          <span className="text-[1.55em] leading-none">{employer}</span>
        ) : (
          <span className="text-[0.95em] leading-none text-[#25604e]">
            mosaic <span className="block text-[0.55em] tracking-wider">WELLNESS</span>
          </span>
        )}
        <svg role="img" aria-label={country} viewBox="0 0 30 20" className="h-[1.1em] w-[1.65em] shrink-0">
          {student === "aqbal" ? (
            <>
              <path fill="#fff" d="M0 0h30v20H0z" />
              <path fill="#00843d" d="M0 0h30v7H0z" />
              <path fill="#000" d="M0 13h30v7H0z" />
              <path fill="#e4002b" d="M0 0h8v20H0z" />
            </>
          ) : (
            <>
              <path fill="#fff" d="M0 0h30v20H0z" />
              <path fill="#ef3340" d="M0 0h30v10H0z" />
              <path fill="#fff" d="M7 1.3a3.8 3.8 0 1 0 0 7.4 3.9 3.9 0 0 1 0-7.4ZM9 2h1v1H9zm2 2h1v1h-1zm-4 0h1v1H7zm1 3h1v1H8zm2 0h1v1h-1z" />
            </>
          )}
        </svg>
      </p>
    </div>
  );
}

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
                alt=""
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
                <h1 id="hero-heading" className="mt-[2.5cqw] font-serif text-[clamp(1.375rem,7.5cqw,2.75rem)] leading-none font-bold italic md:mt-[1.35cqw] md:text-[clamp(1.5rem,2.9cqw,3.75rem)]">
                  AI-Powered Job-Ready
                </h1>
                <p className="mx-auto mt-[2.4cqw] max-w-[83cqw] text-[clamp(0.6875rem,2.55cqw,1rem)] leading-tight md:mt-[1.05cqw] md:text-[clamp(0.6875rem,1.2cqw,1.375rem)]">
                  The process of planning, organizing, leading, and controlling an organization's resources to achieve its goals effectively.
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
                <PlacementCard student="aqbal" className="bottom-[5.8%] left-[10.9%] text-[0.8cqw]" />
                <PlacementCard student="susmita" className="bottom-[9.9%] right-[8.9%] text-[0.8cqw]" />
              </div>
            </div>
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden absolute bottom-[8%] left-0 right-0 z-10 flex justify-center px-4">
            <div className="relative flex w-full flex-col items-center justify-center gap-2 sm:gap-3">

              <PlacementCard
                student="susmita"
                className="bottom-full mb-2 right-[max(0px,calc(47cqw_-_35.4cqh_-_1rem))] text-[clamp(0.625rem,min(2.3cqw,1.697cqh),0.875rem)]"
              />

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
