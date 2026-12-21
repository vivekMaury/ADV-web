import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advocates",
  description:
    "Factual particulars of Advocates Ashutosh Kumar Shukla, Kshama Tripathi, Vicky Yadav, and Kritika Sinha practicing at the High Court of Judicature at Allahabad.",
  alternates: { canonical: "/advocates" },
};

export default function AdvocatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
