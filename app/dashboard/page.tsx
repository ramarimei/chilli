"use client";

import { useAnalytics } from "@/contexts/AnalyticsContext";
import StatsCards from "@/components/dashboard/StatsCards";
import SeverityChart from "@/components/dashboard/SeverityChart";
import CategoryChart from "@/components/dashboard/CategoryChart";
import GeoDistribution from "@/components/dashboard/GeoDistribution";
import DetectionLog from "@/components/dashboard/DetectionLog";

export default function DashboardPage() {
  const { analytics, resetAnalytics } = useAnalytics();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-trust-800 mb-1">
            Trust & Safety Dashboard
          </h1>
          <p className="text-sm text-trust-500">
            Real-time analytics from crisis detection events
          </p>
        </div>
        <button
          onClick={resetAnalytics}
          className="text-xs text-trust-500 hover:text-trust-700 px-3 py-1.5 rounded-lg border border-trust-200 hover:border-trust-300 transition-colors focus:outline-none focus:ring-2 focus:ring-trust-300"
          aria-label="Reset analytics data"
        >
          Reset data
        </button>
      </div>

      <div className="space-y-6">
        <StatsCards analytics={analytics} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SeverityChart severityCounts={analytics.severityCounts} />
          <CategoryChart categoryCounts={analytics.categoryCounts} />
        </div>

        <GeoDistribution countryCounts={analytics.countryCounts} />

        <DetectionLog detections={analytics.detections} />
      </div>

      {analytics.totalMessages === 0 && (
        <div className="mt-8 text-center py-12 rounded-xl border border-dashed border-trust-200">
          <p className="text-trust-500 text-sm mb-2">No data yet</p>
          <p className="text-trust-400 text-xs">
            Send messages in the{" "}
            <a href="/" className="text-calm-600 underline underline-offset-2">
              Chat
            </a>{" "}
            to see analytics populate here in real-time.
          </p>
        </div>
      )}
    </div>
  );
}
