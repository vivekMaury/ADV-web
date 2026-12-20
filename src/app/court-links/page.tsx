"use client";

import React from "react";
import { ExternalLink, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHAMBER_INFO, COURT_UTILITIES } from "@/data/content";
import { RevealSection } from "@/components/RevealSection";

export default function CourtLinksPage() {
  const { lang } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <RevealSection className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
          {CHAMBER_INFO.court[lang]}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
          {lang === "en"
            ? "Official Allahabad High Court Utilities"
            : "आधिकारिक इलाहाबाद उच्च न्यायालय पोर्टल"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {lang === "en"
            ? "Direct external links to official High Court of Judicature at Allahabad public portals for daily cause lists, case status, live courtroom display boards, and e-Filing."
            : "दैनिक वाद सूची, वाद स्थिति, लाइव कोर्ट डिस्प्ले बोर्ड और ई-फाइलिंग के लिए उच्च न्यायालय इलाहाबाद के आधिकारिक पोर्टल के सीधे लिंक।"}
        </p>
      </RevealSection>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {COURT_UTILITIES.map((item, idx) => (
          <RevealSection key={item.id} delay={idx * 0.05}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition hover:border-[#B45309] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Globe className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                    {item.portalName}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-slate-400 transition group-hover:text-[#B45309]"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-3 font-serif text-xl font-semibold text-[#0F172A] group-hover:text-[#1E3A8A]">
                  {item.title[lang]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description[lang]}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] group-hover:text-[#B45309]">
                {lang === "en" ? "Open Official Portal" : "आधिकारिक पोर्टल खोलें"} →
              </span>
            </a>
          </RevealSection>
        ))}
      </div>

      <p className="mt-8 text-xs leading-relaxed text-slate-500">
        {lang === "en"
          ? "Note: These links open external websites maintained by the High Court of Judicature at Allahabad. Sewa Legal Solutions is not responsible for external portal availability."
          : "नोट: ये लिंक उच्च न्यायालय इलाहाबाद द्वारा संचालित बाहरी वेबसाइटों पर खुलते हैं।"}
      </p>
    </div>
  );
}
