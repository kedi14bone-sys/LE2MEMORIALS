import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://le2memorials.co.za"),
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "LE2 Memorials | Premium Tombstones & Monuments South Africa",
    description:
      "Crafted in granite. Built to last generations. Discover budget and luxury ranges of custom tombstones with professional installation.",
    type: "website",
    url: "https://le2memorials.co.za",
    locale: "en_ZA",
    siteName: "LE2 Memorials",
  },
  twitter: {
    card: "summary_large_image",
    title: "LE2 Memorials | Premium Tombstones",
    description: "Elegant and durable granite monuments crafted with care.",
  },
  icons: {
    icon: "/Logo/circle-icon.png",
    shortcut: "/Logo/circle-icon.png",
    apple: "/Logo/circle-icon.png",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <style>{`
          :root {
            --font-display: 'Poppins', 'Cormorant Garamond', 'Georgia', serif;
            --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }
        `}</style>
      </head>
      <body>
        <AuthProvider>
          <ClientLayoutWrapper>
            {children}
          </ClientLayoutWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}

