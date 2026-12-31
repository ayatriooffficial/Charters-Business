"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import ModalBackdrop from "@/components/shared/ModalBackdrop";

const ChartersInterviewAi = dynamic(
  () => import("@/components/home/Chartersinterview_ai"),
  { ssr: false, loading: () => <div /> }
);

interface GlobalLoginModalProps {
  isOpen: boolean;
  stayOnPage?: boolean;
  onClose: () => void;
}

export default function GlobalLoginModal({ isOpen, onClose, stayOnPage }: GlobalLoginModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const handleClose = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onClose();
    document.body.style.overflow = "";
  };

  const modalContent = (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-[9999] bg-[rgba(0,0,0,0.2)] overflow-y-auto">
      <ModalBackdrop onClick={handleClose} />
      <div className="w-full max-w-[440px] md:w-[95%] md:max-w-[780px] lg:w-[85%] lg:max-w-[1000px] h-auto max-h-[90dvh] flex flex-col relative z-[99999] my-auto">
        <button
          onClick={handleClose}
          aria-label="Close login modal"
          className="absolute cursor-pointer p-2 top-3 right-3 z-50 bg-[#efefef] hover:bg-[#cccccc] rounded-full w-8 h-8 flex items-center justify-center transition-all border border-gray-100"
        >
          <Image src="/Charters-icon/Cancel.svg" alt="Close" width={24} height={24} className="opacity-70 hover:opacity-100 transition-opacity" />
        </button>
        <div className="w-full max-h-[90dvh] overflow-y-auto rounded-xl shadow-2xl bg-white">
          <ChartersInterviewAi stayOnPage={stayOnPage} />
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
