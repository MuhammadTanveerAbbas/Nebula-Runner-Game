"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, X } from "lucide-react";

const CONSENT_KEY = "nebula_runner_storage_consent";

export default function PrivacyBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const choose = (value: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Storage and privacy notice"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 rounded-xl border border-white/15 bg-neutral-950 p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-sm font-medium text-white">Local storage only</h3>
            <button
              onClick={() => choose("essential")}
              className="text-neutral-500 hover:text-white transition-colors"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed mb-3">
            High scores, achievements, and audio preferences are stored only in your browser. No cookies or tracking.
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => choose("accepted")}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-neutral-200 text-black text-xs font-medium transition-colors"
            >
              Accept
            </button>
            <button
              onClick={() => choose("essential")}
              className="px-3.5 py-1.5 rounded-lg border border-white/15 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-medium transition-colors"
            >
              Essential only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
