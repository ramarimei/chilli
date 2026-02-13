import { Helpline } from "./types";
import helplinesData from "@/data/helplines.json";

const helplines: Helpline[] = helplinesData as Helpline[];

export function getAllHelplines(): Helpline[] {
  return helplines;
}

export function getCountries(): { code: string; name: string }[] {
  const countryMap = new Map<string, string>();
  helplines.forEach((h) => {
    if (!countryMap.has(h.countryCode)) {
      countryMap.set(h.countryCode, h.country);
    }
  });
  return Array.from(countryMap.entries())
    .map(([code, name]) => ({ code, name }))
    .sort((a, b) => {
      if (a.code === "INTL") return 1;
      if (b.code === "INTL") return -1;
      return a.name.localeCompare(b.name);
    });
}

export function filterHelplines(
  countryCode?: string,
  topic?: string
): Helpline[] {
  let filtered = helplines;

  if (countryCode && countryCode !== "all") {
    filtered = filtered.filter(
      (h) => h.countryCode === countryCode || h.countryCode === "INTL"
    );
  }

  if (topic && topic !== "all") {
    filtered = filtered.filter((h) => h.topics.includes(topic));
  }

  return filtered;
}

export function getTopics(): { value: string; label: string }[] {
  return [
    { value: "suicidal_ideation", label: "Suicidal ideation" },
    { value: "self_harm", label: "Self-harm" },
    { value: "domestic_violence", label: "Domestic violence" },
    { value: "substance_crisis", label: "Substance crisis" },
    { value: "severe_distress", label: "Emotional distress" },
    { value: "eating_disorder", label: "Eating disorders" },
    { value: "psychotic_episode", label: "Psychotic episode" },
  ];
}
