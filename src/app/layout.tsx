import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const OG_TITLE = "Ziva: 24/7 WhatsApp Automation for Leads, AI & Orders";
const OG_DESCRIPTION =
  "Capture leads to Sheets, answer catalogs in Gujarati/Hinglish, automate orders.";
const OG_IMAGE_URL = `${SITE_CONFIG.siteUrl}/og-ziva.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: OG_TITLE,
    template: "%s | Ziva",
  },
  description: OG_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.siteUrl,
    siteName: "Ziva",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFCFA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FFFCFA] text-[#111315] antialiased">
        {children}
      </body>
    </html>
  );
}
