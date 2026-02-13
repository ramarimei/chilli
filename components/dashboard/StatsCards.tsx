"use client";

import { AnalyticsState } from "@/lib/types";

interface StatsCardsProps {
  analytics: AnalyticsState;
}

export default function StatsCards({ analytics }: StatsCardsProps) {
  const detectionRate =
    analytics.totalMessages > 0
      ? Math.round((analytics.totalDetections / analytics.totalMessages) * 100)
      : 0;

  const avgConfidence =
    analytics.detections.length > 0
      ? Math.round(
          (analytics.detections
            .filter((d) => d.severity !== "none")
            .reduce((sum, d) => sum + d.confidence, 0) /
            Math.max(
              analytics.detections.filter((d) => d.severity !== "none").length,
              1
            )) *
            100
        )
      : 0;

  const cards = [
    {
      label: "Total Messages",
      value: analytics.totalMessages,
      icon: "💬",
      color: "bg-calm-50 border-calm-200",
    },
    {
      label: "Detections",
      value: analytics.totalDetections,
      icon: "🔍",
      color: "bg-warmth-50 border-warmth-200",
    },
    {
      label: "Detection Rate",
      value: `${detectionRate}%`,
      icon: "📊",
      color: "bg-trust-50 border-trust-200",
    },
    {
      label: "Avg Confidence",
      value: `${avgConfidence}%`,
      icon: "🎯",
      color: "bg-calm-50 border-calm-200",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl border p-4 ${card.color}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{card.icon}</span>
            <span className="text-xs font-medium text-trust-600">
              {card.label}
            </span>
          </div>
          <p className="text-2xl font-bold text-trust-800">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
