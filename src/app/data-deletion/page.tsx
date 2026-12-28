import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, Trash2 } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { LiveBotModal } from "@/components/ui/LiveBotModal";
import { SITE_CONFIG, buildWaLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "User Data Deletion Instructions",
  description:
    "How end-users and business contacts can request deletion of WhatsApp and webhook data processed by Ziva.",
  alternates: {
    canonical: "/data-deletion",
  },
};

export default function DataDeletionPage() {
  const deleteWaLink = buildWaLink("DELETE MY DATA");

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
            Meta App Review &amp; DPDP Compliance
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Ziva User Data Deletion Instructions
          </h1>
          <p className="mt-2 text-sm text-[#525866]">
            Applies to all WhatsApp Cloud API conversations, webhook logs, and lead records processed by Ziva ({SITE_CONFIG.legalEntityName}).
          </p>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0F766E]">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-bold text-[#111315]">
              Option 1: Email Request
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
              Send an email with subject <strong className="text-[#111315]">Data Deletion Request</strong> to our Privacy Contact:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.privacyEmail}?subject=Ziva%20User%20Data%20Deletion%20Request`}
              className="mt-3 inline-flex min-h-[44px] items-center font-mono text-sm font-semibold text-[#0F766E] underline underline-offset-4"
            >
              {SITE_CONFIG.privacyEmail}
            </a>
          </div>

          <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF3E7] text-[#C26D1F]">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-bold text-[#111315]">
              Option 2: WhatsApp Command
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
              Send the exact message <code className="rounded bg-[#F6F2EE] px-1.5 py-0.5 font-semibold text-[#111315]">DELETE MY DATA</code> directly in WhatsApp to trigger verification and erasure:
            </p>
            <a
              href={deleteWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-[#0F766E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55]"
            >
              Send DELETE MY DATA on WhatsApp
            </a>
          </div>
        </div>

        <article className="mt-8 space-y-6 text-sm leading-relaxed text-[#525866] sm:text-base">
          <section className="rounded-2xl border border-[#E8E2DC] bg-[#F6F2EE] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Trash2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
              <div>
                <h2 className="text-base font-bold text-[#111315]">
                  Required Identifiers to Include
                </h2>
                <p className="mt-1.5 text-sm text-[#525866]">
                  To locate and verify your records accurately, please include both:
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-[#111315]">
                  <li>Your WhatsApp phone number (including country code, e.g. +91 98...).</li>
                  <li>The business name you interacted with through Ziva.</li>
                </ol>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              Completion Timeline &amp; Cascading Erasure
            </h2>
            <p className="mt-2">
              Once your identity and phone number are confirmed, Ziva deletes your chat history, AI context chunks, and webhook diagnostic logs within <strong className="text-[#111315]">7 business days</strong> and sends a confirmation message or email.
            </p>
            <p className="mt-2">
              Where your lead or order details were synced to an integrated processor (such as a merchant&apos;s Google Sheet, Shopify store, or payment record), Ziva cascades the erasure instruction to connected Ziva caches and notifies the respective business controller where statutory tax records (such as issued GST invoices) do not legally require retention.
            </p>
          </section>
        </article>
      </main>
      <Footer />
      <LiveBotModal />
    </CurrencyProvider>
  );
}
