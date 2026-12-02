"use client";

import { useFileDownload } from "@/hooks/useFileDownload";

import React from "react";

interface DownloadReportButtonProps {
  label: string;
  filename?: string;
  className?: string;
}

export default function DownloadReportButton({
  label,
  filename = "charters-careers-placement-report.avif",
  className = "inline-flex items-center bg-black px-6 sm:px-8 py-3 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:border-gray-400 transition-colors cursor-pointer",
}: DownloadReportButtonProps) {
  const { download, downloadError } = useFileDownload();
  const handleDownload = () => download("https://res.cloudinary.com/ducgcl4dg/image/upload/v1784611644/charters-placement-report-2026_gyuu4p.avif", filename);

  return (
    <>
      <button onClick={handleDownload} className={className} type="button">
        {label}
      </button>
      {downloadError}
    </>
  );
}
