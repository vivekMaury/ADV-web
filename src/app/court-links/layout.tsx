import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Allahabad High Court Utilities",
  description:
    "Direct links to official Allahabad High Court portals: Daily Cause List, Case Status (CCMS), Court View Display Board, and e-Filing Portal.",
  alternates: { canonical: "/court-links" },
};

export default function CourtLinksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
