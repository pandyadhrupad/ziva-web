"use client";

import React from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { getTierWaHref, useZiva } from "@/components/providers/CurrencyProvider";
import type { SimulatorTier } from "@/lib/pricing-data";

export function LiveBotTrigger({
  label = "Test Ziva on WhatsApp",
  tier,
  className = "",
}: {
  label?: string;
  tier?: SimulatorTier;
  className?: string;
}) {
  const { activeTier, openBotModal } = useZiva();
  const targetTier = tier ?? activeTier;
  const waHref = getTierWaHref(targetTier);

  return (
    <>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55] md:hidden ${className}`}
      >
        <MessageSquare className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      </a>
      <button
        type="button"
        onClick={() => openBotModal(targetTier)}
        className={`hidden min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55] md:inline-flex ${className}`}
      >
        <MessageSquare className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{label}</span>
      </button>
    </>
  );
}
