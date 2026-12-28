import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { LiveBotModal } from "@/components/ui/LiveBotModal";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ziva handles marketing website telemetry and official Meta WhatsApp Cloud API webhook payloads under DPDP Rules 2025.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <CurrencyProvider initialGeoCountry={null}>
      <Navbar isSubpage />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#0B5B55]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Ziva Home</span>
        </Link>

        <header className="mt-4 border-b border-[#E8E2DC] pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Legal &amp; Meta Compliance
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Privacy Policy for Ziva
          </h1>
          <p className="mt-2 text-sm text-[#525866]">
            Effective Date: December 28, 2026 · Operated by {SITE_CONFIG.legalEntityName} ({SITE_CONFIG.businessAddress})
          </p>
        </header>

        <div className="mt-8 rounded-2xl border-2 border-[#0F766E]/35 bg-[#E6F4F1]/55 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
            <div>
              <h2 className="text-base font-bold text-[#111315]">
                Privacy Contact / Grievance Redressal
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                For access, correction, consent withdrawal, or data deletion requests under the Digital Personal Data Protection (DPDP) Rules 2025 or Meta App policies, contact our Privacy Contact at{" "}
                <a
                  href={`mailto:${SITE_CONFIG.privacyEmail}`}
                  className="font-semibold text-[#0F766E] underline underline-offset-4"
                >
                  {SITE_CONFIG.privacyEmail}
                </a>
                . All verified requests receive a resolution within 7 business days.
              </p>
            </div>
          </div>
        </div>

        <article className="mt-8 space-y-8 text-sm leading-relaxed text-[#525866] sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              1. Scope of This Policy
            </h2>
            <p className="mt-2">
              This Privacy Policy applies to both (a) visitors browsing{" "}
              <span className="font-medium text-[#111315]">{SITE_CONFIG.siteUrl}</span>{" "}
              and (b) personal data processed through Ziva&apos;s official Meta WhatsApp Cloud API integrations, webhook endpoints, and automated business workflows operated for participating merchants.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              2. Data We Collect and Process
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#111315]">Website Visitors:</strong> Standard HTTP request metadata (IP geo-country header used strictly to initialize INR or USD display currency), local browser currency preference (<code className="rounded bg-[#F6F2EE] px-1.5 py-0.5 text-xs">ziva_currency</code>), and voluntary inquiry fields if you choose to submit a WhatsApp brief.
              </li>
              <li>
                <strong className="text-[#111315]">Meta WhatsApp Cloud API Payloads:</strong> WhatsApp phone numbers (with country code), WhatsApp profile display names, message timestamps, incoming text, button/list selections, media attachments (such as catalog requests or PDF receipts), and structured lead or order fields synced to the business owner&apos;s designated ledger or store.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              3. Processing Purposes
            </h2>
            <p className="mt-2">
              Ziva processes data strictly to deliver the requested business automation: delivering PDF catalogs, recording product and quantity inquiries in Google Sheets, grounding multilingual replies against approved business rate cards, escalating conversations to human sales staff, triggering Razorpay or Stripe payment links, and sending Meta Utility order tracking and GST invoice PDFs. We never sell personal data or use WhatsApp conversation payloads for third-party advertising.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              4. Third-Party Sub-Processors
            </h2>
            <p className="mt-2">
              Depending on the Ziva tier enabled by the business, data may pass through these authorized service providers:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#111315]">Meta Platforms, Inc. (WhatsApp Cloud API):</strong> Official message transport, template delivery, and webhook delivery.
              </li>
              <li>
                <strong className="text-[#111315]">Google LLC (Google Sheets / Workspace APIs):</strong> Lead and quote logging into business-owned spreadsheets.
              </li>
              <li>
                <strong className="text-[#111315]">Shopify, Inc.:</strong> Order verification, fulfillment status, and shipping tracking updates.
              </li>
              <li>
                <strong className="text-[#111315]">Razorpay / Stripe:</strong> Hosted payment checkout links and webhook verification (Ziva never collects or stores full card numbers, CVV, PAN, or Aadhaar details inside WhatsApp chat).
              </li>
              <li>
                <strong className="text-[#111315]">Zero-Training AI API Providers:</strong> Enterprise LLM API endpoints configured with zero data retention for model training, strictly to answer catalog questions for Ziva AI clients.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              5. Retention &amp; Security Safeguards
            </h2>
            <p className="mt-2">
              Webhook execution logs and diagnostic audit trails follow a 1-year baseline retention window unless earlier erasure is requested by the Data Principal or business owner. Data in transit is encrypted via TLS 1.2+, webhook signatures from Meta are cryptographically verified via <code className="rounded bg-[#F6F2EE] px-1.5 py-0.5 text-xs">X-Hub-Signature-256</code>, and access tokens are stored in encrypted server environment vaults with least-privilege scoping.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              6. Your Rights Under DPDP Rules 2025
            </h2>
            <p className="mt-2">
              Individuals whose data is processed via Ziva have the right to request:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>A summary of personal data processed and the processing activities involved.</li>
              <li>Correction, completion, or updating of inaccurate personal data.</li>
              <li>Erasure of personal data no longer necessary for the stated purpose (see our{" "}
                <Link
                  href="/data-deletion"
                  className="font-semibold text-[#0F766E] underline underline-offset-4"
                >
                  User Data Deletion page
                </Link>
                ).
              </li>
              <li>Withdrawal of consent to receive automated WhatsApp updates at any time (for example, by replying <code className="rounded bg-[#F6F2EE] px-1.5 py-0.5 text-xs">STOP</code>).</li>
            </ul>
          </section>
        </article>
      </main>
      <Footer />
      <LiveBotModal />
    </CurrencyProvider>
  );
}
