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
  metadataBase: new URL("https://sewalegalsolutions.com"),
  title: {
    default: "Sewa Legal Solutions | High Court of Judicature at Allahabad",
    template: "%s | Sewa Legal Solutions",
  },
  description:
    "Informational chambers directory for Sewa Legal Solutions (Ashutosh Kumar Shukla & Associates), Chamber No. 15, Old Building, High Court of Judicature at Allahabad.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://sewalegalsolutions.com",
    siteName: "Sewa Legal Solutions",
    title: "Sewa Legal Solutions | High Court of Judicature at Allahabad",
    description:
      "Serving you with excellence. Informational chambers directory for Sewa Legal Solutions at Chamber No. 15, Old Building, High Court, Allahabad.",
    locale: "en_IN",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary",
    title: "Sewa Legal Solutions | High Court of Judicature at Allahabad",
    description:
      "Informational chambers directory at Chamber No. 15, Old Building, High Court of Judicature at Allahabad.",
  },
};

const legalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Sewa Legal Solutions",
  slogan: "Serving you with excellence",
  url: "https://sewalegalsolutions.com",
  logo: "https://sewalegalsolutions.com/logo.png",
  description:
    "Advocates practicing before the High Court of Judicature at Allahabad. Informational website compliant with Bar Council of India Rule 36.",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Uttar Pradesh",
  },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Chamber No. 15, Old Building, High Court",
      addressLocality: "Allahabad (Prayagraj)",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "HIG 13, Devprayag Colony, Jhakawa",
      addressLocality: "Prayagraj",
      addressRegion: "Uttar Pradesh",
      postalCode: "211012",
      addressCountry: "IN",
    },
  ],
  telephone: ["+91-7355167548", "+91-9794898705"],
  email: "ashutoshshuklabhu2017@gmail.com",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:30",
    closes: "17:00",
  },
  attorney: [
    { "@type": "Person", name: "Ashutosh Kumar Shukla" },
    { "@type": "Person", name: "Kshama Tripathi" },
    { "@type": "Person", name: "Vicky Yadav" },
    { "@type": "Person", name: "Kritika Sinha" },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Sewa Legal Solutions located in Prayagraj?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sewa Legal Solutions operates from Chamber No. 15, Old Building, High Court of Judicature at Allahabad, Prayagraj, Uttar Pradesh, and also maintains an office/residential address at HIG 13, Devprayag Colony, Jhakawa, Prayagraj – 211012.",
      },
    },
    {
      "@type": "Question",
      name: "Which advocates are associated with Sewa Legal Solutions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The advocates listed in the Sewa Legal Solutions chambers directory are Ashutosh Kumar Shukla (B.Sc., LL.B., DDU Gorakhpur University), Kshama Tripathi (LL.B.), Vicky Yadav (B.A., LL.B.), and Kritika Sinha (B.Com., LL.B.), enrolled with the Bar Council of Uttar Pradesh and practicing before the High Court of Judicature at Allahabad.",
      },
    },
    {
      "@type": "Question",
      name: "How can I check the Allahabad High Court Cause List or Case Status?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can access direct links to the official Allahabad High Court Cause List, Case Status (CCMS), Court View Display Board, and e-Filing Portal on the Court Links page at https://sewalegalsolutions.com/court-links.",
      },
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd),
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
