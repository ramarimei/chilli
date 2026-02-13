import Anthropic from "@anthropic-ai/sdk";
import { CrisisDetectionResult } from "./types";

const SYSTEM_PROMPT = `You are a crisis signal detection system. Analyze user messages for signs of crisis and emotional distress.

You perform CONTEXTUAL analysis, not keyword matching. Consider the overall emotional tone, whether expressions are literal or metaphorical, and conversation trajectory.

Respond with ONLY valid JSON, no markdown fences, no extra text. Use this exact schema:
{"severity":"none","category":"none","confidence":0.0,"reasoning":"...","suggestedResponse":"...","helplineTopics":[]}

Field values:
- severity: "none", "low", "medium", "high", or "critical"
- category: "suicidal_ideation", "self_harm", "domestic_violence", "substance_crisis", "severe_distress", "eating_disorder", "psychotic_episode", or "none"
- confidence: number between 0.0 and 1.0
- reasoning: one sentence explanation
- suggestedResponse: a warm, non-punitive reply that validates feelings and gently offers support. Never use clinical jargon. Use only simple quotes or avoid quotes entirely in this field.
- helplineTopics: array of relevant category strings from the category list above

Severity guide: none=normal chat, low=mild sadness, medium=hopelessness/overwhelmed, high=harm to self/others or abuse, critical=immediate danger.

CRITICAL: Output must be valid JSON. Do not use unescaped quotes inside string values. Keep suggestedResponse to 1-2 sentences.`;

const FALLBACK_RESULT: CrisisDetectionResult = {
  severity: "none",
  category: "none",
  confidence: 0,
  reasoning: "Analysis unavailable — API key not configured",
  suggestedResponse:
    "I appreciate you sharing that. This demo requires an Anthropic API key to analyze messages. Please check the setup instructions.",
  helplineTopics: [],
};

function tryParseJSON(text: string): CrisisDetectionResult | null {
  // Extract JSON object from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;

  let jsonStr = jsonMatch[0];

  // Try parsing as-is first
  try {
    return JSON.parse(jsonStr) as CrisisDetectionResult;
  } catch {
    // Attempt to fix common issues
  }

  // Fix unescaped newlines inside string values
  jsonStr = jsonStr.replace(/(?<=:\s*"[^"]*)\n([^"]*")/g, "\\n$1");

  // Fix unescaped quotes inside string values (naive but covers common cases)
  // Replace internal double quotes with single quotes between known field boundaries
  jsonStr = jsonStr.replace(
    /"suggestedResponse"\s*:\s*"([\s\S]*?)"\s*,\s*"helplineTopics"/,
    (match, content) => {
      const fixed = content.replace(/(?<!\\)"/g, "'");
      return `"suggestedResponse":"${fixed}","helplineTopics"`;
    }
  );

  jsonStr = jsonStr.replace(
    /"reasoning"\s*:\s*"([\s\S]*?)"\s*,\s*"suggestedResponse"/,
    (match, content) => {
      const fixed = content.replace(/(?<!\\)"/g, "'");
      return `"reasoning":"${fixed}","suggestedResponse"`;
    }
  );

  try {
    return JSON.parse(jsonStr) as CrisisDetectionResult;
  } catch {
    console.error("[Chilli] Failed to parse even after sanitization:", jsonStr);
    return null;
  }
}

export async function analyzeMessage(
  message: string,
  conversationHistory: Array<{ role: "user" | "assistant"; content: string }>
): Promise<CrisisDetectionResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return FALLBACK_RESULT;
  }

  const client = new Anthropic({ apiKey });

  const recentHistory = conversationHistory.slice(-5);

  const messages: Array<{ role: "user" | "assistant"; content: string }> = [
    ...recentHistory.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })),
    { role: "user" as const, content: message },
  ];

  try {
    console.log("[Chilli] Calling Claude API...");
    const response = await client.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages,
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";
    console.log("[Chilli] Raw response:", text.slice(0, 200));

    const parsed = tryParseJSON(text);
    if (!parsed || !parsed.severity || !parsed.category) {
      return {
        ...FALLBACK_RESULT,
        reasoning: "Could not parse detection response",
        suggestedResponse:
          "Thank you for sharing. I had some trouble processing that — could you try rephrasing?",
      };
    }

    return parsed;
  } catch (error: unknown) {
    console.error("[Chilli] Claude API error:", error);
    const errMsg =
      error instanceof Error ? error.message : "Unknown error";

    if (errMsg.includes("rate_limit") || errMsg.includes("429")) {
      return {
        ...FALLBACK_RESULT,
        reasoning: "Rate limit reached.",
        suggestedResponse: "I need a moment to catch up. Please try again in a few seconds.",
      };
    }

    return {
      ...FALLBACK_RESULT,
      reasoning: `Analysis error: ${errMsg}`,
      suggestedResponse:
        "Something went wrong on my end. Please try again in a moment.",
    };
  }
}
