import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "MUPPRA Nature Retreat & Holiday Stay | Peaceful Getaway in Bhukum, Pune",
    template: "%s | MUPPRA Nature Retreat",
  },
  description:
    "Escape the city to MUPPRA's peaceful 25-acre nature retreat in Khatpewadi, Bhukum near Pune. Hill-view AC cottages, Pathyam Satvik farm-to-table dining, 100+ Tharparkar cow Gaushala, morning birdwatching, and 2–5 day digital-detox stays 20–30 minutes from Chandni Chowk.",
  keywords: [
    "nature retreat near Pune",
    "weekend getaway near Pune",
    "peaceful holiday stay Pune",
    "farm stay near Pune",
    "Bhukum nature stay",
    "Mulshi road retreat",
    "MUPPRA retreat",
    "family getaway Pune",
  ],
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "MUPPRA Nature Retreat",
    title: "MUPPRA — Escape the Ordinary. Reconnect with Nature.",
    description:
      "A tranquil nature retreat and holiday stay tucked into Bhukum's green foothills near Pune. Thoughtful stays, unhurried outdoor walks, farm-fresh Sattvik food, and quiet time with family and friends.",
    ...(siteUrl
      ? {
          images: [
            {
              url: "/images/hero-bhukum.webp",
              width: 1376,
              height: 768,
              alt: "MUPPRA Nature Retreat cottages and lush green lawns in Bhukum, Pune",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "MUPPRA Nature Retreat & Holiday Stay | Bhukum, Pune",
    description:
      "A peaceful nature retreat and weekend getaway in Bhukum, Pune. Slow mornings, greenery, and wholesome traditional dining.",
    ...(siteUrl ? { images: ["/images/hero-bhukum.webp"] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      {!siteUrl && (
        <head>
          <meta property="og:image" content="/images/hero-bhukum.webp" />
          <meta property="og:image:width" content="1376" />
          <meta property="og:image:height" content="768" />
          <meta name="twitter:image" content="/images/hero-bhukum.webp" />
        </head>
      )}
      <body className="min-h-screen bg-cream text-ink selection:bg-olive selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
