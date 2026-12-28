"use client";

import React from "react";
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  FileCheck2,
  Lock,
  RotateCcw,
  Sheet,
  Sparkles,
} from "lucide-react";
import type { CurrencyCode, SimulatorTier } from "@/lib/pricing-data";
import { DESK_CONFIG, FLOW_CONFIG } from "@/lib/simulator-data";
import type { FlowScenario } from "@/lib/simulator-data";

export interface DeskSyncState {
  product: string | null;
  qty: string | null;
  city: string | null;
  rowInserted: boolean;
  teamEscalated: boolean;
  catalogSent: boolean;
}

export interface AiSyncState {
  aiPaused: boolean;
  citationSource: string;
  citationExcerpt: string;
  staffBrief: {
    buyerIntent: string;
    orderSize: string;
    actionNeeded: string;
  } | null;
  onResumeAi: () => void;
}

export interface FlowSyncState {
  currency: CurrencyCode;
  scenario: FlowScenario;
  paid: boolean;
}

export function BackendSyncPanel({
  activeTier,
  deskSync,
  aiSync,
  flowSync,
}: {
  activeTier: SimulatorTier;
  deskSync: DeskSyncState;
  aiSync: AiSyncState;
  flowSync: FlowSyncState;
}) {
  if (activeTier === "desk") {
    const sheetRows = [
      ...DESK_CONFIG.initialSheetRows,
      ...(deskSync.rowInserted && deskSync.product && deskSync.qty && deskSync.city
        ? [
            {
              buyer: "Rajesh Patel",
              product: deskSync.product,
              qty: deskSync.qty,
              city: deskSync.city,
              status: "Hot Lead",
              isNew: true,
            },
          ]
        : []),
    ];

    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E2DC] pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F4F1] text-[#0F766E]">
                <Sheet className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111315]">
                  Google Sheets Live Ledger
                </p>
                <p className="text-xs text-[#525866]">
                  Sheet: Shreeji_Leads_2026
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                deskSync.rowInserted
                  ? "bg-[#E6F4F1] text-[#0F766E]"
                  : "bg-[#F6F2EE] text-[#525866]"
              }`}
            >
              {deskSync.rowInserted ? "Row Synced" : "Listening"}
            </span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[360px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#E8E2DC] text-[#525866]">
                  <th className="pb-2 pr-2 font-semibold">Buyer</th>
                  <th className="pb-2 pr-2 font-semibold">Product</th>
                  <th className="pb-2 pr-2 font-semibold">Qty</th>
                  <th className="pb-2 pr-2 font-semibold">City</th>
                  <th className="pb-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2DC]">
                {sheetRows.map((row, idx) => {
                  const isNew = "isNew" in row && row.isNew;
                  return (
                    <tr
                      key={`${row.buyer}-${idx}`}
                      className={isNew ? "bg-[#E6F4F1]/70 font-medium" : ""}
                    >
                      <td className="py-2.5 pr-2 text-[#111315]">{row.buyer}</td>
                      <td className="py-2.5 pr-2 text-[#111315]">{row.product}</td>
                      <td className="py-2.5 pr-2 text-[#525866]">{row.qty}</td>
                      <td className="py-2.5 pr-2 text-[#525866]">{row.city}</td>
                      <td className="py-2.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            isNew
                              ? "bg-[#0F766E] text-white"
                              : "bg-[#F6F2EE] text-[#525866]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {(deskSync.product || deskSync.catalogSent) && !deskSync.rowInserted && (
            <div className="mt-3 rounded-xl border border-[#E8E2DC] bg-[#F6F2EE] px-3 py-2 text-xs text-[#525866]">
              {deskSync.product
                ? `Drafting row: ${deskSync.product}${deskSync.qty ? ` · ${deskSync.qty}` : ""}`
                : "Catalog PDF delivered. Waiting for buyer to select quote or team."}
            </div>
          )}
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            deskSync.rowInserted || deskSync.teamEscalated
              ? "border-[#0F766E]/35 bg-[#E6F4F1]"
              : "border-[#E8E2DC] bg-[#FFFFFF]"
          }`}
        >
          <div className="flex items-start gap-3">
            <Bell
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                deskSync.rowInserted || deskSync.teamEscalated
                  ? "text-[#0F766E]"
                  : "text-[#525866]"
              }`}
            />
            <div>
              <p className="text-sm font-bold text-[#111315]">
                {deskSync.rowInserted
                  ? "Owner Alert Sent"
                  : deskSync.teamEscalated
                    ? "Team Callback Queued"
                    : "Instant Owner Notification"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                {deskSync.rowInserted
                  ? `WhatsApp alert pushed to owner: Rajesh Patel wants ${deskSync.qty} of ${deskSync.product} in ${deskSync.city}.`
                  : deskSync.teamEscalated
                    ? "Sales desk notified with full chat context for a direct phone callback."
                    : "Tap Get Bulk Quote on the phone, pick a product, quantity, and city to watch the Sheet row and owner alert fire live."}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTier === "ai") {
    return (
      <div className="flex flex-col gap-4">
        {/* AI Status Indicator */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 ${
            aiSync.aiPaused
              ? "border-[#C26D1F]/40 bg-[#FDF3E7]"
              : "border-[#0F766E]/35 bg-[#E6F4F1]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {aiSync.aiPaused ? (
                <Lock className="h-5 w-5 shrink-0 text-[#C26D1F]" />
              ) : (
                <Sparkles className="h-5 w-5 shrink-0 text-[#0F766E]" />
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
                  Automation Guardrail State
                </p>
                <p className="text-sm font-bold text-[#111315]">
                  {aiSync.aiPaused
                    ? "AI PAUSED (Human Owned)"
                    : "AI Active (Strict Docs)"}
                </p>
              </div>
            </div>

            {aiSync.aiPaused && (
              <button
                type="button"
                onClick={aiSync.onResumeAi}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4CBC2] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#111315] hover:bg-[#F6F2EE]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Resume AI</span>
              </button>
            )}
          </div>
        </div>

        {/* Grounded PDF Citation */}
        <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            <FileCheck2 className="h-4 w-4" />
            <span>Grounded Source Document</span>
          </div>
          <p className="mt-2 font-mono text-xs font-semibold text-[#111315]">
            {aiSync.citationSource}
          </p>
          <blockquote className="mt-2 rounded-xl border border-[#E8E2DC] bg-[#F6F2EE] p-3 text-xs leading-relaxed text-[#525866]">
            {aiSync.citationExcerpt}
          </blockquote>
        </div>

        {/* Auto-Generated 3-Bullet Staff Brief */}
        <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#111315]">
              Staff Handoff Summary
            </p>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                aiSync.staffBrief
                  ? "bg-[#FDF3E7] text-[#C26D1F]"
                  : "bg-[#F6F2EE] text-[#525866]"
              }`}
            >
              {aiSync.staffBrief ? "Sent to Team" : "Standby"}
            </span>
          </div>

          {aiSync.staffBrief ? (
            <ul className="mt-3 space-y-2 text-xs text-[#111315]">
              <li className="rounded-lg bg-[#F6F2EE] px-3 py-2">
                <strong className="font-semibold text-[#0F766E]">Buyer Intent:</strong>{" "}
                {aiSync.staffBrief.buyerIntent}
              </li>
              <li className="rounded-lg bg-[#F6F2EE] px-3 py-2">
                <strong className="font-semibold text-[#0F766E]">Order Size:</strong>{" "}
                {aiSync.staffBrief.orderSize}
              </li>
              <li className="rounded-lg bg-[#F6F2EE] px-3 py-2">
                <strong className="font-semibold text-[#C26D1F]">Action Needed:</strong>{" "}
                {aiSync.staffBrief.actionNeeded}
              </li>
            </ul>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-[#525866]">
              Ask about 45-day credit terms or tap Talk to Sales in the phone to trigger AI Pause Lock and generate a 3-bullet staff brief.
            </p>
          )}
        </div>
      </div>
    );
  }

  // Ziva Flow Sync Panel
  const cfg = FLOW_CONFIG[flowSync.currency];
  const milestones =
    flowSync.scenario === "tracking"
      ? cfg.milestonesTracking
      : flowSync.paid
        ? cfg.milestonesPaid
        : cfg.milestonesPending;

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E2DC] pb-3">
          <div>
            <p className="text-sm font-bold text-[#111315]">
              {cfg.storeName} · {cfg.orderId}
            </p>
            <p className="text-xs text-[#525866]">
              Gateway: {cfg.gatewayName} ({flowSync.currency})
            </p>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              flowSync.paid || flowSync.scenario === "tracking"
                ? "bg-[#E6F4F1] text-[#0F766E]"
                : "bg-[#FDF3E7] text-[#C26D1F]"
            }`}
          >
            {flowSync.scenario === "tracking"
              ? "Fulfillment Synced"
              : flowSync.paid
                ? "Paid & Invoiced"
                : "Awaiting Payment"}
          </span>
        </div>

        <ol className="mt-4 space-y-3">
          {milestones.map((step, index) => {
            const done =
              step.status === "Synced" ||
              step.status === "Verified" ||
              step.status === "Sent";

            return (
              <li
                key={step.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E8E2DC] bg-[#F6F2EE]/70 px-3.5 py-3"
              >
                <div className="flex items-center gap-2.5">
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#C26D1F]" />
                  )}
                  <span className="text-xs font-semibold text-[#111315]">
                    {index + 1}. {step.label}
                  </span>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    done
                      ? "bg-[#E6F4F1] text-[#0F766E]"
                      : "bg-[#FFFFFF] text-[#525866]"
                  }`}
                >
                  {step.status}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#525866]">
        <strong className="font-semibold text-[#111315]">
          {flowSync.currency === "INR" ? "GST & UPI Ready:" : "Stripe & Receipt Ready:"}
        </strong>{" "}
        {flowSync.currency === "INR"
          ? "Click Pay ₹14,750 Now in the phone and tap Simulate Paid to issue INV-4821_GST.pdf via an approved Meta Utility template."
          : "Click Pay $185.00 Now in the phone and tap Simulate Paid to issue INV-4821_Receipt.pdf via an approved Meta Utility template."}
      </div>
    </div>
  );
}
