"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { useFileDownload } from "./useFileDownload";

export type BrochureFile = { downloadUrl: string; downloadFilename: string };

export function useBrochureDownload(
  brochure: BrochureFile | undefined,
  pendingKey: string,
  setShowLoginModal: (open: boolean) => void,
) {
  const { user } = useAuth();
  const { download, downloadError } = useFileDownload();
  const { downloadUrl, downloadFilename } = brochure ?? {};

  useEffect(() => {
    if (!user || !downloadUrl || !downloadFilename) return;
    if (sessionStorage.getItem(pendingKey) !== "true") return;

    sessionStorage.removeItem(pendingKey);
    setShowLoginModal(false);
    document.body.style.overflow = "";
    void download(downloadUrl, downloadFilename);
  }, [user, downloadUrl, downloadFilename, pendingKey, setShowLoginModal, download]);

  const downloadBrochure = () => {
    if (!downloadUrl || !downloadFilename) return;
    if (/\.pdf$/i.test(downloadFilename)) {
      trackAnalyticsEvent({ event: "brochure_download", file_name: downloadFilename });
    }
    if (user) {
      void download(downloadUrl, downloadFilename);
      return;
    }

    sessionStorage.setItem(pendingKey, "true");
    setShowLoginModal(true);
    document.body.style.overflow = "hidden";
  };

  return { downloadBrochure, downloadError };
}
