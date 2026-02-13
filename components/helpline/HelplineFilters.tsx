"use client";

import { getCountries, getTopics } from "@/lib/helplines";

interface HelplineFiltersProps {
  selectedCountry: string;
  selectedTopic: string;
  onCountryChange: (country: string) => void;
  onTopicChange: (topic: string) => void;
}

export default function HelplineFilters({
  selectedCountry,
  selectedTopic,
  onCountryChange,
  onTopicChange,
}: HelplineFiltersProps) {
  const countries = getCountries();
  const topics = getTopics();

  return (
    <div className="flex flex-wrap gap-3">
      <div className="flex-1 min-w-[160px]">
        <label
          htmlFor="country-filter"
          className="block text-xs font-medium text-trust-600 mb-1"
        >
          Country
        </label>
        <select
          id="country-filter"
          value={selectedCountry}
          onChange={(e) => onCountryChange(e.target.value)}
          className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:outline-none focus:ring-2 focus:ring-calm-300"
          aria-label="Filter by country"
        >
          <option value="all">All countries</option>
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1 min-w-[160px]">
        <label
          htmlFor="topic-filter"
          className="block text-xs font-medium text-trust-600 mb-1"
        >
          Topic
        </label>
        <select
          id="topic-filter"
          value={selectedTopic}
          onChange={(e) => onTopicChange(e.target.value)}
          className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:outline-none focus:ring-2 focus:ring-calm-300"
          aria-label="Filter by topic"
        >
          <option value="all">All topics</option>
          {topics.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
