"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Home, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHAMBER_INFO, COURT_UTILITIES } from "@/data/content";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#0F172A] text-slate-300 no-print">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1: Chambers Address */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Sewa Legal Solutions"
                className="h-14 w-14 shrink-0 rounded-full object-contain"
              />
              <h2 className="font-serif text-lg font-semibold text-white">
                {CHAMBER_INFO.name[lang]}
              </h2>
            </div>
            <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
              <span>{CHAMBER_INFO.shortAddress[lang]}</span>
            </p>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-400">
              <Home className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" aria-hidden="true" />
              <span>{CHAMBER_INFO.secondaryAddress[lang]}</span>
            </p>
            <p className="text-sm text-slate-400">
              <a
                href={`tel:${CHAMBER_INFO.phones[0]}`}
                className="transition hover:text-white"
              >
                {CHAMBER_INFO.phones[0]}
              </a>{" "}
              ·{" "}
              <a
                href={`tel:${CHAMBER_INFO.phones[1]}`}
                className="transition hover:text-white"
              >
                {CHAMBER_INFO.phones[1]}
              </a>
            </p>
            <p className="text-sm text-slate-400">
              <a
                href={`mailto:${CHAMBER_INFO.email}`}
                className="transition hover:text-white"
              >
                {CHAMBER_INFO.email}
              </a>
            </p>
          </div>

          {/* Column 2: Official HC Portals */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              {lang === "en" ? "Official Court Links" : "आधिकारिक न्यायालय लिंक"}
            </h3>
            <ul className="space-y-2 text-sm">
              {COURT_UTILITIES.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
                  >
                    <span>{item.title[lang]}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Compliance */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              {lang === "en" ? "Compliance & Policy" : "नियम एवं नीति"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/legal#disclaimer"
                  className="text-slate-300 transition hover:text-white"
                >
                  {lang === "en"
                    ? "BCI Disclaimer (Permanent)"
                    : "बी.सी.आई. अस्वीकरण (स्थायी)"}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal#privacy"
                  className="text-slate-300 transition hover:text-white"
                >
                  {lang === "en"
                    ? "Privacy Notice (DPDP 2023)"
                    : "गोपनीयता सूचना (DPDP 2023)"}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal#terms"
                  className="text-slate-300 transition hover:text-white"
                >
                  {lang === "en" ? "Terms of Use" : "उपयोग की शर्तें"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>
            © 2026 {CHAMBER_INFO.name[lang]} ·{" "}
            {lang === "en"
              ? "Informational website under BCI Rule 36"
              : "भारतीय विधिज्ञ परिषद नियम 36 के अंतर्गत सूचनात्मक वेबसाइट"}
          </p>
          <p className="mt-2 sm:mt-0">
            {CHAMBER_INFO.court[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
