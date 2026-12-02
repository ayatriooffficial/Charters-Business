"use client";

import { useFileDownload } from "@/hooks/useFileDownload";
import { useBrochureDownload } from "@/hooks/useBrochureDownload";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

import BannerBlock from "./BannerBlock";
import { useAuth } from "@/context/AuthContext";
import dynamic from "next/dynamic";
import { getProgrammeBySlug, ProgramKey } from "@/data/programmes-data";

const GlobalLoginModal = dynamic(
  () => import("@/components/shared/GlobalLoginModal"),
  { ssr: false, loading: () => <div /> }
);

interface LayoutBannerProps {
  type: "placement" | "brochure" | "advisor";
}

export default function LayoutBanner({ type }: LayoutBannerProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const [showLoginModal, setShowLoginModal] = useState(false);

  // Normalize pathname to check which course we are on (CBA, DGM, TBM)
  const normalizedPath = pathname ? decodeURIComponent(pathname) : "";
  const cleanPath = normalizedPath.toLowerCase().replace(/\/$/, "") || "/";

  const isCba = cleanPath.includes("certified-business-accountant");
  const isDgm = cleanPath.includes("digital-growth");
  const isTbm = cleanPath.includes("technology");

  // Handle auto-call after login
  useEffect(() => {
    if (user) {
      const pendingCall = sessionStorage.getItem("pendingAdvisorCall");
      if (pendingCall) {
        sessionStorage.removeItem("pendingAdvisorCall");
        console.log("[LayoutBanner] User authenticated. Triggering advisor call.");
        window.location.href = `tel:${pendingCall}`;
        setShowLoginModal(false);
        document.body.style.overflow = "";
      }
    }
  }, [user]);

  let programKey: ProgramKey | null = null;
  if (isCba) programKey = "certified-business-accountant";
  else if (isDgm) programKey = "digital-growth-and-marketing";
  else if (isTbm) programKey = "technology-and-business-management";

  const programmeData = programKey ? getProgrammeBySlug(programKey) : null;
  const bannerConfig = programmeData?.layoutBanner;

  // Label shown on the paper layer of the book animation on hover
  const imageHoverLabel =
    type === "placement"
      ? "Placement Report 2025"
      : isCba
      ? "CBA™ Brochure"
      : isDgm
      ? "DGM Brochure"
      : isTbm
      ? "TBM Brochure"
      : "Course Brochure";

  const fallbackBrochure = {
    imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784656491/charters-placement-report_yj1uj9.avif",
    imageAlt: "Charters Union Career Report 2025",
    programName: "Charters' Union Curriculum",
    subtext: "AI-First Curriculums • 4-6 Month Paid Internships • Global Placements",
    buttonText: "Download Brochure",
    downloadUrl: "",
    downloadFilename: "charters-union-general-brochure.avif"
  };

  const fallbackPlacement = {
    imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784656491/charters-placement-report_yj1uj9.avif",
    imageAlt: "Charters Union Career Report 2025",
    heading: {
      highlight1: " 97%'",
      text1: " of students secured full time job offer by their ",
      highlight2: "4",
      text2: "th month of Internship, with \nthe highest CTC being ",
      highlight3: " ₹12",
      text3: "lakhs/month."
    },
    subtext: "100% Internship Rate • Average Salary Jump 2.35x • Proven track record verified by MarketQuation.",
    buttonText: "Placement Report",
    downloadUrl: "",
    downloadFilename: "charters-placement-report-2025.avif"
  };

  const fallbackAdvisor = {
    heading: "Ready to join ChartersUnion and take your first step towards success?",
    buttonText: "Talk to an advisor",
    phoneNumber: "+919836465083"
  };

  const currentBanner = type === "placement"
    ? (bannerConfig?.placement || fallbackPlacement)
    : type === "advisor"
      ? (bannerConfig?.advisor || fallbackAdvisor)
      : (bannerConfig?.brochure || fallbackBrochure);

  const { download, downloadError } = useFileDownload();
  const brochure = bannerConfig?.brochure || fallbackBrochure;
  const { downloadBrochure, downloadError: brochureDownloadError } = useBrochureDownload(
    type === "brochure" ? brochure : undefined,
    "pendingBrochureDownload",
    setShowLoginModal,
  );

  const handleDownloadPlacementReport = (e: React.MouseEvent) => {
    e.stopPropagation();
    const banner = bannerConfig?.placement || fallbackPlacement;
    void download(banner.downloadUrl, banner.downloadFilename);
  };

  const handleDownloadBrochure = (e: React.MouseEvent) => {
    e.stopPropagation();
    downloadBrochure();
  };

  const handleCallAdvisor = (e: React.MouseEvent) => {
    e.stopPropagation();
    const phone = "phoneNumber" in currentBanner ? currentBanner.phoneNumber : "";
    if (user) {
      console.log("[LayoutBanner] Logged in user calling advisor");
      window.location.href = `tel:${phone}`;
    } else {
      console.log("[LayoutBanner] Anonymous user click call. Prompting login.");
      sessionStorage.setItem("pendingAdvisorCall", phone as string);
      setShowLoginModal(true);
      document.body.style.overflow = "hidden";
    }
  };

  return (
    <>
      <div className="w-full">
        <div className="max-w-[85rem] mx-auto bg-white p-2 sm:p-4">
          <BannerBlock
            imageSrc={type !== "advisor" && "imageSrc" in currentBanner ? currentBanner.imageSrc : undefined}
            imageAlt={type !== "advisor" && "imageAlt" in currentBanner ? currentBanner.imageAlt : ""}
            imageHoverLabel={type !== "advisor" ? imageHoverLabel : undefined}
            title={
              type === "placement" && "heading" in currentBanner && typeof currentBanner.heading === "object" ? (
                <>
                  <strong>{currentBanner.heading.highlight1}</strong>
                  {currentBanner.heading.text1}
                  <strong>{currentBanner.heading.highlight2}</strong>
                  {currentBanner.heading.text2.split('\n').map((line, i, arr) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < arr.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                  <strong>{currentBanner.heading.highlight3}</strong>
                  {currentBanner.heading.text3}
                </>
              ) : type === "advisor" && "heading" in currentBanner && typeof currentBanner.heading === "string" ? (
                currentBanner.heading
              ) : "programName" in currentBanner ? (
                `Download ${currentBanner.programName} Brochure`
              ) : null
            }
            subtitle={
              "subtext" in currentBanner ? currentBanner.subtext : undefined
            }
            actionButton={
              type === "placement" ? (
                "downloadUrl" in currentBanner && currentBanner.downloadUrl && <button
                  onClick={handleDownloadPlacementReport}
                  className="bg-[#222222] cursor-pointer text-sm text-white px-8 py-2.5 font-semibold flex items-center gap-2 hover:bg-[#202124] transition-colors"
                >
                  <span>{currentBanner.buttonText}</span>
                  <img
                    loading="lazy" decoding="async"
                    src="/Charters-icon/download.svg"
                    width={16}
                    height={16}
                    alt="Download Icon"
                    className="w-4 h-4 object-contain"
                  />
                </button>
              ) : type === "advisor" && "phoneNumber" in currentBanner ? (
                <button
                  onClick={handleCallAdvisor}
                  className="bg-[#222222] cursor-pointer text-sm text-white px-8 py-2.5 font-semibold flex items-center gap-2 hover:bg-[#202124] transition-colors"
                >
                  <span>{currentBanner.buttonText}</span>
                </button>
              ) : (
                brochure.downloadUrl && <button
                  onClick={handleDownloadBrochure}
                  className="bg-[#222222] cursor-pointer text-sm text-white px-8 py-2.5 font-semibold flex items-center gap-2 hover:bg-[#202124] transition-colors"
                >
                  <span>{currentBanner.buttonText}</span>
                  <img
                    loading="lazy" decoding="async"
                    src="/Charters-icon/download.svg"
                    width={16}
                    height={16}
                    alt="Download Icon"
                    className="w-4 h-4 object-contain"
                  />
                </button>
              )
            }
          />
        </div>
      </div>

      {downloadError}
      {brochureDownloadError}
      {/* Login Modal for Brochure Download */}
      <GlobalLoginModal
        isOpen={showLoginModal}
        stayOnPage={type === "brochure"}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
}
