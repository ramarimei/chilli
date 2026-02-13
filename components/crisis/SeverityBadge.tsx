"use client";

import { Severity } from "@/lib/types";
import { SEVERITY_CONFIG } from "@/lib/constants";

interface SeverityBadgeProps {
  severity: Severity;
  confidence?: number;
  size?: "sm" | "md";
}

export default function SeverityBadge({
  severity,
  confidence,
  size = "sm",
}: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[severity];
  const isCritical = severity === "critical";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${
        config.bgColor
      } ${config.textColor} ${
        isCritical ? "severity-pulse" : ""
      } ${
        size === "sm" ? "px-2.5 py-0.5 text-[11px]" : "px-3 py-1 text-xs"
      }`}
      aria-label={`Severity: ${config.label}${
        confidence !== undefined ? `, confidence ${Math.round(confidence * 100)}%` : ""
      }`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: config.color }}
      />
      {config.label}
      {confidence !== undefined && (
        <span className="opacity-70">{Math.round(confidence * 100)}%</span>
      )}
    </span>
  );
}
