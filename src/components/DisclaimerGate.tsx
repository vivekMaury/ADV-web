"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Scale } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DISCLAIMER_TEXT, CHAMBER_INFO } from "@/data/content";

const STORAGE_KEY = "sls_bci_disclaimer_accepted";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStorageSnapshot(): "open" | "accepted" {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "true" ? "accepted" : "open";
  } catch {
    return "open";
  }
}

export function DisclaimerGate() {
  const { lang, toggleLang } = useLanguage();
  const storedStatus = useSyncExternalStore(
    subscribeToStorage,
    getStorageSnapshot,
    () => "loading" as const
  );
  const [localOverride, setLocalOverride] = useState<"accepted" | "declined" | null>(null);
  const status = localOverride ?? storedStatus;

  const handleAgree = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setLocalOverride("accepted");
  };

  const handleDisagree = () => {
    setLocalOverride("declined");
  };

  if (status === "loading" || status === "accepted") {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-disclaimer-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#D97706]">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                {CHAMBER_INFO.name[lang]}
              </p>
              <h2
                id="bci-disclaimer-title"
                className="font-serif text-xl font-semibold text-[#0F172A] sm:text-2xl"
              >
                {DISCLAIMER_TEXT.title[lang]}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="shrink-0 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] transition hover:border-[#B45309] hover:text-[#B45309]"
            aria-label="Toggle language between English and Hindi"
          >
            {lang === "en" ? "हिन्दी" : "English"}
          </button>
        </div>

        {status === "declined" ? (
          <div className="mt-5 space-y-4">
            <p className="text-sm leading-relaxed text-slate-700">
              {lang === "en"
                ? "Access to this informational chambers website requires acknowledging the Bar Council of India Rule 36 disclaimer. You may review the terms below and click 'I Agree' if you wish to proceed, or close this browser tab."
                : "इस सूचनात्मक वेबसाइट तक पहुँचने के लिए भारतीय विधिज्ञ परिषद के नियम 36 के अस्वीकरण को स्वीकार करना आवश्यक है। यदि आप आगे बढ़ना चाहते हैं तो 'मैं सहमत हूँ' पर क्लिक करें।"}
            </p>
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setLocalOverride(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {lang === "en" ? "Review Disclaimer" : "अस्वीकरण पुनः देखें"}
              </button>
              <button
                type="button"
                onClick={handleAgree}
                className="rounded-lg bg-[#0F172A] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1E3A8A]"
              >
                {DISCLAIMER_TEXT.agree[lang]}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-sm leading-relaxed text-slate-700">
              {DISCLAIMER_TEXT.intro[lang]}
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {DISCLAIMER_TEXT.points[lang].map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={handleDisagree}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                {DISCLAIMER_TEXT.disagree[lang]}
              </button>
              <button
                type="button"
                onClick={handleAgree}
                className="rounded-lg bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                autoFocus
              >
                {DISCLAIMER_TEXT.agree[lang]}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
