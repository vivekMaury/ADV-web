"use client";

import React from "react";
import { Printer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHAMBER_INFO, DISCLAIMER_TEXT } from "@/data/content";

export default function LegalPage() {
  const { lang } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
            {CHAMBER_INFO.name[lang]}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
            {lang === "en"
              ? "Legal, BCI Disclaimer & Privacy Notice"
              : "विधिक, बी.सी.आई. अस्वीकरण एवं गोपनीयता सूचना"}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#B45309] hover:text-[#B45309]"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>{lang === "en" ? "Print (A4)" : "प्रिंट (A4)"}</span>
        </button>
      </div>

      <div className="mt-10 space-y-12 text-sm leading-relaxed text-slate-800">
        {/* 1. Permanent BCI Rule 36 Disclaimer */}
        <section id="disclaimer" className="scroll-mt-24 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
            {DISCLAIMER_TEXT.title[lang]}
          </h2>
          <p>{DISCLAIMER_TEXT.intro[lang]}</p>
          <ul className="list-disc space-y-2 pl-5">
            {DISCLAIMER_TEXT.points[lang].map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </section>

        {/* 2. Privacy Notice (DPDP Act 2023) */}
        <section id="privacy" className="scroll-mt-24 space-y-4 border-t border-slate-200 pt-8">
          <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
            {lang === "en"
              ? "Privacy Notice (DPDP Act, 2023 & Rules)"
              : "गोपनीयता सूचना (डीपीडीपी अधिनियम, 2023 एवं नियम)"}
          </h2>
          <p>
            {lang === "en"
              ? "This Privacy Notice is published in alignment with the Digital Personal Data Protection Act, 2023 (India) and the DPDP Rules notified in November 2025."
              : "यह गोपनीयता सूचना डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 एवं नवंबर 2025 में अधिसूचित नियमों के अनुरूप प्रकाशित की गई है।"}
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              {lang === "en"
                ? "Minimal Data Collection: This informational website does not use advertising trackers or third-party behavioral cookies. Browser sessionStorage is used solely to remember your BCI Rule 36 disclaimer acknowledgement during your session."
                : "न्यूनतम डेटा संग्रहण: यह वेबसाइट विज्ञापन ट्रैकर या तृतीय-पक्ष कुकीज़ का उपयोग नहीं करती। सत्र के दौरान आपके अस्वीकरण की पुष्टि को याद रखने के लिए केवल sessionStorage का उपयोग किया जाता है।"}
            </li>
            <li>
              {lang === "en"
                ? "Voluntary Inquiries: Contact details voluntarily submitted through the chamber inquiry form or email are used strictly to respond to your scheduling or chamber inquiry."
                : "स्वैच्छिक पूछताछ: संपर्क फॉर्म या ईमेल के माध्यम से दी गई जानकारी का उपयोग केवल आपकी पूछताछ का उत्तर देने के लिए किया जाता है।"}
            </li>
            <li>
              {lang === "en"
                ? `Data Principal Rights: You may request correction or deletion of any personal contact information shared with the chambers by writing to ${CHAMBER_INFO.email}.`
                : `डेटा अधिकार: आप ${CHAMBER_INFO.email} पर ईमेल करके अपने द्वारा साझा की गई संपर्क जानकारी में सुधार या विलोपन का अनुरोध कर सकते हैं।`}
            </li>
          </ul>
        </section>

        {/* 3. Terms of Use */}
        <section id="terms" className="scroll-mt-24 space-y-4 border-t border-slate-200 pt-8">
          <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
            {lang === "en" ? "Terms of Use" : "उपयोग की शर्तें"}
          </h2>
          <p>
            {lang === "en"
              ? "All materials on this website are provided strictly for informational reference regarding Sewa Legal Solutions, Chamber No. 15, Old Building, High Court of Judicature at Allahabad. External links to official Allahabad High Court portals are provided solely for user convenience."
              : "इस वेबसाइट की समस्त सामग्री सेवा लीगल सॉल्यूशंस, चैंबर संख्या 15, पुराना भवन, उच्च न्यायालय इलाहाबाद के संदर्भ में केवल सूचनात्मक उद्देश्य के लिए है। आधिकारिक उच्च न्यायालय पोर्टल के बाहरी लिंक केवल उपयोगकर्ता की सुविधा के लिए दिए गए हैं।"}
          </p>
        </section>
      </div>
    </div>
  );
}
