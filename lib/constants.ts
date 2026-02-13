import { Severity, CrisisCategory } from "./types";

export const SEVERITY_CONFIG: Record<
  Severity,
  { label: string; color: string; bgColor: string; textColor: string; description: string }
> = {
  none: {
    label: "No concern",
    color: "#6b9e6b",
    bgColor: "bg-severity-none/10",
    textColor: "text-severity-none",
    description: "No crisis signals detected",
  },
  low: {
    label: "Mild concern",
    color: "#b8a040",
    bgColor: "bg-severity-low/10",
    textColor: "text-severity-low",
    description: "Some emotional distress signals present",
  },
  medium: {
    label: "Moderate concern",
    color: "#d4883a",
    bgColor: "bg-severity-medium/10",
    textColor: "text-severity-medium",
    description: "Notable distress indicators detected",
  },
  high: {
    label: "High concern",
    color: "#c45a3c",
    bgColor: "bg-severity-high/10",
    textColor: "text-severity-high",
    description: "Significant crisis signals present",
  },
  critical: {
    label: "Urgent",
    color: "#a83232",
    bgColor: "bg-severity-critical/10",
    textColor: "text-severity-critical",
    description: "Immediate crisis indicators detected",
  },
};

export const CATEGORY_LABELS: Record<CrisisCategory, string> = {
  suicidal_ideation: "Suicidal ideation",
  self_harm: "Self-harm",
  domestic_violence: "Domestic violence",
  substance_crisis: "Substance crisis",
  severe_distress: "Severe emotional distress",
  eating_disorder: "Eating disorder",
  psychotic_episode: "Psychotic episode",
  none: "None detected",
};

export const DEMO_DISCLAIMER =
  "This is a portfolio demonstration of AI-powered crisis detection. It is not a clinical tool and should not be used for real crisis intervention. If you or someone you know is in crisis, please contact your local emergency services or a crisis helpline directly.";

export const ETHICAL_BANNER_TEXT =
  "This demo showcases responsible AI integration into Trust & Safety workflows. All detection is contextual, non-punitive, and designed to connect people with support — never to surveil or restrict.";
