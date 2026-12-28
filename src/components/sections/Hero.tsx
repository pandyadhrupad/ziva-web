import React from "react";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { HeroTierCards } from "@/components/ui/HeroTierCards";
import { LiveBotTrigger } from "@/components/ui/LiveBotTrigger";

export function Hero() {
  return (
    <section className="border-b border-[#E8E2DC] bg-[#FFFCFA] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#0F766E]/25 bg-[#E6F4F1] px-3.5 py-1.5 text-xs font-semibold text-[#0F766E]">
            <span>Official Meta WhatsApp Cloud API · 0% Message Markup</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-[-0.025em] leading-[1.1] text-[#111315] sm:text-5xl lg:text-[3.25rem]">
            Turn WhatsApp inquiries into qualified leads and paid orders, 24/7.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-lg">
            Stop losing buyers to slow replies. Ziva sends your PDF catalogs, logs leads to Google Sheets, answers Gujarati, Hinglish, and English questions from your rate cards, and collects Razorpay payments right inside WhatsApp.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LiveBotTrigger label="Test Ziva on WhatsApp" className="w-full sm:w-auto" />
            <a
              href="#demo"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4CBC2] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#F6F2EE] sm:w-auto"
            >
              <span>Try Live Demo Below</span>
              <ArrowDown className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#525866]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
              Live in 5 to 10 days
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
              You keep full ownership of your number and data
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
              Instant human takeover built in
            </span>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="rounded-2xl border border-[#E8E2DC] bg-[#F6F2EE] p-4 sm:p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Three focused automation tiers (click to preview)
            </p>
            <HeroTierCards />
          </div>
        </div>
      </div>
    </section>
  );
}
