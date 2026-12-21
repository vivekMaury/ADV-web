"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PRACTICE_AREAS, CHAMBER_INFO } from "@/data/content";
import { RevealSection } from "@/components/RevealSection";

export default function PracticePage() {
  const { lang } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(PRACTICE_AREAS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <RevealSection className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
          {CHAMBER_INFO.court[lang]}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
          {lang === "en" ? "Areas of Practice" : "विधि कार्य क्षेत्र"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {lang === "en"
            ? "Neutral, factual overview of matters handled before the High Court of Judicature at Allahabad. This listing is purely informational and carries no guarantee of outcomes."
            : "उच्च न्यायालय, इलाहाबाद के समक्ष संचालित किए जाने वाले मामलों का तथ्यात्मक विवरण। यह सूची केवल सूचनात्मक है और किसी परिणाम की गारंटी नहीं देती।"}
        </p>
      </RevealSection>

      <RevealSection className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {PRACTICE_AREAS.map((area) => {
          const isOpen = openId === area.id;
          return (
            <div key={area.id} className="transition-colors">
              <button
                type="button"
                onClick={() => toggle(area.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
                aria-expanded={isOpen}
              >
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
                    {area.title[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {area.summary[lang]}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#B45309] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="space-y-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 text-sm text-slate-700">
                    {area.scope[lang].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </RevealSection>

      {/* SEO / GEO / AEO Factual Jurisdiction Note */}
      <RevealSection className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
          {lang === "en"
            ? "Territorial Jurisdiction — High Court of Judicature at Allahabad (Prayagraj)"
            : "प्रादेशिक क्षेत्राधिकार — उच्च न्यायालय, इलाहाबाद (प्रयागराज)"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {lang === "en"
            ? "All matters listed above are handled from Chamber No. 15, Old Building, High Court of Judicature at Allahabad, Prayagraj, Uttar Pradesh, in accordance with applicable statutory procedures and High Court Rules."
            : "उपरोक्त सभी मामलों का संचालन चैंबर संख्या 15, पुराना भवन, उच्च न्यायालय इलाहाबाद, प्रयागराज, उत्तर प्रदेश से लागू सांविधिक प्रक्रियाओं एवं उच्च न्यायालय नियमों के अनुरूप किया जाता है।"}
        </p>
      </RevealSection>
    </div>
  );
}
