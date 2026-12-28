"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useZiva } from "@/components/providers/CurrencyProvider";
import type { SimulatorTier } from "@/lib/pricing-data";

interface TierSummaryItem {
  id: SimulatorTier;
  title: string;
  subtitle: string;
  outcome: string;
  badge?: string;
}

const HERO_TIERS: TierSummaryItem[] = [
  {
    id: "desk",
    title: "Ziva Desk",
    subtitle: "Menus + Google Sheets",
    outcome:
      "Send PDF catalogs, run button menus, and log every buyer inquiry into Google Sheets automatically.",
  },
  {
    id: "ai",
    title: "Ziva AI",
    subtitle: "Gujarati & Hinglish Catalogs",
    badge: "Most Popular",
    outcome:
      "Answer MOQ and bulk pricing questions directly from your rate card, then pause AI cleanly for sales handoff.",
  },
  {
    id: "flow",
    title: "Ziva Flow",
    subtitle: "Shopify + Razorpay + GST PDF",
    outcome:
      "Convert COD orders to prepaid links, push tracking updates, and send verified GST invoices automatically.",
  },
];

export function HeroTierCards() {
  const { activeTier, jumpToTier } = useZiva();

  return (
    <div className="space-y-3">
      {HERO_TIERS.map((tier) => {
        const isSelected = activeTier === tier.id;
        return (
          <button
            key={tier.id}
            type="button"
            onClick={() => jumpToTier(tier.id)}
            className={`group w-full min-h-[44px] rounded-xl border p-4 text-left transition-colors ${
              isSelected
                ? "border-[#0F766E] bg-[#FFFFFF]"
                : "border-[#E8E2DC] bg-[#FFFFFF] hover:border-[#D4CBC2] hover:bg-[#F6F2EE]/50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-[#111315]">
                    {tier.title}
                  </span>
                  <span className="text-xs font-medium text-[#525866]">
                    {tier.subtitle}
                  </span>
                  {tier.badge && (
                    <span className="rounded-full bg-[#FDF3E7] px-2.5 py-0.5 text-[11px] font-semibold text-[#C26D1F]">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                  {tier.outcome}
                </p>
              </div>
              <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0F766E] group-hover:translate-x-0.5 transition-transform">
                <span className="hidden sm:inline">Preview</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
