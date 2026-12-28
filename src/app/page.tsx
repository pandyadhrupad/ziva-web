import React from "react";
import { headers } from "next/headers";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { FounderTrustAndFaq } from "@/components/sections/FounderTrustAndFaq";
import { Hero } from "@/components/sections/Hero";
import { MetaComparison } from "@/components/sections/MetaComparison";
import { PricingSection } from "@/components/sections/PricingSection";
import { TierMatcher } from "@/components/sections/TierMatcher";
import { WorkflowBento } from "@/components/sections/WorkflowBento";
import { WhatsAppSimulator } from "@/components/simulator/WhatsAppSimulator";
import { LiveBotModal } from "@/components/ui/LiveBotModal";
import { SITE_CONFIG } from "@/lib/config";

export default async function HomePage() {
  const headerList = await headers();
  const geoCountry =
    headerList.get("x-vercel-ip-country") ??
    headerList.get("cf-ipcountry") ??
    null;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Ziva",
    applicationCategory: "BusinessApplication",
    operatingSystem: "WhatsApp Cloud API, Web",
    url: SITE_CONFIG.siteUrl,
    description:
      "Official Meta WhatsApp Cloud API automation for lead capture to Google Sheets, Gujarati/Hinglish/English catalog support, and Shopify/Razorpay/Stripe order workflows.",
    creator: {
      "@type": "Person",
      name: SITE_CONFIG.legalEntityName,
      url: SITE_CONFIG.parentUrl,
    },
    offers: [
      {
        "@type": "Offer",
        name: "Ziva Desk",
        priceCurrency: "INR",
        price: "10000",
        description: "Deterministic WhatsApp menus, PDF catalogs, and Google Sheets capture.",
      },
      {
        "@type": "Offer",
        name: "Ziva AI",
        priceCurrency: "INR",
        price: "25000",
        description: "Multilingual Gujarati, Hinglish, and English PDF-grounded WhatsApp AI.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <CurrencyProvider initialGeoCountry={geoCountry}>
        <Navbar />
        <main>
          <Hero />
          <WhatsAppSimulator />
          <WorkflowBento />
          <MetaComparison />
          <PricingSection />
          <TierMatcher />
          <FounderTrustAndFaq />
        </main>
        <Footer />
        <LiveBotModal />
      </CurrencyProvider>
    </>
  );
}
