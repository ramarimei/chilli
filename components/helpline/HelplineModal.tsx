"use client";

import { useEffect, useRef } from "react";
import HelplinePanel from "./HelplinePanel";

interface HelplineModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopics?: string[];
}

export default function HelplineModal({
  isOpen,
  onClose,
  defaultTopics,
}: HelplineModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";

      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "";
        previousFocusRef.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Support resources"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-trust-900/30 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-warmth-50 rounded-2xl shadow-2xl animate-slide-up"
      >
        <div className="sticky top-0 flex items-center justify-between p-4 bg-warmth-50 border-b border-trust-100 rounded-t-2xl z-10">
          <div>
            <h2 className="text-lg font-semibold text-trust-800">
              Support Resources
            </h2>
            <p className="text-xs text-trust-500">
              You don&apos;t have to face this alone
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-trust-400 hover:text-trust-600 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-trust-300 transition-colors"
            aria-label="Close support resources"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="p-4">
          <HelplinePanel variant="inline" defaultTopics={defaultTopics} />
        </div>
      </div>
    </div>
  );
}
