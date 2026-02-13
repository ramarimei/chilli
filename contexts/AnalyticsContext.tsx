"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AnalyticsState, DetectionEvent } from "@/lib/types";
import { loadAnalytics, addDetectionEvent, resetAnalyticsState } from "@/lib/analytics";

interface AnalyticsContextValue {
  analytics: AnalyticsState;
  addDetection: (event: DetectionEvent) => void;
  resetAnalytics: () => void;
}

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [analytics, setAnalytics] = useState<AnalyticsState>(() => loadAnalytics());

  useEffect(() => {
    setAnalytics(loadAnalytics());
  }, []);

  const addDetection = useCallback((event: DetectionEvent) => {
    setAnalytics((prev) => addDetectionEvent(prev, event));
  }, []);

  const resetAnalytics = useCallback(() => {
    setAnalytics(resetAnalyticsState());
  }, []);

  return (
    <AnalyticsContext.Provider value={{ analytics, addDetection, resetAnalytics }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics(): AnalyticsContextValue {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider");
  }
  return context;
}
