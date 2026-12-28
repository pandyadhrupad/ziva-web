import React from "react";
import { Bot, FileSpreadsheet, ReceiptIndianRupee } from "lucide-react";
import { SimulatorJumpLink } from "@/components/ui/SimulatorJumpLink";
import type { SimulatorTier } from "@/lib/pricing-data";

interface BentoCard {
  tier: SimulatorTier;
  name: string;
  tag: string;
  headline: string;
  body: string;
  icon: React.ReactNode;
}

const BENTO_CARDS: BentoCard[] = [
  {
    tier: "desk",
    name: "Ziva Desk",
    tag: "Menus + Sheets · Zero AI",
    headline:
      "Never miss an after-hours IndiaMART or WhatsApp inquiry.",
    body: "Capture product, quantity, and city straight into Google Sheets with interactive menus and instant PDF catalogs.",
    icon: <FileSpreadsheet className="h-5 w-5 text-[#0F766E]" strokeWidth={1.75} />,
  },
  {
    tier: "ai",
    name: "Ziva AI",
    tag: "Multilingual Catalogs",
    headline:
      "Free your sales team from answering the same MOQ and pricing questions all day.",
    body: "Handles Gujarati, Hinglish, and English buyer queries strictly from your PDF rate cards and pauses AI when your team steps in.",
    icon: <Bot className="h-5 w-5 text-[#0F766E]" strokeWidth={1.75} />,
  },
  {
    tier: "flow",
    name: "Ziva Flow",
    tag: "Shopify + Payments + GST",
    headline:
      "Convert COD orders to prepaid and automate tracking plus GST invoices.",
    body: "Send Razorpay or Stripe payment nudges, push live Shopify fulfillment alerts, and issue GST invoice PDFs the moment payment clears.",
    icon: <ReceiptIndianRupee className="h-5 w-5 text-[#C26D1F]" strokeWidth={1.75} />,
  },
];

export function WorkflowBento() {
  return (
    <section
      aria-labelledby="outcomes-heading"
      className="border-b border-[#E8E2DC] bg-[#F6F2EE]/55 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#525866] border border-[#E8E2DC]">
            Commercial Outcomes
          </span>
          <h2
            id="outcomes-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#111315] sm:text-4xl"
          >
            Built for how B2B and D2C teams actually sell on WhatsApp
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {BENTO_CARDS.map((card) => (
            <article
              key={card.tier}
              className="flex flex-col justify-between rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E2DC] bg-[#FFFCFA]">
                    {card.icon}
                  </div>
                  <span className="rounded-full bg-[#F6F2EE] px-3 py-1 text-[11px] font-semibold text-[#525866]">
                    {card.tag}
                  </span>
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  {card.name}
                </p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#111315]">
                  {card.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                  {card.body}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E8E2DC] pt-3">
                <SimulatorJumpLink tier={card.tier} label="See in Simulator" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
