"use client";

import { DetectionEvent } from "@/lib/types";
import SeverityBadge from "@/components/crisis/SeverityBadge";
import { CATEGORY_LABELS } from "@/lib/constants";

interface DetectionLogProps {
  detections: DetectionEvent[];
}

export default function DetectionLog({ detections }: DetectionLogProps) {
  return (
    <div className="rounded-xl border border-trust-100 bg-white p-5">
      <h3 className="text-sm font-semibold text-trust-800 mb-4">
        Recent Detections
      </h3>
      {detections.length === 0 ? (
        <p className="text-xs text-trust-500 text-center py-8">
          No detections logged yet. Send messages in the chat to see detection
          events here.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs" role="table">
            <thead>
              <tr className="border-b border-trust-100">
                <th className="text-left py-2 px-2 font-medium text-trust-600">
                  Time
                </th>
                <th className="text-left py-2 px-2 font-medium text-trust-600">
                  Severity
                </th>
                <th className="text-left py-2 px-2 font-medium text-trust-600">
                  Category
                </th>
                <th className="text-left py-2 px-2 font-medium text-trust-600">
                  Confidence
                </th>
                <th className="text-left py-2 px-2 font-medium text-trust-600">
                  Preview
                </th>
              </tr>
            </thead>
            <tbody>
              {detections.slice(0, 20).map((det) => (
                <tr
                  key={det.id}
                  className="border-b border-trust-50 hover:bg-trust-50/50"
                >
                  <td className="py-2 px-2 text-trust-500 whitespace-nowrap">
                    {new Date(det.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </td>
                  <td className="py-2 px-2">
                    <SeverityBadge severity={det.severity} />
                  </td>
                  <td className="py-2 px-2 text-trust-600">
                    {CATEGORY_LABELS[det.category]}
                  </td>
                  <td className="py-2 px-2 text-trust-600">
                    {Math.round(det.confidence * 100)}%
                  </td>
                  <td className="py-2 px-2 text-trust-500 max-w-[200px] truncate">
                    {det.messagePreview}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
