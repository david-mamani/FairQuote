import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "FairQuote - AI-Powered Repair Estimate Auditor",
  description:
    "Stop getting overcharged by mechanics. FairQuote uses AI to audit your repair estimates against real-time market data and detect pricing anomalies instantly.",
  keywords: [
    "repair estimate",
    "AI audit",
    "mechanic pricing",
    "fair pricing",
    "auto repair",
    "overcharge detection",
  ],
  openGraph: {
    title: "FairQuote - AI-Powered Repair Estimate Auditor",
    description:
      "Stop getting overcharged. Let AI audit your repair estimates against real-time market data.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="antialiased font-[family-name:var(--font-geist)]">
        {/* Hidden SVG filter for Liquid Glass displacement effect */}
        <svg
          aria-hidden="true"
          className="absolute w-0 h-0 overflow-hidden"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="liquid-glass">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015"
                numOctaves={2}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={5}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {children}
      </body>
    </html>
  );
}
