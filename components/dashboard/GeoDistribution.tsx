"use client";

interface GeoDistributionProps {
  countryCounts: Record<string, number>;
}

export default function GeoDistribution({
  countryCounts,
}: GeoDistributionProps) {
  const entries = Object.entries(countryCounts).sort(([, a], [, b]) => b - a);
  const maxCount = Math.max(...entries.map(([, c]) => c), 1);

  return (
    <div className="rounded-xl border border-trust-100 bg-white p-5">
      <h3 className="text-sm font-semibold text-trust-800 mb-4">
        Geographic Distribution
      </h3>
      {entries.length === 0 ? (
        <p className="text-xs text-trust-500 text-center py-8">
          No geographic data yet
        </p>
      ) : (
        <div className="space-y-3">
          {entries.map(([country, count]) => {
            const pct = (count / maxCount) * 100;
            return (
              <div key={country}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-trust-600">
                    {country}
                  </span>
                  <span className="text-xs text-trust-500">{count}</span>
                </div>
                <div className="h-3 bg-trust-50 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-calm-400 transition-all duration-500"
                    style={{ width: `${Math.max(pct, 4)}%` }}
                    role="meter"
                    aria-valuenow={count}
                    aria-valuemin={0}
                    aria-valuemax={maxCount}
                    aria-label={`${country}: ${count}`}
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
