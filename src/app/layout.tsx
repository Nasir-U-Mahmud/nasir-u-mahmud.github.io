import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import { GoogleAnalytics } from '@next/third-parties/google';
import StructuredData from "@/components/StructuredData";
import Providers from "@/components/Providers";
import { SEO } from "./seo-config";
import { SITE_URL } from "@/content/profile";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google Fonts at runtime.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-24LZ4LNEB0";

export const viewport: Viewport = {
  themeColor: "#f3f0ea",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: SEO.title,
  description: SEO.description,
  keywords: SEO.keywords,
  openGraph: SEO.openGraph,
  verification: {
    google: 'google2a8060b2994a8a94',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-primary">
          Skip to content
        </a>
        <StructuredData />
        <Providers>{children}</Providers>
        <GoogleAnalytics gaId={GA_ID} nonce={nonce} />
      </body>
    </html>
  );
}
