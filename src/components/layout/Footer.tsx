import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-[#E8E2DC] bg-[#F6F2EE]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#111315]">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 rounded-[4px] bg-[#0F766E]"
              />
              <span>ZIVA</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525866]">
              Official Meta WhatsApp Cloud API automation for Indian B2B/D2C businesses and global SMB stores. Zero message markup, full number ownership.
            </p>
            <div className="mt-4">
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F766E] underline decoration-[#0F766E]/35 underline-offset-4 hover:text-[#0B5B55]"
              >
                <span>A product by dhrupad.dev</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Business &amp; Verification Details
            </h2>
            <dl className="mt-3 space-y-2 text-sm text-[#111315]">
              <div>
                <dt className="sr-only">Legal Entity</dt>
                <dd className="font-semibold">{SITE_CONFIG.legalEntityName}</dd>
              </div>
              <div>
                <dt className="sr-only">Registered Address</dt>
                <dd className="text-[#525866]">{SITE_CONFIG.businessAddress}</dd>
              </div>
              <div>
                <dt className="sr-only">Support Email</dt>
                <dd>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex min-h-[44px] items-center text-[#111315] hover:text-[#0F766E]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">WhatsApp Business Phone</dt>
                <dd className="font-mono text-xs text-[#525866]">
                  WhatsApp: {SITE_CONFIG.waDisplayNumber}
                </dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Compliance &amp; Legal
            </h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-[44px] items-center text-[#111315] hover:text-[#0F766E]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-[44px] items-center text-[#111315] hover:text-[#0F766E]"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/data-deletion"
                  className="inline-flex min-h-[44px] items-center text-[#111315] hover:text-[#0F766E]"
                >
                  User Data Deletion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E8E2DC] pt-6 text-xs text-[#525866] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalEntityName}. Ziva is built on the official Meta WhatsApp Cloud API.
          </p>
          <p>WhatsApp is a trademark of Meta Platforms, Inc.</p>
        </div>
      </div>
    </footer>
  );
}
