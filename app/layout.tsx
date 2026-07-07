import type { Metadata } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";

import { HERO_VIDEO } from "@/data/site-content";

import "./globals.css";
import "./responsive.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "MZ Extraordinary Details — DFW Luxury Auto Detailing",
  description:
    "Premium auto detailing for Dallas–Fort Worth. Interior reset, exterior shine, and the signature full detail — handled with the care your vehicle deserves.",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactNode => {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <head>
        <link rel="preload" href={HERO_VIDEO} as="video" type="video/mp4" />
      </head>
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;
