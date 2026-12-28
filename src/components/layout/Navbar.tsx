"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getTierWaHref, useZiva } from "@/components/providers/CurrencyProvider";

export function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const { currency, setCurrency, activeTier, openBotModal } = useZiva();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navLinks = [
    { label: "Demo", href: isSubpage ? "/#demo" : "#demo" },
    { label: "Compare", href: isSubpage ? "/#compare" : "#compare" },
    { label: "Pricing", href: isSubpage ? "/#pricing" : "#pricing" },
  ];

  const liveHref = getTierWaHref(activeTier);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E2DC] bg-[#FFFCFA]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#111315]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 rounded-[4px] bg-[#0F766E]"
          />
          <span>ZIVA</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-[#525866] transition-colors hover:bg-[#F6F2EE] hover:text-[#111315]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center rounded-lg border border-[#E8E2DC] bg-[#F6F2EE] p-0.5"
          >
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              aria-pressed={currency === "INR"}
              className={`min-h-[44px] min-w-[44px] rounded-md px-2.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                currency === "INR"
                  ? "bg-[#FFFFFF] text-[#111315] shadow-xs"
                  : "text-[#525866] hover:text-[#111315]"
              }`}
            >
              ₹
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              aria-pressed={currency === "USD"}
              className={`min-h-[44px] min-w-[44px] rounded-md px-2.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                currency === "USD"
                  ? "bg-[#FFFFFF] text-[#111315] shadow-xs"
                  : "text-[#525866] hover:text-[#111315]"
              }`}
            >
              $
            </button>
          </div>

          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55] sm:inline-flex md:hidden"
          >
            <span>Test Live Bot</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={() => openBotModal()}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55] md:inline-flex"
          >
            <span>Test Live Bot</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E8E2DC] bg-[#FFFFFF] text-[#111315] md:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="border-t border-[#E8E2DC] bg-[#FFFCFA] px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#111315] hover:bg-[#F6F2EE]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-[#E8E2DC] pt-3">
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#0B5B55]"
              >
                <span>Test Ziva on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
