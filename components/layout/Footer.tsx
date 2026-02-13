"use client";

import { DEMO_DISCLAIMER } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-trust-100 bg-white/50 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="text-center">
          <p className="text-xs text-trust-500 max-w-2xl mx-auto leading-relaxed">
            {DEMO_DISCLAIMER}
          </p>
          <p className="text-[10px] text-trust-400 mt-3">
            Built with Next.js & Claude API · Portfolio demonstration by{" "}
            <span className="text-calm-600">Chilli</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
