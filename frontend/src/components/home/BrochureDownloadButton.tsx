"use client";

import { useBrochureDownload } from "@/hooks/useBrochureDownload";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Programme } from "@/data/programmes-data/types";

const GlobalLoginModal = dynamic(
  () => import("@/components/shared/GlobalLoginModal"),
  { ssr: false, loading: () => <div /> }
);

interface BrochureDownloadButtonProps {
  programme: Programme;
}

export default function BrochureDownloadButton({ programme }: BrochureDownloadButtonProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const brochure = programme.layoutBanner?.brochure;
  const { downloadBrochure, downloadError } = useBrochureDownload(
    brochure,
    `pendingBrochureDownload_${programme.slug}`,
    setShowLoginModal,
  );

  if (!brochure?.downloadUrl) return null;

  return (
    <>
      <button
        onClick={(event) => {
          event.preventDefault();
          downloadBrochure();
        }}
        className="w-full md:w-auto cursor-pointer bg-[#222222] hover:bg-[#000000] text-white py-2.5 px-10 md:px-10 flex items-center justify-center gap-2 font-semibold text-sm md:text-xs transition-all duration-300 whitespace-nowrap"
        aria-label={`Download ${programme.card.title} brochure`}
        type="button"
      >
        <span>Brochure</span>
        <img loading="lazy" decoding="async" src="/Charters-icon/download.svg"
          alt="Download"
          aria-hidden="true"
          width={15}
          height={15}
          className=" w-[14px] h-[14px] object-contain"
        />
      </button>

      {downloadError}
      {showLoginModal && (
        <GlobalLoginModal
          isOpen={showLoginModal}
          stayOnPage
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </>
  );
}
