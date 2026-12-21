import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal, BCI Disclaimer & Privacy Notice",
  description:
    "Bar Council of India Rule 36 Disclaimer, Digital Personal Data Protection Act 2023 Privacy Notice, and Terms of Use for Sewa Legal Solutions.",
  alternates: { canonical: "/legal" },
};

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
