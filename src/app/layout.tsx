import type { Metadata } from "next";
import {
  Inter,
  Cormorant_Garamond,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { DisclaimerGate } from "@/components/DisclaimerGate";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sewa Legal Solutions | High Court of Judicature at Allahabad",
    template: "%s | Sewa Legal Solutions",
  },
  description:
    "Informational chambers directory for Sewa Legal Solutions (Ashutosh Kumar Shukla & Associates), Chamber No. 15, Old Building, High Court of Judicature at Allahabad.",
};

const legalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Sewa Legal Solutions",
  description:
    "Advocates practicing before the High Court of Judicature at Allahabad. Informational website compliant with Bar Council of India Rule 36.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chamber No. 15, Old Building, High Court",
    addressLocality: "Allahabad (Prayagraj)",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  telephone: ["+91-7355167548", "+91-9794898705"],
  email: "ashutoshshuklabhu2017@gmail.com",
  attorney: [
    { "@type": "Person", name: "Ashutosh Kumar Shukla" },
    { "@type": "Person", name: "Ankit Kumar Dubey" },
    { "@type": "Person", name: "Kshama Tripathi" },
    { "@type": "Person", name: "Digvijay Nath Tiwari" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${notoDevanagari.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(legalServiceJsonLd),
          }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>
            <DisclaimerGate />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
