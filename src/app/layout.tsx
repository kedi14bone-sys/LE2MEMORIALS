import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";

// Configure premium fonts
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LE2 Memorials | Premium Tombstones & Monuments South Africa",
  description:
    "Experience world-class craftsmanship with LE2 Memorials. Discover our Budget & Premium tombstone ranges. Request custom engraving and instant online quotes.",
  keywords: [
    "tombstones South Africa",
    "granite headstones",
    "monuments Johannesburg",
    "premium grave stones",
    "layby tombstones",
    "custom memorials",
    "deluxe headstones South Africa"
  ],
  openGraph: {
    title: "LE2 Memorials | Premium Tombstones & Monuments South Africa",
    description:
      "Crafted in granite. Built to last generations. Discover budget and luxury ranges of custom tombstones with professional installation.",
    type: "website",
    locale: "en_ZA",
    siteName: "LE2 Memorials",
  },
  twitter: {
    card: "summary_large_image",
    title: "LE2 Memorials | Premium Tombstones",
    description: "Elegant and durable granite monuments crafted with care.",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${poppins.variable}`}>
      <head>
        {/* Set fonts variables globally */}
        <style>{`
          :root {
            --font-display: var(--font-poppins), sans-serif;
            --font-body: var(--font-inter), sans-serif;
          }
        `}</style>
      </head>
      <body>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
