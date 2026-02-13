import { AnalyticsState, DetectionEvent, Severity, CrisisCategory } from "./types";

const STORAGE_KEY = "chilli-analytics";

function defaultState(): AnalyticsState {
  return {
    totalMessages: 0,
    totalDetections: 0,
    detections: [],
    severityCounts: { none: 0, low: 0, medium: 0, high: 0, critical: 0 },
    categoryCounts: {
      suicidal_ideation: 0,
      self_harm: 0,
      domestic_violence: 0,
      substance_crisis: 0,
      severe_distress: 0,
      eating_disorder: 0,
      psychotic_episode: 0,
      none: 0,
    },
    countryCounts: {},
    lastUpdated: Date.now(),
  };
}

export function loadAnalytics(): AnalyticsState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return JSON.parse(raw) as AnalyticsState;
  } catch {
    return defaultState();
  }
}

export function saveAnalytics(state: AnalyticsState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage full or unavailable
  }
}

export function addDetectionEvent(
  state: AnalyticsState,
  event: DetectionEvent
): AnalyticsState {
  const newState: AnalyticsState = {
    ...state,
    totalMessages: state.totalMessages + 1,
    totalDetections:
      event.severity !== "none"
        ? state.totalDetections + 1
        : state.totalDetections,
    detections: [event, ...state.detections].slice(0, 100),
    severityCounts: {
      ...state.severityCounts,
      [event.severity]: (state.severityCounts[event.severity] || 0) + 1,
    },
    categoryCounts: {
      ...state.categoryCounts,
      [event.category]: (state.categoryCounts[event.category] || 0) + 1,
    },
    countryCounts: event.countryCode
      ? {
          ...state.countryCounts,
          [event.countryCode]:
            (state.countryCounts[event.countryCode] || 0) + 1,
        }
      : state.countryCounts,
    lastUpdated: Date.now(),
  };
  saveAnalytics(newState);
  return newState;
}

export function resetAnalyticsState(): AnalyticsState {
  const state = defaultState();
  saveAnalytics(state);
  return state;
}
