"use client";

import { useState, useEffect } from "react";
import { ETHICAL_BANNER_TEXT } from "@/lib/constants";

export default function EthicalBanner() {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("chilli-banner-dismissed");
    setDismissed(stored === "true");
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("chilli-banner-dismissed", "true");
  };

  if (dismissed) return null;

  return (
    <div
      className="bg-calm-50 border-b border-calm-200 animate-fade-in"
      role="banner"
      aria-label="Ethical design notice"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-start gap-3">
          <span className="text-calm-600 mt-0.5 flex-shrink-0">ℹ️</span>
          <p className="text-xs text-calm-800 leading-relaxed flex-1">
            {ETHICAL_BANNER_TEXT}
          </p>
          <button
            onClick={handleDismiss}
            className="text-calm-500 hover:text-calm-700 p-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-calm-300 rounded"
            aria-label="Dismiss ethical design notice"
          >
            <svg
              className="w-4 h-4"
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
      </div>
    </div>
  );
}
