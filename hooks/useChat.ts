"use client";

import { useState, useCallback } from "react";
import { ChatMessage, CrisisDetectionResult, AnalyzeResponse } from "@/lib/types";
import { useAnalytics } from "@/contexts/AnalyticsContext";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentDetection, setCurrentDetection] = useState<CrisisDetectionResult | null>(null);
  const [showCrisisPrompt, setShowCrisisPrompt] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addDetection } = useAnalytics();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      setError(null);
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: "user",
        content: content.trim(),
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        const conversationHistory = messages.slice(-5).map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        }));

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content.trim(),
            conversationHistory,
          }),
        });

        if (!response.ok) {
          throw new Error(`Server error (${response.status})`);
        }

        const data = (await response.json()) as AnalyzeResponse;

        if (data.error && !data.detection) {
          throw new Error(data.error);
        }

        const detection = data.detection;
        setCurrentDetection(detection);

        // Record analytics
        addDetection({
          id: `det-${Date.now()}`,
          timestamp: Date.now(),
          severity: detection.severity,
          category: detection.category,
          confidence: detection.confidence,
          messagePreview:
            content.trim().length > 80
              ? content.trim().slice(0, 80) + "…"
              : content.trim(),
        });

        // Show crisis prompt for medium+ severity
        if (
          detection.severity === "medium" ||
          detection.severity === "high" ||
          detection.severity === "critical"
        ) {
          setShowCrisisPrompt(true);
        }

        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: "assistant",
          content: detection.suggestedResponse,
          timestamp: Date.now(),
          detection,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err: unknown) {
        const errorMsg =
          err instanceof Error ? err.message : "Something went wrong";
        setError(errorMsg);

        const errorMessage: ChatMessage = {
          id: `msg-${Date.now()}-error`,
          role: "assistant",
          content:
            "I'm having trouble processing that right now. Please try again in a moment.",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, addDetection]
  );

  const dismissCrisisPrompt = useCallback(() => {
    setShowCrisisPrompt(false);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setCurrentDetection(null);
    setShowCrisisPrompt(false);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    currentDetection,
    showCrisisPrompt,
    error,
    sendMessage,
    dismissCrisisPrompt,
    clearMessages,
  };
}
