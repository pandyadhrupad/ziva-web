"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { useZiva } from "@/components/providers/CurrencyProvider";
import type { SimulatorTier } from "@/lib/pricing-data";

export function SimulatorJumpLink({
  tier,
  label = "See in Simulator",
}: {
  tier: SimulatorTier;
  label?: string;
}) {
  const { jumpToTier } = useZiva();

  return (
    <button
      type="button"
      onClick={() => jumpToTier(tier)}
      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#0B5B55]"
    >
      <span>{label}</span>
      <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
}
