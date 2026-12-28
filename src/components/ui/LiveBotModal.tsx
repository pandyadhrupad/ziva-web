"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { SITE_CONFIG } from "@/lib/config";
import type { SimulatorTier } from "@/lib/pricing-data";
import { getTierTestPrompt, getTierWaHref, useZiva } from "@/components/providers/CurrencyProvider";

const TIER_OPTIONS: { id: SimulatorTier; label: string }[] = [
  { id: "desk", label: "Ziva Desk" },
  { id: "ai", label: "Ziva AI" },
  { id: "flow", label: "Ziva Flow" },
];

export function LiveBotModal() {
  const { modalOpen, modalTier, setModalTier, closeBotModal } = useZiva();

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeBotModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, closeBotModal]);

  if (!modalOpen) return null;

  const waHref = getTierWaHref(modalTier);
  const promptText = getTierTestPrompt(modalTier);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-bot-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/50 p-4 backdrop-blur-xs"
      onClick={closeBotModal}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E8E2DC] bg-[#FFFCFA] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              Live WhatsApp Cloud API Demo
            </span>
            <h2
              id="live-bot-modal-title"
              className="mt-2 text-xl font-bold tracking-tight text-[#111315]"
            >
              Scan to test Ziva on your phone
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBotModal}
            aria-label="Close modal"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E8E2DC] bg-[#FFFFFF] text-[#525866] hover:text-[#111315]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-[#E8E2DC] bg-[#F6F2EE] p-1">
          {TIER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setModalTier(opt.id)}
              className={`min-h-[44px] rounded-lg px-2 text-xs font-semibold transition-colors ${
                modalTier === opt.id
                  ? "bg-[#FFFFFF] text-[#0F766E] shadow-xs"
                  : "text-[#525866] hover:text-[#111315]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center rounded-xl border border-[#E8E2DC] bg-[#FFFFFF] p-5">
          <QRCodeSVG
            value={waHref}
            size={188}
            bgColor="#FFFFFF"
            fgColor="#111315"
            level="M"
          />
          <p className="mt-3 text-center text-xs text-[#525866]">
            Point your phone camera to open WhatsApp with pre-filled trigger:
          </p>
          <p className="mt-1.5 rounded-lg bg-[#F6F2EE] px-3 py-1.5 text-center font-mono text-xs text-[#111315]">
            {promptText}
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55]"
          >
            <span>Open in WhatsApp Web</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="text-center font-mono text-xs text-[#525866]">
            Official Demo Number: {SITE_CONFIG.waDisplayNumber}
          </p>
        </div>
      </div>
    </div>
  );
}
