"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ShieldCheck } from "lucide-react";
import { useZiva } from "@/components/providers/CurrencyProvider";
import { FEATURE_MATRIX_ROWS, PRICING_TIERS } from "@/lib/pricing-data";

export function PricingSection() {
  const { currency, setCurrency } = useZiva();
  const [matrixOpen, setMatrixOpen] = useState(false);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 border-b border-[#E8E2DC] bg-[#F6F2EE]/55 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-[#E8E2DC] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#525866]">
              Transparent Pricing
            </span>
            <h2
              id="pricing-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#111315] sm:text-4xl"
            >
              Fixed build pricing with 0% Meta message markup
            </h2>
            <p className="mt-3 text-base text-[#525866]">
              Pick the exact level of automation your business needs today. Upgrade anytime without changing your phone number.
            </p>
          </div>

          <div
            role="group"
            aria-label="Pricing currency"
            className="inline-flex w-fit shrink-0 rounded-xl border border-[#D4CBC2] bg-[#FFFFFF] p-1"
          >
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              aria-pressed={currency === "INR"}
              className={`min-h-[44px] whitespace-nowrap rounded-lg px-4 text-xs font-semibold transition-colors sm:text-sm ${
                currency === "INR"
                  ? "bg-[#0F766E] text-white"
                  : "text-[#525866] hover:text-[#111315]"
              }`}
            >
              ₹ INR · India
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              aria-pressed={currency === "USD"}
              className={`min-h-[44px] whitespace-nowrap rounded-lg px-4 text-xs font-semibold transition-colors sm:text-sm ${
                currency === "USD"
                  ? "bg-[#0F766E] text-white"
                  : "text-[#525866] hover:text-[#111315]"
              }`}
            >
              $ USD · Global
            </button>
          </div>
        </div>

        {/* 3 Anchored Pricing Cards */}
        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const highlighted = Boolean(tier.highlighted);
            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 ${
                  highlighted
                    ? "border-2 border-[#0F766E] shadow-sm"
                    : "border border-[#E8E2DC]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#111315]">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded-full bg-[#FDF3E7] px-3 py-1 text-xs font-semibold text-[#C26D1F]">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    {tier.tagline}
                  </p>

                  <div className="mt-5 rounded-xl border border-[#E8E2DC] bg-[#FFFCFA] p-4">
                    <div>
                      <span className="text-xs font-medium text-[#525866]">
                        Setup Build
                      </span>
                      <p className="mt-0.5 font-mono text-xl font-bold tabular-nums text-[#111315] sm:text-2xl">
                        {tier.setup[currency]}
                      </p>
                    </div>
                    <div className="mt-2.5 border-t border-[#E8E2DC] pt-2.5">
                      <span className="text-xs font-medium text-[#525866]">
                        Monthly Operations
                      </span>
                      <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#0F766E]">
                        {tier.monthly[currency]}
                      </p>
                    </div>
                    <p className="mt-2 text-[11px] text-[#525866]">
                      {tier.billingNote[currency]}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#525866]">
                    {tier.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E8E2DC] pt-4 text-sm text-[#111315]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                          strokeWidth={2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="#matcher"
                    className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      highlighted
                        ? "bg-[#0F766E] text-white hover:bg-[#0B5B55]"
                        : "border border-[#D4CBC2] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F2EE]"
                    }`}
                  >
                    {tier.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Meta Pass-Through Bar */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#0F766E]/25 bg-[#E6F4F1]/65 p-4 text-xs leading-relaxed text-[#111315] sm:items-center sm:text-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E] sm:mt-0" />
          <p className="font-medium">
            0% Ziva markup on Meta Cloud API rates · First 1,000 service replies/mo free per number · INR WABA billing configured for Indian businesses · GST invoices available.
          </p>
        </div>

        {/* Collapsible Full Feature Matrix */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setMatrixOpen((prev) => !prev)}
            aria-expanded={matrixOpen}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#D4CBC2] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#FFFCFA]"
          >
            <span>Compare all features</span>
            <ChevronDown
              className={`h-4 w-4 text-[#0F766E] transition-transform ${
                matrixOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {matrixOpen && (
            <div className="mt-4 w-full min-w-0 overflow-x-auto rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF]">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8E2DC] bg-[#F6F2EE]">
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#525866]">
                      Feature
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#525866]">
                      Ziva Desk
                    </th>
                    <th className="bg-[#E6F4F1]/60 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                      Ziva AI
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#525866]">
                      Ziva Flow
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E2DC]">
                  {FEATURE_MATRIX_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-5 py-3.5 font-semibold text-[#111315]">
                        {row.feature}
                      </td>
                      <td className="px-5 py-3.5 text-[#525866]">{row.desk}</td>
                      <td className="bg-[#E6F4F1]/35 px-5 py-3.5 font-medium text-[#111315]">
                        {row.ai}
                      </td>
                      <td className="px-5 py-3.5 text-[#525866]">{row.flow}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
