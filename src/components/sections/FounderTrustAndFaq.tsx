import React from "react";
import { ArrowUpRight, Lock, ShieldCheck, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { FAQ_ITEMS } from "@/lib/faq-data";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

const PROMISES = [
  {
    title: "Official Meta Cloud API Only",
    body: "Zero unofficial QR scrapers or grey-market browser extensions that risk sudden number bans.",
  },
  {
    title: "Strict PDF Grounding + 2-Turn Escalation",
    body: "Ziva AI answers strictly from your uploaded rate cards and hands off cleanly to your team within 2 turns when unsure.",
  },
  {
    title: "Full Ownership of Number & Sheets",
    body: "Your WhatsApp Business Account, Google Sheets ledgers, and customer contacts stay in your own accounts from day one.",
  },
  {
    title: "Single-Bubble Cost Protection",
    body: "Every automated reply is formatted as a single concise bubble so per-message Meta bills stay predictable.",
  },
];

export function FounderTrustAndFaq() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="bg-[#FFFCFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 5 cols: 4 Promises + Named Founder Card */}
          <div className="min-w-0 lg:col-span-5">
            <span className="inline-block rounded-full bg-[#F6F2EE] px-3 py-1 text-xs font-semibold text-[#525866]">
              Accountability &amp; Guardrails
            </span>
            <h2
              id="trust-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl"
            >
              Built by an engineer you can actually call
            </h2>

            <div className="mt-6 space-y-3">
              {PROMISES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E8E2DC] bg-[#FFFFFF] p-4"
                >
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111315]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#D4CBC2] bg-[#F6F2EE] p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111315]">
                    Built and operated directly by Dhrupad Pandya
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                    No outsourced agency handoffs. Every Ziva workflow is scoped, connected, and tuned directly with you.
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FDF3E7] px-3 py-1 text-xs font-semibold text-[#C26D1F]">
                    <Lock className="h-3 w-3" />
                    <span>Onboarding 4 hands-on business builds per month</span>
                  </p>
                  <div className="mt-3">
                    <a
                      href={SITE_CONFIG.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#0F766E] underline decoration-[#0F766E]/35 underline-offset-4 hover:text-[#0B5B55]"
                    >
                      <span>Read more at dhrupad.dev</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 cols: 8-Item FAQ Accordion */}
          <div className="min-w-0 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm text-[#525866]">
              Clear answers on Meta&apos;s 2026 rules, pricing, Gujarati accuracy, and number ownership.
            </p>
            <div className="mt-6">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
