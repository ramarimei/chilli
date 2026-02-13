"use client";

import { CrisisDetectionResult } from "@/lib/types";
import { SEVERITY_CONFIG } from "@/lib/constants";
import SeverityBadge from "./SeverityBadge";

interface CrisisPromptProps {
  detection: CrisisDetectionResult;
  onDismiss: () => void;
  onViewResources: () => void;
}

export default function CrisisPrompt({
  detection,
  onDismiss,
  onViewResources,
}: CrisisPromptProps) {
  const config = SEVERITY_CONFIG[detection.severity];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up"
      role="alertdialog"
      aria-label="Support resources available"
      aria-live="polite"
    >
      <div className="max-w-2xl mx-auto p-4">
        <div
          className="rounded-2xl shadow-xl border p-6"
          style={{
            backgroundColor: "#fffcf8",
            borderColor: config.color + "30",
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <SeverityBadge
                  severity={detection.severity}
                  confidence={detection.confidence}
                  size="md"
                />
              </div>
              <p className="text-trust-800 text-sm leading-relaxed mb-4">
                It sounds like you might be going through something difficult.
                You don&apos;t have to face this alone — there are people who care
                and want to help.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={onViewResources}
                  className="rounded-xl bg-calm-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-calm-600 focus:outline-none focus:ring-2 focus:ring-calm-300 transition-colors"
                  aria-label="View support resources"
                >
                  View support resources
                </button>
                <button
                  onClick={onDismiss}
                  className="rounded-xl bg-trust-100 px-5 py-2.5 text-sm font-medium text-trust-600 hover:bg-trust-200 focus:outline-none focus:ring-2 focus:ring-trust-300 transition-colors"
                  aria-label="Dismiss this prompt"
                >
                  I&apos;m okay, thanks
                </button>
              </div>
            </div>
            <button
              onClick={onDismiss}
              className="text-trust-400 hover:text-trust-600 p-1 focus:outline-none focus:ring-2 focus:ring-trust-300 rounded"
              aria-label="Close"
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
        </div>
      </div>
    </div>
  );
}
