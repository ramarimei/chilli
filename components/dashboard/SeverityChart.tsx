"use client";

import { Severity } from "@/lib/types";
import { SEVERITY_CONFIG } from "@/lib/constants";

interface SeverityChartProps {
  severityCounts: Record<Severity, number>;
}

export default function SeverityChart({ severityCounts }: SeverityChartProps) {
  const total = Object.values(severityCounts).reduce((a, b) => a + b, 0);
  const severities: Severity[] = ["none", "low", "medium", "high", "critical"];

  return (
    <div className="rounded-xl border border-trust-100 bg-white p-5">
      <h3 className="text-sm font-semibold text-trust-800 mb-4">
        Severity Distribution
      </h3>
      <div className="space-y-3">
        {severities.map((sev) => {
          const count = severityCounts[sev] || 0;
          const pct = total > 0 ? (count / total) * 100 : 0;
          const config = SEVERITY_CONFIG[sev];

          return (
            <div key={sev}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-trust-600">
                  {config.label}
                </span>
                <span className="text-xs text-trust-500">
                  {count} ({Math.round(pct)}%)
                </span>
              </div>
              <div className="h-3 bg-trust-50 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(pct, count > 0 ? 2 : 0)}%`,
                    backgroundColor: config.color,
                  }}
                  role="meter"
                  aria-valuenow={count}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-label={`${config.label}: ${count} detections`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
