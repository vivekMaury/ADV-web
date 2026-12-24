"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  CHAMBER_INFO,
  ADVOCATES,
  PRACTICE_AREAS,
  COURT_UTILITIES,
} from "@/data/content";
import { ScalesHero3D } from "@/components/ScalesHero3D";
import { RevealSection } from "@/components/RevealSection";

export default function HomePage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Layer 02: Hero with single 3D Scales of Justice Canvas */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(30,58,138,0.45),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-6 pb-10 sm:px-6 sm:py-14 md:grid-cols-12 md:py-20">
          <div className="relative z-10 space-y-5 md:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#B45309]/40 bg-slate-900/80 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
              {CHAMBER_INFO.court[lang]}
            </p>
            <div>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {CHAMBER_INFO.name[lang]}
              </h1>
              <p className="mt-1 font-serif text-base italic tracking-wide text-[#F59E0B] sm:text-lg">
                {CHAMBER_INFO.tagline[lang]}
              </p>
              <div className="mt-3 h-[2px] w-14 bg-[#B45309]/80" aria-hidden="true" />
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {lang === "en"
                ? "Digital chambers directory of Advocate Ashutosh Kumar Shukla and associates practicing before the High Court of Judicature at Allahabad."
                : "उच्च न्यायालय, इलाहाबाद के समक्ष विधि व्यवसाय करने वाले अधिवक्ता आशुतोष कुमार शुक्ला एवं सहयोगियों का सूचनात्मक चैंबर विवरण।"}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/advocates"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D97706]"
              >
                <span>
                  {lang === "en" ? "View Advocates" : "अधिवक्ता विवरण"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/court-links"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
              >
                <span>
                  {lang === "en" ? "Allahabad HC Portals" : "इलाहाबाद उ.न्या. पोर्टल"}
                </span>
              </Link>
              <a
                href={`tel:${CHAMBER_INFO.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-[#B45309]/70 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>{CHAMBER_INFO.phones[0]}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                {CHAMBER_INFO.shortAddress[lang]}
              </span>
              <span>·</span>
              <span>{CHAMBER_INFO.hours[lang]}</span>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <ScalesHero3D />
          </div>
        </div>
      </section>

      {/* Layer 03: Factual Chambers Overview */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <RevealSection className="grid gap-8 border-b border-slate-200 pb-12 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              {lang === "en" ? "Chambers" : "चैंबर"}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0F172A]">
              {lang === "en"
                ? "Factual & Dignified Practice"
                : "तथ्यात्मक एवं मर्यादित विधिक कार्य"}
            </h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-700 md:col-span-2">
            <p>
              {lang === "en"
                ? "Sewa Legal Solutions operates from Chamber No. 15, Old Building, High Court of Judicature at Allahabad. This website serves strictly as an informational directory in accordance with Rule 36 of the Bar Council of India Rules."
                : "सेवा लीगल सॉल्यूशंस चैंबर संख्या 15, पुराना भवन, उच्च न्यायालय इलाहाबाद से संचालित होता है। यह वेबसाइट भारतीय विधिज्ञ परिषद के नियम 36 के अनुरूप केवल सूचनात्मक उद्देश्य के लिए है।"}
            </p>
            <p className="text-slate-600">
              {lang === "en"
                ? "Visitors can review advocate particulars, factual areas of practice, direct links to official Allahabad High Court utilities, and chamber contact details."
                : "आगंतुक यहाँ अधिवक्ताओं का विवरण, कार्य क्षेत्र, उच्च न्यायालय इलाहाबाद के आधिकारिक पोर्टल लिंक तथा चैंबर संपर्क विवरण देख सकते हैं।"}
            </p>
          </div>
        </RevealSection>

        {/* Advocates Snapshot */}
        <RevealSection className="border-b border-slate-200 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                {lang === "en" ? "Counsel" : "अधिवक्तागण"}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F172A] sm:text-3xl">
                {lang === "en" ? "Chamber Advocates" : "चैंबर के अधिवक्ता"}
              </h2>
            </div>
            <Link
              href="/advocates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] transition hover:text-[#B45309]"
            >
              <span>{lang === "en" ? "Full Particulars" : "पूर्ण विवरण देखें"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADVOCATES.map((adv) => (
              <div
                key={adv.id}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-sm"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                  <img
                    src={adv.image}
                    alt={adv.name[lang]}
                    className="h-full w-full object-cover object-top grayscale transition duration-300 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                    {adv.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#B45309]">
                    {adv.barCouncil[lang]}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {adv.focus[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Practice Areas Snapshot */}
        <RevealSection className="border-b border-slate-200 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                {lang === "en" ? "Jurisdiction" : "क्षेत्राधिकार"}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F172A] sm:text-3xl">
                {lang === "en" ? "Areas of Practice" : "प्रमुख कार्य क्षेत्र"}
              </h2>
            </div>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] transition hover:text-[#B45309]"
            >
              <span>{lang === "en" ? "Explore Scope" : "विस्तृत विवरण"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {PRACTICE_AREAS.slice(0, 4).map((area) => (
              <div
                key={area.id}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
              >
                <h3 className="font-serif text-lg font-semibold text-[#0F172A] sm:w-1/3">
                  {area.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 sm:w-2/3">
                  {area.summary[lang]}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Layer 04: Allahabad HC Utilities + Chamber Contact */}
        <RevealSection className="grid gap-8 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              {lang === "en" ? "Official Portals" : "आधिकारिक पोर्टल"}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]">
              {lang === "en"
                ? "Allahabad High Court Utilities"
                : "इलाहाबाद उच्च न्यायालय सेवाएं"}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {COURT_UTILITIES.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#B45309]/60 hover:shadow-xs"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1E3A8A]">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.portalName}
                    </p>
                  </div>
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#B45309]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              {lang === "en" ? "Chamber Contact" : "चैंबर संपर्क"}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]">
              {CHAMBER_INFO.name[lang]}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div className="space-y-1">
                  <p>{CHAMBER_INFO.address[lang]}</p>
                  <p className="text-xs text-slate-500">
                    {CHAMBER_INFO.secondaryAddress[lang]}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <span>
                  <a href={`tel:${CHAMBER_INFO.phones[0]}`} className="hover:underline">
                    {CHAMBER_INFO.phones[0]}
                  </a>{" "}
                  ·{" "}
                  <a href={`tel:${CHAMBER_INFO.phones[1]}`} className="hover:underline">
                    {CHAMBER_INFO.phones[1]}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <a href={`mailto:${CHAMBER_INFO.email}`} className="break-all hover:underline">
                  {CHAMBER_INFO.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 pt-4 border-t border-slate-100">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:text-[#B45309]"
              >
                <span>
                  {lang === "en"
                    ? "Chamber Hours & Inquiry Form"
                    : "चैंबर समय एवं संपर्क फॉर्म"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
