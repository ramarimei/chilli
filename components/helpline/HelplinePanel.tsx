"use client";

import { useState } from "react";
import { filterHelplines } from "@/lib/helplines";
import HelplineFilters from "./HelplineFilters";
import HelplineCard from "./HelplineCard";

interface HelplinePanelProps {
  variant?: "inline" | "standalone";
  defaultTopics?: string[];
}

export default function HelplinePanel({
  variant = "standalone",
  defaultTopics,
}: HelplinePanelProps) {
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState(
    defaultTopics?.[0] || "all"
  );

  const helplines = filterHelplines(selectedCountry, selectedTopic);

  return (
    <div
      className={`${
        variant === "inline"
          ? "bg-white/80 rounded-xl border border-trust-100 p-4"
          : ""
      }`}
    >
      {variant === "standalone" && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-trust-800 mb-1">
            Support Resources
          </h3>
          <p className="text-xs text-trust-500">
            Find helplines and crisis services in your area
          </p>
        </div>
      )}

      <HelplineFilters
        selectedCountry={selectedCountry}
        selectedTopic={selectedTopic}
        onCountryChange={setSelectedCountry}
        onTopicChange={setSelectedTopic}
      />

      <div className="mt-4 space-y-3 max-h-[400px] overflow-y-auto chat-scroll">
        {helplines.length === 0 ? (
          <p className="text-sm text-trust-500 text-center py-8">
            No helplines found for the selected filters.
          </p>
        ) : (
          helplines.map((h) => <HelplineCard key={h.id} helpline={h} />)
        )}
      </div>

      <p className="mt-3 text-[10px] text-trust-400 text-center">
        If you are in immediate danger, please call your local emergency number
        (911, 999, 112, etc.)
      </p>
    </div>
  );
}
