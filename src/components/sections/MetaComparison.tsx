"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";
import { useZiva } from "@/components/providers/CurrencyProvider";
import {
  META_COMPARISON_ROWS,
  USAGE_VOLUMES,
  calculateUsageEstimate,
  type VolumeTier,
} from "@/lib/pricing-data";

export function MetaComparison() {
  const { currency, setCurrency } = useZiva();
  const [volume, setVolume] = useState<VolumeTier>(2500);

  const estimate = calculateUsageEstimate(volume, currency);

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="scroll-mt-20 border-b border-[#E8E2DC] bg-[#FFFCFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-semibold text-[#0F766E]">
            Honest Architecture Comparison
          </span>
          <h2
            id="compare-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#111315] sm:text-4xl"
          >
            Why growing businesses outgrow Meta&apos;s free WhatsApp Business AI
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#525866]">
            Meta&apos;s in-app Business AI works for basic solo chats. Ziva runs on the official Cloud API to connect WhatsApp with your sheets, store, and billing, at a fraction of Meta Business Agent&apos;s per-token cost.
          </p>
        </div>

        {/* Desktop 8-Row Comparison Matrix */}
        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E8E2DC] bg-[#F6F2EE]">
                <th className="w-[22%] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#525866]">
                  Capability
                </th>
                <th className="w-[25%] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#525866]">
                  Meta Business AI (App)
                </th>
                <th className="w-[25%] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#525866]">
                  Meta Business Agent (Platform)
                </th>
                <th className="w-[28%] bg-[#E6F4F1] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  Ziva (Official Cloud API)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2DC]">
              {META_COMPARISON_ROWS.map((row) => (
                <tr key={row.capability} className="align-top">
                  <td className="px-5 py-4 font-semibold text-[#111315]">
                    {row.capability}
                  </td>
                  <td className="px-5 py-4 text-[#525866]">{row.metaAppAi}</td>
                  <td className="px-5 py-4 text-[#525866]">
                    {row.metaBusinessAgent}
                  </td>
                  <td className="bg-[#E6F4F1]/45 px-5 py-4 font-medium text-[#111315]">
                    {row.zivaCloudApi}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Comparison Cards (Zero Horizontal Overflow) */}
        <div className="mt-8 space-y-4 md:hidden">
          {META_COMPARISON_ROWS.map((row) => (
            <div
              key={row.capability}
              className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4"
            >
              <h3 className="text-sm font-bold text-[#111315]">
                {row.capability}
              </h3>
              <dl className="mt-3 space-y-2.5 text-xs">
                <div className="rounded-xl bg-[#F6F2EE] p-3">
                  <dt className="font-semibold uppercase tracking-wider text-[#525866]">
                    Meta Business AI (App)
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#525866]">
                    {row.metaAppAi}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F6F2EE] p-3">
                  <dt className="font-semibold uppercase tracking-wider text-[#525866]">
                    Meta Business Agent (Platform)
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#525866]">
                    {row.metaBusinessAgent}
                  </dd>
                </div>
                <div className="rounded-xl border border-[#0F766E]/25 bg-[#E6F4F1]/60 p-3">
                  <dt className="font-semibold uppercase tracking-wider text-[#0F766E]">
                    Ziva (Official Cloud API)
                  </dt>
                  <dd className="mt-1 font-medium leading-relaxed text-[#111315]">
                    {row.zivaCloudApi}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Honest Note on In-Chat UPI */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E8E2DC] bg-[#F6F2EE] p-4 text-xs leading-relaxed text-[#525866] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
          <p>
            <strong className="font-semibold text-[#111315]">
              Note on Meta in-chat UPI:
            </strong>{" "}
            Meta has announced basic in-chat UPI payments starting in India for WhatsApp Business users. Ziva complements or replaces standalone payment links by tying checkout events directly to Shopify order states, COD discount rules, Google Sheets ledgers, and automated GST invoice PDFs.
          </p>
        </div>

        {/* Interactive Monthly Meta Usage Estimator */}
        <div className="mt-8 rounded-2xl border border-[#D4CBC2] bg-[#FFFFFF] p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-[#E8E2DC] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Interactive Meta Usage Estimator
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#111315] sm:text-xl">
                Compare monthly variable API bills by reply volume
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Monthly AI replies"
                className="flex flex-wrap gap-1.5 rounded-xl border border-[#E8E2DC] bg-[#F6F2EE] p-1"
              >
                {USAGE_VOLUMES.map((vol) => (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setVolume(vol)}
                    aria-pressed={volume === vol}
                    className={`min-h-[44px] rounded-lg px-3.5 text-xs font-semibold tabular-nums transition-colors sm:text-sm ${
                      volume === vol
                        ? "bg-[#0F766E] text-white"
                        : "text-[#111315] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {vol.toLocaleString("en-US")} replies/mo
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Estimator currency"
                className="inline-flex shrink-0 rounded-xl border border-[#E8E2DC] bg-[#F6F2EE] p-1"
              >
                <button
                  type="button"
                  onClick={() => setCurrency("INR")}
                  aria-pressed={currency === "INR"}
                  className={`min-h-[44px] whitespace-nowrap rounded-lg px-3 text-xs font-semibold transition-colors ${
                    currency === "INR"
                      ? "bg-[#FFFFFF] text-[#111315] shadow-2xs"
                      : "text-[#525866]"
                  }`}
                >
                  ₹ INR
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  aria-pressed={currency === "USD"}
                  className={`min-h-[44px] whitespace-nowrap rounded-lg px-3 text-xs font-semibold transition-colors ${
                    currency === "USD"
                      ? "bg-[#FFFFFF] text-[#111315] shadow-2xs"
                      : "text-[#525866]"
                  }`}
                >
                  $ USD
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#0F766E] bg-[#E6F4F1]/45 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#0F766E]">
                  Ziva on WhatsApp Cloud API
                </span>
                <span className="rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                  {estimate.billableReplies.toLocaleString("en-US")} billable replies
                </span>
              </div>
              <p className="mt-3 font-mono text-2xl font-bold tabular-nums text-[#111315] sm:text-3xl">
                {estimate.zivaMetaFee}{" "}
                <span className="font-sans text-xs font-medium text-[#525866]">
                  Meta service fee + LLM API at cost
                </span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#525866]">
                {estimate.zivaRateLabel}
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E2DC] bg-[#F6F2EE] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#111315]">
                  Meta Business Agent (Platform)
                </span>
                <span className="rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#525866]">
                  Token-billed
                </span>
              </div>
              <p className="mt-3 font-mono text-2xl font-bold tabular-nums text-[#111315] sm:text-3xl">
                {estimate.metaAgentRange}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#525866]">
                {estimate.metaAgentRateLabel}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#525866]">
            Usage estimates reflect official Meta rate cards only (excluding Ziva&apos;s fixed monthly retainer and applicable taxes). Ziva uses a{" "}
            <strong className="font-semibold text-[#111315]">
              Single-Bubble Reply Architecture
            </strong>{" "}
            so every buyer answer sends one clean message instead of splitting across 3 or 4 chat bubbles that multiply per-message Meta bills.
          </p>
        </div>
      </div>
    </section>
  );
}
