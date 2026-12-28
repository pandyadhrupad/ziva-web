"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Calendar, CheckCircle2 } from "lucide-react";
import { useZiva } from "@/components/providers/CurrencyProvider";
import { SITE_CONFIG, buildWaLink } from "@/lib/config";
import { PRICING_TIERS, calculateUsageEstimate, type SimulatorTier } from "@/lib/pricing-data";

type GoalOption = "desk" | "ai" | "flow";
type VolumeOption = 1000 | 2500 | 5000;
type ToolsOption = "sheets" | "catalogs" | "shopify";

export function TierMatcher() {
  const { currency } = useZiva();

  const [goal, setGoal] = useState<GoalOption>("ai");
  const [volume, setVolume] = useState<VolumeOption>(2500);
  const [tools, setTools] = useState<ToolsOption>("catalogs");

  const [buyerName, setBuyerName] = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [businessSite, setBusinessSite] = useState("");

  const matchedTierId: SimulatorTier = useMemo(() => {
    if (goal === "flow" || tools === "shopify") return "flow";
    if (goal === "ai" || tools === "catalogs") return "ai";
    return "desk";
  }, [goal, tools]);

  const matchedTier =
    PRICING_TIERS.find((t) => t.id === matchedTierId) ?? PRICING_TIERS[1];

  const usageEstimate = calculateUsageEstimate(volume, currency);

  const encodedWaBrief = useMemo(() => {
    const goalLabel =
      goal === "desk"
        ? "Capture & qualify B2B leads"
        : goal === "ai"
          ? "Multilingual Gujarati/Hinglish/English catalog Q&A"
          : "Shopify, payments & GST invoice automation";
    const toolsLabel =
      tools === "sheets"
        ? "WhatsApp + Google Sheets"
        : tools === "catalogs"
          ? "PDF rate cards & sales team"
          : "Shopify / Razorpay / Stripe";

    const lines = [
      `Hi Dhrupad, I ran the Ziva Tier Matcher on ziva.dhrupad.dev.`,
      `Recommended Tier: ${matchedTier.name}`,
      `Currency Preference: ${currency}`,
      `Main Goal: ${goalLabel}`,
      `Monthly Volume: ~${volume.toLocaleString("en-US")} replies/mo`,
      `Current Tools: ${toolsLabel}`,
      buyerName.trim() ? `Name: ${buyerName.trim()}` : null,
      waPhone.trim() ? `WhatsApp: ${waPhone.trim()}` : null,
      businessSite.trim() ? `Business / Website: ${businessSite.trim()}` : null,
    ].filter(Boolean);

    return buildWaLink(lines.join("\n"));
  }, [goal, tools, matchedTier.name, currency, volume, buyerName, waPhone, businessSite]);

  return (
    <section
      id="matcher"
      aria-labelledby="matcher-heading"
      className="scroll-mt-20 border-b border-[#E8E2DC] bg-[#FFFCFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-semibold text-[#0F766E]">
            3-Question Fit Check &amp; Launch Plan
          </span>
          <h2
            id="matcher-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#111315] sm:text-4xl"
          >
            Which Ziva tier fits your business?
          </h2>
          <p className="mt-3 text-base text-[#525866]">
            Answer three quick questions to see your recommended setup range, estimated Meta pass-through, and direct brief.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 7 cols: Diagnostic + Matched Card + 3-Field Capture */}
          <div className="min-w-0 rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-5 sm:p-7 lg:col-span-7">
            <div className="space-y-6">
              {/* Q1 */}
              <div>
                <p className="text-sm font-bold text-[#111315]">
                  1. What is your main goal right now?
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: "desk" as const, label: "Capture leads to Sheets" },
                    { id: "ai" as const, label: "Gujarati / Hinglish catalog AI" },
                    { id: "flow" as const, label: "Shopify, payments & GST PDFs" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      aria-pressed={goal === opt.id}
                      className={`min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                        goal === opt.id
                          ? "border-[#0F766E] bg-[#E6F4F1] text-[#0F766E]"
                          : "border-[#E8E2DC] bg-[#FFFCFA] text-[#111315] hover:bg-[#F6F2EE]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2 */}
              <div>
                <p className="text-sm font-bold text-[#111315]">
                  2. Approximate monthly WhatsApp replies?
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { id: 1000 as const, label: "Up to 1,000" },
                    { id: 2500 as const, label: "1,000 to 2,500" },
                    { id: 5000 as const, label: "2,500 to 5,000+" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVolume(opt.id)}
                      aria-pressed={volume === opt.id}
                      className={`min-h-[48px] rounded-xl border px-3 py-2.5 text-center text-xs font-semibold tabular-nums transition-colors ${
                        volume === opt.id
                          ? "border-[#0F766E] bg-[#E6F4F1] text-[#0F766E]"
                          : "border-[#E8E2DC] bg-[#FFFCFA] text-[#111315] hover:bg-[#F6F2EE]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3 */}
              <div>
                <p className="text-sm font-bold text-[#111315]">
                  3. What tools does your team already use?
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: "sheets" as const, label: "WhatsApp + Google Sheets" },
                    { id: "catalogs" as const, label: "PDF rate cards & sales team" },
                    { id: "shopify" as const, label: "Shopify + Razorpay / Stripe" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTools(opt.id)}
                      aria-pressed={tools === opt.id}
                      className={`min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                        tools === opt.id
                          ? "border-[#0F766E] bg-[#E6F4F1] text-[#0F766E]"
                          : "border-[#E8E2DC] bg-[#FFFCFA] text-[#111315] hover:bg-[#F6F2EE]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Matched Output Card */}
            <div className="mt-6 rounded-2xl border-2 border-[#0F766E] bg-[#E6F4F1]/45 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    Recommended Fit
                  </p>
                  <h3 className="text-xl font-bold text-[#111315]">
                    {matchedTier.name}
                  </h3>
                </div>
                <span className="rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#111315]">
                  {matchedTier.tagline}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#FFFFFF] p-3">
                  <p className="text-[11px] font-medium text-[#525866]">Setup Build</p>
                  <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#111315]">
                    {matchedTier.setup[currency]}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFFFFF] p-3">
                  <p className="text-[11px] font-medium text-[#525866]">Monthly Plan</p>
                  <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#0F766E]">
                    {matchedTier.monthly[currency]}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFFFFF] p-3">
                  <p className="text-[11px] font-medium text-[#525866]">
                    Meta Pass-Through
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#111315]">
                    {usageEstimate.zivaMetaFee}
                    <span className="font-sans text-[11px] font-normal text-[#525866]">
                      /mo est.
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Lightweight 3-Field Capture */}
            <div className="mt-6 border-t border-[#E8E2DC] pt-6">
              <p className="text-sm font-bold text-[#111315]">
                Share your details (optional) to pre-fill your WhatsApp brief:
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="matcher-name"
                    className="mb-1 block text-xs font-medium text-[#525866]"
                  >
                    Your Name
                  </label>
                  <input
                    id="matcher-name"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Rajesh Patel"
                    className="min-h-[44px] w-full rounded-xl border border-[#D4CBC2] bg-[#FFFCFA] px-3 py-2 text-sm text-[#111315] placeholder:text-[#525866]/70 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="matcher-phone"
                    className="mb-1 block text-xs font-medium text-[#525866]"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="matcher-phone"
                    type="tel"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="min-h-[44px] w-full rounded-xl border border-[#D4CBC2] bg-[#FFFCFA] px-3 py-2 text-sm text-[#111315] placeholder:text-[#525866]/70 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="matcher-business"
                    className="mb-1 block text-xs font-medium text-[#525866]"
                  >
                    Business / Website
                  </label>
                  <input
                    id="matcher-business"
                    type="text"
                    value={businessSite}
                    onChange={(e) => setBusinessSite(e.target.value)}
                    placeholder="shreejipackaging.in"
                    className="min-h-[44px] w-full rounded-xl border border-[#D4CBC2] bg-[#FFFCFA] px-3 py-2 text-sm text-[#111315] placeholder:text-[#525866]/70 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href={encodedWaBrief}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55]"
                >
                  <span>Send Brief on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#D4CBC2] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#F6F2EE]"
                >
                  <Calendar className="h-4 w-4 text-[#0F766E]" />
                  <span>Book 15-Min Walkthrough</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 cols: 3-Step Launch Timeline */}
          <aside className="min-w-0 rounded-2xl border border-[#E8E2DC] bg-[#F6F2EE] p-5 sm:p-7 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Launch Timeline
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-[#111315]">
              From kickoff call to live WhatsApp automation in 5 to 10 days
            </h3>

            <ol className="mt-6 space-y-4">
              <li className="rounded-xl border border-[#E8E2DC] bg-[#FFFFFF] p-4">
                <span className="inline-block rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
                  Days 1 to 2
                </span>
                <h4 className="mt-2 text-base font-bold text-[#111315]">
                  Official Cloud API &amp; Number Setup
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#525866]">
                  Connect your WABA under your Meta Business Manager, configure direct billing at 0% markup, and guide Meta Business Verification.
                </p>
              </li>

              <li className="rounded-xl border border-[#E8E2DC] bg-[#FFFFFF] p-4">
                <span className="inline-block rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
                  Days 3 to 6
                </span>
                <h4 className="mt-2 text-base font-bold text-[#111315]">
                  Catalog, Flows &amp; Integrations QA
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#525866]">
                  Build your button menus, index rate cards across Gujarati/Hinglish/English, wire Google Sheets or Shopify/Razorpay, and test every fallback path.
                </p>
              </li>

              <li className="rounded-xl border border-[#E8E2DC] bg-[#FFFFFF] p-4">
                <span className="inline-block rounded-full bg-[#FDF3E7] px-2.5 py-0.5 text-xs font-bold text-[#C26D1F]">
                  Days 7 to 10
                </span>
                <h4 className="mt-2 text-base font-bold text-[#111315]">
                  Go Live + 14-Day Tuning
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#525866]">
                  Launch on your live WhatsApp number with team handoff alerts active, followed by two weeks of real chat transcript tuning.
                </p>
              </li>
            </ol>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-[#525866]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
              <span>
                Zero downtime on your existing inquiries during setup and sandbox testing.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
