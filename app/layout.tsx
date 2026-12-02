import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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
  "Mortgage pricing engine and lock desk. Every basis point visible in the final price, AI scenario pricing, and a public price from 0.5 bp of locked volume.";

export const metadata: Metadata = {
  // Without a base URL, Next.js builds the share image URL from localhost.
  metadataBase: new URL("https://ratesboard.com"),
  title: {
    default: "Ratesboard | Mortgage pricing engine and lock desk",
    template: "%s · Ratesboard",
  },
  description: SITE_DESCRIPTION,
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
    siteName: "Ratesboard",
    title: "Ratesboard | The pricing engine that shows its work",
    description:
      "Every basis point visible in the final price. Public pricing from 0.5 bp of locked volume.",
    images: [
      {
        url: "/brand/ratesboard-og.png",
        width: 1200,
        height: 630,
        alt: "Ratesboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ratesboard | The pricing engine that shows its work",
    description:
      "Every basis point visible in the final price. Public pricing from 0.5 bp of locked volume.",
    images: ["/brand/ratesboard-og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${plexMono.variable} ${plusJakarta.className}`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
