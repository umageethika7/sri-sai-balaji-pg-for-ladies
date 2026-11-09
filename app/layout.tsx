import type { Metadata, Viewport } from "next";
import { Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { GoogleTagManagerNoScript, GoogleTagManagerScript } from "@/components/GoogleTagManager";
import { BUSINESS_NAME, SITE_URL, jsonLd, structuredData } from "@/lib/site";
import "./globals.css";

/** Serif for the wordmark and hero headline, self-hosted by next/font at build time. */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-display",
});

const TITLE = "Sri Sai Balaji Luxury PG for Ladies in BTM 2nd Stage, Bengaluru";
/** Kept to about 160 characters so Google shows it in full instead of cutting it off. */
const DESCRIPTION =
  "Ladies PG in BTM 2nd Stage, Bengaluru with single, two, three and four sharing rooms, three home-style meals a day, Wi-Fi, daily housekeeping and 24/7 security.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: BUSINESS_NAME,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: BUSINESS_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        // Branded preview: name, "Ladies PG in BTM 2nd Stage, Bengaluru", room types and phone, beside a single room photo.
        url: "/assets/photos/sri-sai-balaji-ladies-pg-btm-share.jpg",
        width: 1200,
        height: 630,
        alt: "Sri Sai Balaji Luxury PG for Ladies, BTM 2nd Stage, Bengaluru: 1, 2, 3 and 4 sharing rooms. Call 88833 99299",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/photos/sri-sai-balaji-ladies-pg-btm-share.jpg"],
  },
  // Favicons come from app/favicon.ico, app/icon.svg and app/apple-icon.png (the header building icon).
  // Search Console HTML-tag verification: set NEXT_PUBLIC_GSC_VERIFICATION to the token's content value.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim()
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION.trim() } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f9f8fe",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The home page intro script and page effects add classes to <html> before React hydrates.
    <html lang="en-IN" className={playfair.variable} suppressHydrationWarning>
      <head>
        {/* DM Sans (regular and medium) sets most of the first screen; Playfair Display is preloaded by next/font. */}
        <link
          rel="preload"
          href="/assets/fonts/dm-sans-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="/assets/fonts/dm-sans-medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
        />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        {children}
        <GoogleTagManagerScript />
      </body>
    </html>
  );
}
