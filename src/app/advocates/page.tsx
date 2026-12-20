"use client";

import React from "react";
import { Award, BookOpen, Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ADVOCATES, CHAMBER_INFO } from "@/data/content";
import { RevealSection } from "@/components/RevealSection";

export default function AdvocatesPage() {
  const { lang } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <RevealSection className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
          {CHAMBER_INFO.court[lang]}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
          {lang === "en" ? "Advocates at the Chamber" : "चैंबर के अधिवक्तागण"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {lang === "en"
            ? "Factual particulars of the advocates associated with Sewa Legal Solutions, Chamber No. 15, Old Building, High Court of Judicature at Allahabad."
            : "सेवा लीगल सॉल्यूशंस, चैंबर संख्या 15, पुराना भवन, उच्च न्यायालय इलाहाबाद से संबद्ध अधिवक्ताओं का तथ्यात्मक विवरण।"}
        </p>
      </RevealSection>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {ADVOCATES.map((adv, idx) => (
          <RevealSection key={adv.id} delay={idx * 0.05}>
            <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-[#B45309]/50 hover:shadow-md">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-serif text-xl font-semibold text-[#0F172A] grayscale transition duration-300 group-hover:bg-[#0F172A] group-hover:text-[#F59E0B] group-hover:grayscale-0">
                      {adv.name.en
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
                        {adv.name[lang]}
                      </h2>
                      <p className="text-xs font-medium text-[#B45309]">
                        {adv.designation[lang]}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {adv.focus[lang]}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                    <dt className="font-semibold text-slate-800">
                      {lang === "en" ? "Bar Council:" : "बार काउंसिल:"}
                    </dt>
                    <dd>{adv.barCouncil[lang]}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                    <dt className="font-semibold text-slate-800">
                      {lang === "en" ? "Qualification:" : "शैक्षणिक योग्यता:"}
                    </dt>
                    <dd>{adv.degrees}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                    <dt className="font-semibold text-slate-800">
                      {lang === "en" ? "Languages:" : "भाषाएँ:"}
                    </dt>
                    <dd>{adv.languages[lang]}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
                {adv.enrolmentNote[lang]}
              </div>
            </article>
          </RevealSection>
        ))}
      </div>
    </div>
  );
}
