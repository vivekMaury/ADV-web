"use client";

import React, { useState } from "react";
import { AlertTriangle, Clock, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHAMBER_INFO } from "@/data/content";
import { RevealSection } from "@/components/RevealSection";

export default function ContactPage() {
  const { lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <RevealSection className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
          {CHAMBER_INFO.court[lang]}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
          {lang === "en" ? "Chamber & Contact" : "चैंबर एवं संपर्क विवरण"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {lang === "en"
            ? "Verified chamber location and communication details for Sewa Legal Solutions at the High Court of Judicature at Allahabad."
            : "उच्च न्यायालय, इलाहाबाद में सेवा लीगल सॉल्यूशंस का सत्यापित चैंबर पता एवं संपर्क विवरण।"}
        </p>
      </RevealSection>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Chamber Particulars */}
        <RevealSection className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
              {CHAMBER_INFO.name[lang]}
            </h2>

            <dl className="mt-5 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0F172A]">
                    {lang === "en" ? "Chamber Address" : "चैंबर पता"}
                  </dt>
                  <dd className="mt-0.5">
                    <address className="not-italic">
                      {CHAMBER_INFO.address[lang]}
                    </address>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0F172A]">
                    {lang === "en" ? "Residential / Office Address" : "आवास / कार्यालय पता"}
                  </dt>
                  <dd className="mt-0.5">
                    <address className="not-italic">
                      {CHAMBER_INFO.secondaryAddress[lang]}
                    </address>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0F172A]">
                    {lang === "en" ? "Telephone" : "दूरभाष"}
                  </dt>
                  <dd className="mt-0.5 space-x-3">
                    <a href={`tel:${CHAMBER_INFO.phones[0]}`} className="hover:underline">
                      {CHAMBER_INFO.phones[0]}
                    </a>
                    <span>·</span>
                    <a href={`tel:${CHAMBER_INFO.phones[1]}`} className="hover:underline">
                      {CHAMBER_INFO.phones[1]}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0F172A]">
                    {lang === "en" ? "Email" : "ईमेल"}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${CHAMBER_INFO.email}`}
                      className="break-all hover:underline"
                    >
                      {CHAMBER_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0F172A]">
                    {lang === "en" ? "Chamber Hours" : "चैंबर समय"}
                  </dt>
                  <dd className="mt-0.5">{CHAMBER_INFO.hours[lang]}</dd>
                </div>
              </div>
            </dl>
          </div>
        </RevealSection>

        {/* Short Inquiry Form with Confidentiality Warning */}
        <RevealSection className="lg:col-span-7" delay={0.05}>
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
              {lang === "en" ? "General Chamber Inquiry" : "सामान्य चैंबर पूछताछ"}
            </h2>

            <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
              <p>
                {lang === "en"
                  ? "Important: Do not upload or include confidential case documents, matter numbers, or privileged facts in this form until formal engagement is confirmed. Submitting an inquiry does not create an advocate-client relationship."
                  : "महत्वपूर्ण: औपचारिक नियुक्ति की पुष्टि होने तक इस फॉर्म में गोपनीय वाद दस्तावेज, वाद संख्या या विशेषाधिकार प्राप्त तथ्य साझा न करें। पूछताछ भेजने से अधिवक्ता-मुवक्किल संबंध स्थापित नहीं होता।"}
              </p>
            </div>

            {submitted ? (
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold">
                    {lang === "en"
                      ? "Inquiry Recorded"
                      : "आपकी पूछताछ दर्ज हो गई है"}
                  </p>
                  <p className="mt-1 text-xs">
                    {lang === "en"
                      ? `For urgent chamber scheduling, please call ${CHAMBER_INFO.phones[0]} or email ${CHAMBER_INFO.email}.`
                      : `तत्काल संपर्क के लिए कृपया ${CHAMBER_INFO.phones[0]} पर कॉल करें या ${CHAMBER_INFO.email} पर ईमेल करें।`}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {lang === "en" ? "Full Name" : "पूरा नाम"}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#B45309] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {lang === "en" ? "Phone Number" : "फोन नंबर"}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#B45309] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {lang === "en" ? "Subject (Brief)" : "विषय (संक्षिप्त)"}
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#B45309] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {lang === "en"
                      ? "Brief Note (Non-Confidential)"
                      : "संक्षिप्त संदेश (गैर-गोपनीय)"}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#B45309] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E3A8A]"
                >
                  {lang === "en" ? "Send Inquiry" : "संदेश भेजें"}
                </button>
              </form>
            )}
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
