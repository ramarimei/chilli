export type Severity = "none" | "low" | "medium" | "high" | "critical";

export type CrisisCategory =
  | "suicidal_ideation"
  | "self_harm"
  | "domestic_violence"
  | "substance_crisis"
  | "severe_distress"
  | "eating_disorder"
  | "psychotic_episode"
  | "none";

export interface CrisisDetectionResult {
  severity: Severity;
  category: CrisisCategory;
  confidence: number;
  reasoning: string;
  suggestedResponse: string;
  helplineTopics: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  detection?: CrisisDetectionResult;
}

export interface Helpline {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  phone?: string;
  sms?: string;
  web?: string;
  description: string;
  topics: string[];
  hours: string;
  languages: string[];
}

export interface DetectionEvent {
  id: string;
  timestamp: number;
  severity: Severity;
  category: CrisisCategory;
  confidence: number;
  messagePreview: string;
  countryCode?: string;
}

export interface AnalyticsState {
  totalMessages: number;
  totalDetections: number;
  detections: DetectionEvent[];
  severityCounts: Record<Severity, number>;
  categoryCounts: Record<CrisisCategory, number>;
  countryCounts: Record<string, number>;
  lastUpdated: number;
}

export interface AnalyzeRequest {
  message: string;
  conversationHistory: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export interface AnalyzeResponse {
  detection: CrisisDetectionResult;
  error?: string;
}
