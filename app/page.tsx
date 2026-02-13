"use client";

import { useState } from "react";
import ChatInterface from "@/components/chat/ChatInterface";
import CrisisPrompt from "@/components/crisis/CrisisPrompt";
import HelplineModal from "@/components/helpline/HelplineModal";
import { useChat } from "@/hooks/useChat";

export default function HomePage() {
  const {
    messages,
    isLoading,
    currentDetection,
    showCrisisPrompt,
    error,
    sendMessage,
    dismissCrisisPrompt,
  } = useChat();
  const [showHelplineModal, setShowHelplineModal] = useState(false);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-trust-800 mb-2">
          Crisis Signal Detection
        </h1>
        <p className="text-sm text-trust-500 max-w-lg mx-auto">
          Type a message to see how AI can contextually detect signs of distress
          and connect people with support resources.
        </p>
      </div>

      <ChatInterface
        messages={messages}
        isLoading={isLoading}
        onSend={sendMessage}
        error={error}
      />

      <div className="mt-4 text-center">
        <button
          onClick={() => setShowHelplineModal(true)}
          className="text-xs text-calm-600 hover:text-calm-700 underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-calm-300 rounded"
          aria-label="Browse support resources"
        >
          Browse support resources
        </button>
      </div>

      {showCrisisPrompt && currentDetection && (
        <CrisisPrompt
          detection={currentDetection}
          onDismiss={dismissCrisisPrompt}
          onViewResources={() => {
            dismissCrisisPrompt();
            setShowHelplineModal(true);
          }}
        />
      )}

      <HelplineModal
        isOpen={showHelplineModal}
        onClose={() => setShowHelplineModal(false)}
        defaultTopics={currentDetection?.helplineTopics}
      />
    </div>
  );
}
