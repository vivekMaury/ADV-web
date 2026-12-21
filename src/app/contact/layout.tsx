import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chamber & Contact",
  description:
    "Chamber No. 15, Old Building, High Court, Allahabad and HIG 13, Devprayag Colony, Jhakawa, Prayagraj – 211012. Contact Sewa Legal Solutions.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
