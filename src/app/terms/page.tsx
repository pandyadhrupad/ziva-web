import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { LiveBotModal } from "@/components/ui/LiveBotModal";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Service scope, Meta WhatsApp Cloud API compliance obligations, direct billing responsibility, and governing law for Ziva.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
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
            Commercial &amp; Platform Terms
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-[#525866]">
            Effective Date: December 28, 2026 · {SITE_CONFIG.legalEntityName} ({SITE_CONFIG.businessAddress})
          </p>
        </header>

        <article className="mt-8 space-y-8 text-sm leading-relaxed text-[#525866] sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              1. Service Scope (Desk, AI, and Flow)
            </h2>
            <p className="mt-2">
              Ziva provides custom implementation and monthly operation of official Meta WhatsApp Cloud API workflows across three scoped tiers:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-[#111315]">Ziva Desk:</strong> Deterministic reply menus, interactive product lists, PDF catalog delivery, and Google Sheets lead sync.
              </li>
              <li>
                <strong className="text-[#111315]">Ziva AI:</strong> Multilingual (Gujarati, Hinglish, and English) catalog Q&amp;A grounded strictly against client-approved PDFs and documents, with team handoff and AI pause controls.
              </li>
              <li>
                <strong className="text-[#111315]">Ziva Flow:</strong> Custom integration with Shopify, Razorpay or Stripe payment links, order tracking notifications, and automated GST invoice or receipt PDFs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              2. Client Obligations Under Meta Policies
            </h2>
            <p className="mt-2">
              Every client deploying Ziva agrees to comply strictly with Meta&apos;s WhatsApp Business Messaging Policy and Commerce Policy:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Obtain verifiable customer opt-in prior to sending outbound template messages.</li>
              <li>Immediately honor opt-out keywords such as <code className="rounded bg-[#F6F2EE] px-1.5 py-0.5 text-xs">STOP</code> or <code className="rounded bg-[#F6F2EE] px-1.5 py-0.5 text-xs">UNSUBSCRIBE</code>.</li>
              <li>Refrain from selling or promoting goods/services prohibited under Meta&apos;s Commerce Policy.</li>
              <li>
                <strong className="text-[#111315]">Prohibited Sensitive Data in Chat:</strong> Never use Ziva flows to request or collect full payment card numbers, CVV codes, banking PINs, PAN numbers, or Aadhaar numbers directly inside WhatsApp messages. All online payments must occur via hosted Razorpay or Stripe links.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              3. Direct Meta Billing &amp; Third-Party Fees
            </h2>
            <p className="mt-2">
              Ziva applies 0% markup on Meta WhatsApp Cloud API conversation charges. Each client connects a valid payment method inside their own Meta Business Manager account and remains directly responsible for Meta usage charges, as well as any third-party Shopify, Razorpay, Stripe, or LLM API usage agreed during scoping.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              4. Intellectual Property &amp; Data Ownership
            </h2>
            <p className="mt-2">
              You retain 100% ownership of your WhatsApp Business phone number, Meta WhatsApp Business Account (WABA), uploaded catalogs, Google Sheets lead records, and customer lists. Ziva retains ownership of underlying orchestration templates, routing scripts, and software tooling used to operate the automation.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              5. Limitation of Liability
            </h2>
            <p className="mt-2">
              Ziva integrates with external platforms including Meta, Google, Shopify, Razorpay, and Stripe, whose uptime and policy decisions operate outside Ziva&apos;s direct control. To the maximum extent permitted by law, total aggregate liability arising from any service engagement is capped at the monthly Ziva retainer fees paid in the preceding three months.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111315]">
              6. Governing Law &amp; Contact
            </h2>
            <p className="mt-2">
              These Terms are governed by the laws of India, with exclusive jurisdiction in the courts of Vadodara, Gujarat, India. Questions regarding these Terms may be directed to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-[#0F766E] underline underline-offset-4"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <Footer />
      <LiveBotModal />
    </CurrencyProvider>
  );
}
