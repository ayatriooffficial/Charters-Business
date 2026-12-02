"use client";

import { useCallback, useState } from "react";
import Toast from "@/components/ui/Toast";

export function useFileDownload() {
  const [error, setError] = useState<string | null>(null);

  const download = useCallback(async (url: string, filename: string) => {
    if (!url) return;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Download returned HTTP ${response.status}`);
      }

      const blobUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      setError("Couldn’t download the file. Please try again.");
    }
  }, []);

  const downloadError = error && (
    <Toast message={error} type="error" onClose={() => setError(null)} />
  );

  return { download, downloadError };
}
