"use client";

import { useBrochureDownload, type BrochureFile } from "@/hooks/useBrochureDownload";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/AuthContext";

const GlobalLoginModal = dynamic(
  () => import("@/components/shared/GlobalLoginModal"),
  { ssr: false, loading: () => <div /> }
);

interface ProgramHeroActionsProps {
  brochure?: BrochureFile;
  slug: string;
  actions?: {
    primaryText: string;
    secondaryText: string;
  };
}

const ProgramHeroActions = ({ actions, brochure, slug }: ProgramHeroActionsProps) => {
  const { user, navigateToRemoteDashboard } = useAuth();

  const [showInterviewAI, setShowInterviewAI] = useState(false);
  const [showBrochureLogin, setShowBrochureLogin] = useState(false);
  const { downloadBrochure, downloadError } = useBrochureDownload(
    brochure,
    `pendingHeroBrochureDownload_${slug}`,
    setShowBrochureLogin,
  );


  const handleAction = () => {
    if (user) {
      navigateToRemoteDashboard("/dashboard");
      return;
    }

    setShowInterviewAI(true);
    document.body.style.overflow = "hidden";
  };

  const handleClose = () => {
    setShowInterviewAI(false);
    setShowBrochureLogin(false);
    document.body.style.overflow = "";
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-8">
        {brochure?.downloadUrl && (
          <button
            onClick={downloadBrochure}
            className="flex items-center justify-center gap-2 bg-white border border-black hover:bg-[#F6F4F2] text-black px-4 sm:px-6 py-2 text-sm font-semibold transition-all duration-300 transform hover:scale-105 flex-shrink-0"
          >
            {actions?.secondaryText}
          </button>
        )}

        <button
          onClick={handleAction}
          className="flex items-center justify-center gap-2 bg-[#222222] hover:bg-[#000000] text-white px-4 sm:px-6 py-2 text-sm font-semibold transition-all duration-300 transform hover:scale-105 flex-shrink-0"
        >
          {actions?.primaryText}
        </button>
      </div>

      {downloadError}
      {(showInterviewAI || showBrochureLogin) && (
        <GlobalLoginModal
          isOpen={showInterviewAI || showBrochureLogin}
          stayOnPage={showBrochureLogin}
          onClose={handleClose}
        />
      )}
    </>
  );
};

export default ProgramHeroActions;