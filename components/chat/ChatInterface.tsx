"use client";

import { useRef, useEffect } from "react";
import { ChatMessage as ChatMessageType } from "@/lib/types";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

interface ChatInterfaceProps {
  messages: ChatMessageType[];
  isLoading: boolean;
  onSend: (message: string) => void;
  error?: string | null;
}

export default function ChatInterface({
  messages,
  isLoading,
  onSend,
  error,
}: ChatInterfaceProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-[600px] bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-trust-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-trust-100 bg-white/90">
        <h2 className="text-lg font-semibold text-trust-800">
          Chilli Chat
        </h2>
        <p className="text-xs text-trust-500">
          AI-powered crisis signal detection demo
        </p>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll"
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full text-center">
            <div className="max-w-sm">
              <div className="w-16 h-16 rounded-full bg-calm-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-calm-500">💬</span>
              </div>
              <h3 className="text-trust-700 font-medium mb-2">
                Welcome to Chilli
              </h3>
              <p className="text-sm text-trust-500 leading-relaxed">
                This demo analyzes messages for signs of emotional distress and
                connects people with relevant support resources. Try sending a
                message to see how it works.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {isLoading && <TypingIndicator />}
      </div>

      {/* Error */}
      {error && (
        <div
          className="mx-4 mb-2 px-3 py-2 bg-warmth-50 border border-warmth-200 rounded-lg text-xs text-warmth-700"
          role="alert"
        >
          {error}
        </div>
      )}

      {/* Input */}
      <ChatInput onSend={onSend} disabled={isLoading} />
    </div>
  );
}
