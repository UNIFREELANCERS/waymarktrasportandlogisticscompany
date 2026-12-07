import type { Metadata } from "next";
import { OpeningAnimation } from "@/components/opening-animation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Waymark Global Logistics | Transport & Logistics",
  description:
    "Dependable road freight and logistics support for businesses moving goods with purpose.",
  openGraph: {
    title: "Waymark Global Logistics | Transport & Logistics",
    description:
      "Road freight and logistics support, planned around the way your business moves.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <OpeningAnimation />
        {children}
      </body>
    </html>
  );
}
