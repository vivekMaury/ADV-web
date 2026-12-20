"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHAMBER_INFO, NAV_LINKS } from "@/data/content";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-[68px] w-full transition-colors duration-300 no-print ${
        scrolled
          ? "border-b border-slate-200/80 bg-[#F8FAFC]/85 backdrop-blur-md shadow-xs"
          : "border-b border-slate-200/60 bg-[#F8FAFC]/95"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Emblem + Firm Name */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B] shadow-xs ring-1 ring-[#B45309]/30 transition-transform duration-200 group-hover:scale-105">
            <Scale className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="leading-none">
            <span className="block font-serif text-[17px] font-bold tracking-tight text-[#0F172A] sm:text-xl">
              {CHAMBER_INFO.name[lang]}
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.09em] text-[#B45309] sm:text-[11px]">
              {CHAMBER_INFO.shortCourt[lang]}
            </span>
          </div>
        </Link>

        {/* Center: 5 Clean Links (Desktop) */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#0F172A]"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                {link.label[lang]}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#B45309] transition-all duration-200 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: EN | हिं Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center rounded-md border border-slate-300 bg-white p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language Selector"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded px-2 py-1 transition-colors ${
                lang === "en"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`rounded px-2 py-1 transition-colors ${
                lang === "hi"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
              aria-pressed={lang === "hi"}
            >
              हिं
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-[#0F172A] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="border-b border-slate-200 bg-[#F8FAFC] px-4 py-4 shadow-lg md:hidden"
          aria-label="Mobile Navigation"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "bg-[#0F172A] text-white"
                        : "text-slate-700 hover:bg-slate-200/60"
                    }`}
                  >
                    {link.label[lang]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
