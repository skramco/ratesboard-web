import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OG_IMAGE, SITE_JSON_LD, SITE_NAME } from "@/lib/seo";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-sans",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-mono-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-mono",
});

const SITE_DESCRIPTION =
  "Ratesboard is a mortgage pricing engine and lock desk: a product and pricing engine (PPE) that shows every basis point in the final price, with AI scenario pricing and a public price from 0.5 bp of locked volume.";

export const metadata: Metadata = {
  // Without a base URL, Next.js builds the share image URL from localhost.
  metadataBase: new URL("https://ratesboard.com"),
  title: {
    default: "Ratesboard | Mortgage pricing engine (PPE) and lock desk",
    template: "%s · Ratesboard",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "mortgage pricing engine",
    "product and pricing engine",
    "PPE",
    "mortgage PPE",
    "mortgage lock desk",
    "lock policy",
    "correspondent pricing",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/brand/favicon.ico" },
      { url: "/brand/ratesboard-icon-color.png", type: "image/png", sizes: "512x512" },
      { url: "/brand/ratesboard-icon-color.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/brand/ratesboard-icon-color-180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    title: "Ratesboard | The pricing engine that shows its work",
    description:
      "Every basis point visible in the final price. Public pricing from 0.5 bp of locked volume.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ratesboard | The pricing engine that shows its work",
    description:
      "Every basis point visible in the final price. Public pricing from 0.5 bp of locked volume.",
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${plexMono.variable} ${plusJakarta.className}`}>
        <script
          type="application/ld+json"
          // Static structured data from lib/seo.ts, no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
