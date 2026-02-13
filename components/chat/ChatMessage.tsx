"use client";

import { ChatMessage as ChatMessageType } from "@/lib/types";
import SeverityBadge from "@/components/crisis/SeverityBadge";

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-start gap-3 animate-fade-in ${
        isUser ? "flex-row-reverse" : ""
      }`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser ? "bg-warmth-200" : "bg-calm-200"
        }`}
      >
        <span
          className={`text-sm ${isUser ? "text-warmth-700" : "text-calm-700"}`}
        >
          {isUser ? "Y" : "C"}
        </span>
      </div>
      <div className={`max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isUser
              ? "bg-warmth-100 rounded-tr-sm text-warmth-900"
              : "bg-white rounded-tl-sm text-trust-900"
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        {message.detection && message.detection.severity !== "none" && (
          <div className="mt-1.5 flex justify-start">
            <SeverityBadge
              severity={message.detection.severity}
              confidence={message.detection.confidence}
            />
          </div>
        )}
        <p className="text-[10px] text-trust-400 mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
