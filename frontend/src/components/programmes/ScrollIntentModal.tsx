"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import GlobalLoginModal from "@/components/shared/GlobalLoginModal";

export default function ScrollIntentModal({
  storageKey,
  onClose,
}: {
  storageKey: string;
  onClose: () => void;
}) {
  const { authReady, user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      onClose();
      return;
    }

    sessionStorage.setItem(storageKey, "true");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setIsOpen(true);

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [authReady, onClose, storageKey, user]);

  if (user || !isOpen) return null;

  return <GlobalLoginModal isOpen={isOpen} onClose={onClose} />;
}
