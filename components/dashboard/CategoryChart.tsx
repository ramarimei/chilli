"use client";

import { CrisisCategory } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/constants";

interface CategoryChartProps {
  categoryCounts: Record<CrisisCategory, number>;
}

const CATEGORY_COLORS: Record<CrisisCategory, string> = {
  suicidal_ideation: "#a83232",
  self_harm: "#c45a3c",
  domestic_violence: "#d4883a",
  substance_crisis: "#b8a040",
  severe_distress: "#8a7a3a",
  eating_disorder: "#6b7a4a",
  psychotic_episode: "#5a6a5a",
  none: "#6b9e6b",
};

export default function CategoryChart({ categoryCounts }: CategoryChartProps) {
  const entries = (Object.entries(categoryCounts) as [CrisisCategory, number][])
    .filter(([cat]) => cat !== "none")
    .sort(([, a], [, b]) => b - a);

  const maxCount = Math.max(...entries.map(([, c]) => c), 1);

  return (
    <div className="rounded-xl border border-trust-100 bg-white p-5">
      <h3 className="text-sm font-semibold text-trust-800 mb-4">
        Category Breakdown
      </h3>
      {entries.every(([, c]) => c === 0) ? (
        <p className="text-xs text-trust-500 text-center py-8">
          No detections recorded yet
        </p>
      ) : (
        <div className="space-y-3">
          {entries.map(([cat, count]) => {
            if (count === 0) return null;
            const pct = (count / maxCount) * 100;
            return (
              <div key={cat}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-trust-600">
                    {CATEGORY_LABELS[cat]}
                  </span>
                  <span className="text-xs text-trust-500">{count}</span>
                </div>
                <div className="h-3 bg-trust-50 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(pct, 4)}%`,
                      backgroundColor: CATEGORY_COLORS[cat],
                    }}
                    role="meter"
                    aria-valuenow={count}
                    aria-valuemin={0}
                    aria-valuemax={maxCount}
                    aria-label={`${CATEGORY_LABELS[cat]}: ${count}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
