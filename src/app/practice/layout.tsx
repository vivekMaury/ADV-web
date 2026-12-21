import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Areas of Practice",
  description:
    "Factual overview of practice areas before the High Court of Judicature at Allahabad: Constitutional Writs, Criminal & Bail, Civil & Appellate, Service, and Revenue matters.",
  alternates: { canonical: "/practice" },
};

export default function PracticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
