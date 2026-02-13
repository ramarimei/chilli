import { NextRequest, NextResponse } from "next/server";
import { analyzeMessage } from "@/lib/claude";
import { AnalyzeRequest, AnalyzeResponse } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AnalyzeRequest;

    if (!body.message || typeof body.message !== "string") {
      return NextResponse.json(
        { error: "Message is required" } as AnalyzeResponse,
        { status: 400 }
      );
    }

    if (body.message.length > 5000) {
      return NextResponse.json(
        { error: "Message too long (max 5000 characters)" } as AnalyzeResponse,
        { status: 400 }
      );
    }

    const conversationHistory = Array.isArray(body.conversationHistory)
      ? body.conversationHistory.slice(-5)
      : [];

    const detection = await analyzeMessage(body.message, conversationHistory);

    return NextResponse.json({ detection } as AnalyzeResponse);
  } catch {
    return NextResponse.json(
      {
        error: "Internal server error",
        detection: {
          severity: "none",
          category: "none",
          confidence: 0,
          reasoning: "Server error occurred",
          suggestedResponse: "Something went wrong. Please try again.",
          helplineTopics: [],
        },
      } as AnalyzeResponse,
      { status: 500 }
    );
  }
}
