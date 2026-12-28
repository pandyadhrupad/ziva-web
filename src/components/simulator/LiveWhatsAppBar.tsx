"use client";

import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import type { SimulatorTier } from "@/lib/pricing-data";
import { getTierTestPrompt, getTierWaHref } from "@/components/providers/CurrencyProvider";

const TIER_LABELS: Record<SimulatorTier, string> = {
  desk: "Ziva Desk",
  ai: "Ziva AI",
  flow: "Ziva Flow",
};

export function LiveWhatsAppBar({ activeTier }: { activeTier: SimulatorTier }) {
  const waHref = getTierWaHref(activeTier);
  const promptText = getTierTestPrompt(activeTier);

  return (
    <div className="mt-6 rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 sm:p-5">
      {/* Mobile full-width direct wa.me button */}
      <div className="md:hidden">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55]"
        >
          <span>Test This Live on Your WhatsApp</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </a>
        <p className="mt-2 text-center text-xs text-[#525866]">
          Opens {TIER_LABELS[activeTier]} trigger directly in WhatsApp.
        </p>
      </div>

      {/* Desktop QR + Open in WhatsApp Web */}
      <div className="hidden items-center justify-between gap-6 md:flex">
        <div className="flex items-center gap-4">
          <div className="shrink-0 rounded-xl border border-[#E8E2DC] bg-[#FFFCFA] p-2">
            <QRCodeSVG
              value={waHref}
              size={84}
              bgColor="#FFFCFA"
              fgColor="#111315"
              level="M"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Try {TIER_LABELS[activeTier]} on your own phone
            </p>
            <h3 className="mt-0.5 text-base font-bold text-[#111315]">
              Scan with your camera to trigger this exact workflow
            </h3>
            <p className="mt-1 font-mono text-xs text-[#525866]">
              Pre-filled message: &ldquo;{promptText}&rdquo;
            </p>
          </div>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55]"
        >
          <span>Open in WhatsApp Web</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
