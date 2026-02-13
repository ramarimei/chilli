"use client";

import { useState } from "react";
import HelplinePanel from "@/components/helpline/HelplinePanel";
import HelplineModal from "@/components/helpline/HelplineModal";

export default function WidgetPage() {
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState<"inline" | "modal">("inline");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-trust-800 mb-2">
          Embeddable Widget
        </h1>
        <p className="text-sm text-trust-500 max-w-2xl">
          Chilli&apos;s helpline panel can be embedded as an inline component or
          triggered as a modal. Preview both modes below, along with integration
          code snippets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Preview */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm font-semibold text-trust-800">
              Live Preview
            </h2>
            <div className="flex rounded-lg border border-trust-200 overflow-hidden">
              <button
                onClick={() => setViewMode("inline")}
                className={`px-3 py-1 text-xs transition-colors ${
                  viewMode === "inline"
                    ? "bg-calm-500 text-white"
                    : "bg-white text-trust-600 hover:bg-trust-50"
                }`}
                aria-pressed={viewMode === "inline"}
              >
                Inline
              </button>
              <button
                onClick={() => setViewMode("modal")}
                className={`px-3 py-1 text-xs transition-colors ${
                  viewMode === "modal"
                    ? "bg-calm-500 text-white"
                    : "bg-white text-trust-600 hover:bg-trust-50"
                }`}
                aria-pressed={viewMode === "modal"}
              >
                Modal
              </button>
            </div>
          </div>

          {viewMode === "inline" ? (
            <div className="rounded-2xl border border-trust-100 bg-white/80 p-4 shadow-sm">
              <HelplinePanel variant="inline" />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-trust-200 bg-trust-50/50 p-8 text-center">
              <p className="text-sm text-trust-600 mb-4">
                Click the button below to preview the modal widget
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="rounded-xl bg-calm-500 px-6 py-3 text-sm font-medium text-white hover:bg-calm-600 focus:outline-none focus:ring-2 focus:ring-calm-300 transition-colors"
              >
                Open Helpline Modal
              </button>
            </div>
          )}
        </div>

        {/* Integration Guide */}
        <div>
          <h2 className="text-sm font-semibold text-trust-800 mb-4">
            Integration Guide
          </h2>

          <div className="space-y-6">
            {/* Inline usage */}
            <div>
              <h3 className="text-xs font-medium text-trust-600 mb-2">
                1. Inline Panel
              </h3>
              <div className="code-block">
                <code>
                  <pre>{`import HelplinePanel from '@/components/helpline/HelplinePanel';

// Embed directly in your page
export default function SupportPage() {
  return (
    <div className="max-w-lg mx-auto">
      <HelplinePanel variant="inline" />
    </div>
  );
}`}</pre>
                </code>
              </div>
            </div>

            {/* Modal usage */}
            <div>
              <h3 className="text-xs font-medium text-trust-600 mb-2">
                2. Modal Trigger
              </h3>
              <div className="code-block">
                <code>
                  <pre>{`import { useState } from 'react';
import HelplineModal from '@/components/helpline/HelplineModal';

export default function ChatPage() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <button onClick={() => setShowHelp(true)}>
        Get Support
      </button>
      <HelplineModal
        isOpen={showHelp}
        onClose={() => setShowHelp(false)}
        defaultTopics={['suicidal_ideation']}
      />
    </>
  );
}`}</pre>
                </code>
              </div>
            </div>

            {/* API usage */}
            <div>
              <h3 className="text-xs font-medium text-trust-600 mb-2">
                3. Detection API
              </h3>
              <div className="code-block">
                <code>
                  <pre>{`// POST /api/analyze
const response = await fetch('/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: "user message text",
    conversationHistory: [
      { role: "user", content: "previous msg" },
      { role: "assistant", content: "response" }
    ]
  })
});

const { detection } = await response.json();
// detection.severity: "none"|"low"|"medium"|"high"|"critical"
// detection.category: "suicidal_ideation"|"self_harm"|...
// detection.confidence: 0.0-1.0
// detection.suggestedResponse: string`}</pre>
                </code>
              </div>
            </div>

            {/* Architecture note */}
            <div className="rounded-xl bg-calm-50 border border-calm-200 p-4">
              <h3 className="text-xs font-semibold text-calm-800 mb-2">
                Architecture Notes
              </h3>
              <ul className="text-xs text-calm-700 space-y-1.5 leading-relaxed">
                <li>
                  • Detection is <strong>contextual</strong> — Claude analyzes
                  conversation context, not keywords
                </li>
                <li>
                  • All helpline data is <strong>static JSON</strong> — no
                  external API calls for helpline lookup
                </li>
                <li>
                  • Analytics use <strong>localStorage</strong> — fully
                  client-side, no PII stored on servers
                </li>
                <li>
                  • Only dependency beyond Next.js:{" "}
                  <strong>@anthropic-ai/sdk</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <HelplineModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}
