"use client";

import { Helpline } from "@/lib/types";

interface HelplineCardProps {
  helpline: Helpline;
}

export default function HelplineCard({ helpline }: HelplineCardProps) {
  return (
    <div className="rounded-xl border border-trust-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <h4 className="text-sm font-semibold text-trust-800">
            {helpline.name}
          </h4>
          <p className="text-xs text-trust-500">
            {helpline.country} · {helpline.hours}
          </p>
        </div>
        <span className="text-xs bg-calm-50 text-calm-700 px-2 py-0.5 rounded-full whitespace-nowrap">
          {helpline.countryCode}
        </span>
      </div>
      <p className="text-xs text-trust-600 mb-3 leading-relaxed">
        {helpline.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {helpline.phone && (
          <a
            href={`tel:${helpline.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-calm-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-calm-600 transition-colors"
            aria-label={`Call ${helpline.name} at ${helpline.phone}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {helpline.phone}
          </a>
        )}
        {helpline.sms && (
          <a
            href={`sms:${helpline.sms.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-warmth-100 px-3 py-1.5 text-xs font-medium text-warmth-700 hover:bg-warmth-200 transition-colors"
            aria-label={`Text ${helpline.name} at ${helpline.sms}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            SMS: {helpline.sms}
          </a>
        )}
        {helpline.web && (
          <a
            href={helpline.web}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-trust-100 px-3 py-1.5 text-xs font-medium text-trust-700 hover:bg-trust-200 transition-colors"
            aria-label={`Visit ${helpline.name} website`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            Web chat
          </a>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        {helpline.languages.map((lang) => (
          <span
            key={lang}
            className="text-[10px] text-trust-400 bg-trust-50 px-1.5 py-0.5 rounded"
          >
            {lang}
          </span>
        ))}
      </div>
    </div>
  );
}
