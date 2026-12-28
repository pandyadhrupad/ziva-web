"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Check,
  CheckCheck,
  CreditCard,
  FileText,
  List,
  Lock,
  Send,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import type { AiLanguage, DeskListRow } from "@/lib/simulator-data";
import { AI_LANGUAGE_PACKS } from "@/lib/simulator-data";

export interface ChatButton {
  id: string;
  label: string;
  variant?: "reply" | "cta" | "list";
  isGujarati?: boolean;
  disabled?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text?: string;
  timestamp: string;
  isGujarati?: boolean;
  pdf?: {
    fileName: string;
    meta: string;
  };
  buttons?: ChatButton[];
}

export interface CheckoutOverlayConfig {
  storeName: string;
  orderId: string;
  gatewayName: string;
  methodLabel: string;
  originalAmount: string;
  discountLabel: string;
  payableAmount: string;
}

interface PhoneFrameProps {
  businessName: string;
  subtitle: string;
  messages: ChatMessage[];
  onButtonClick: (buttonId: string, label: string) => void;
  listModal?: {
    open: boolean;
    sectionTitle: string;
    rows: readonly DeskListRow[];
    onSelectRow: (row: DeskListRow) => void;
    onClose: () => void;
  };
  aiControls?: {
    language: AiLanguage;
    onLanguageChange: (lang: AiLanguage) => void;
    aiPaused: boolean;
    quickPrompts: { id: "moq_rate" | "dispatch_gst" | "credit_handoff"; label: string }[];
    onQuickPrompt: (promptId: "moq_rate" | "dispatch_gst" | "credit_handoff") => void;
    onSendText: (text: string) => void;
  };
  checkoutOverlay?: {
    open: boolean;
    config: CheckoutOverlayConfig;
    onSimulatePaid: () => void;
    onClose: () => void;
  };
}

export function PhoneFrame({
  businessName,
  subtitle,
  messages,
  onButtonClick,
  listModal,
  aiControls,
  checkoutOverlay,
}: PhoneFrameProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [draft, setDraft] = useState("");
  const isGujaratiActive = aiControls?.language === "gu";

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages.length, listModal?.open, checkoutOverlay?.open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiControls || !draft.trim()) return;
    aiControls.onSendText(draft.trim());
    setDraft("");
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[420px] flex-col overflow-hidden rounded-[24px] border border-[#D4CBC2] bg-[#EFEAE2] shadow-sm">
      {/* Authentic WhatsApp Top Header */}
      <div className="flex items-center justify-between gap-2 bg-[#075E54] px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold">
            {businessName.slice(0, 1)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                lang={isGujaratiActive ? "gu" : undefined}
                className={`text-sm font-semibold leading-snug ${
                  isGujaratiActive ? "font-gujarati py-0.5" : "truncate"
                }`}
              >
                {businessName}
              </span>
              <BadgeCheck className="h-4 w-4 shrink-0 text-[#25D366]" aria-label="Verified Business" />
            </div>
            <p className="truncate text-[11px] text-white/80">{subtitle}</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase">
          Cloud API
        </span>
      </div>

      {/* Optional Language Bar for Ziva AI */}
      {aiControls && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CBC2] bg-[#F6F2EE] px-3 py-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
            Language
          </span>
          <div className="flex flex-wrap gap-1">
            {(["en", "hinglish", "gu"] as AiLanguage[]).map((langCode) => {
              const pack = AI_LANGUAGE_PACKS[langCode];
              const active = aiControls.language === langCode;
              const isGu = langCode === "gu";
              return (
                <button
                  key={langCode}
                  type="button"
                  lang={isGu ? "gu" : undefined}
                  onClick={() => aiControls.onLanguageChange(langCode)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors ${
                    isGu ? "font-gujarati" : ""
                  } ${
                    active
                      ? "bg-[#0F766E] text-white"
                      : "border border-[#E8E2DC] bg-[#FFFFFF] text-[#111315] hover:bg-[#E6F4F1]"
                  }`}
                >
                  {pack.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Scrollable Chat Canvas */}
      <div
        ref={scrollRef}
        className="flex h-[410px] flex-col gap-3 overflow-y-auto bg-[#EFEAE2] px-3 py-4 sm:h-[430px] sm:px-3.5"
      >
        <div className="mx-auto rounded-lg bg-[#FFFFFF]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#525866] shadow-2xs">
          TODAY
        </div>

        {messages.map((msg) => {
          const isUser = msg.sender === "user";

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-xl px-3.5 py-2.5 shadow-2xs ${
                  isUser
                    ? "rounded-tr-xs bg-[#D9FDD3] text-[#111315]"
                    : "rounded-tl-xs bg-[#FFFFFF] text-[#111315]"
                }`}
              >
                {msg.pdf && (
                  <div className="mb-2 flex items-center gap-2.5 rounded-lg border border-[#E8E2DC] bg-[#F6F2EE] p-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FDF3E7] text-[#C26D1F]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#111315]">
                        {msg.pdf.fileName}
                      </p>
                      <p className="truncate text-[11px] text-[#525866]">
                        {msg.pdf.meta}
                      </p>
                    </div>
                  </div>
                )}

                {msg.text && (
                  <p
                    lang={msg.isGujarati ? "gu" : undefined}
                    className={`text-[13.5px] leading-relaxed text-[#111315] ${
                      msg.isGujarati ? "font-gujarati" : ""
                    }`}
                  >
                    {msg.text}
                  </p>
                )}

                <div className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-[#667781]">
                  <span>{msg.timestamp}</span>
                  {isUser && (
                    <CheckCheck className="h-3.5 w-3.5 text-[#53BDEB]" aria-label="Read" />
                  )}
                </div>
              </div>

              {msg.buttons && msg.buttons.length > 0 && (
                <div className="mt-1.5 flex w-full max-w-[90%] flex-col gap-1.5">
                  {msg.buttons.map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      disabled={btn.disabled}
                      lang={btn.isGujarati ? "gu" : undefined}
                      onClick={() => onButtonClick(btn.id, btn.label)}
                      className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E8E2DC] bg-[#FFFFFF] px-3 py-2.5 text-center text-[13px] font-semibold text-[#027EB5] shadow-2xs transition-colors hover:bg-[#F6F2EE] disabled:cursor-not-allowed disabled:opacity-55 ${
                        btn.isGujarati ? "font-gujarati" : ""
                      }`}
                    >
                      {btn.variant === "list" && <List className="h-4 w-4 shrink-0" />}
                      {btn.variant === "cta" &&
                        (btn.id === "track" ? (
                          <Truck className="h-4 w-4 shrink-0" />
                        ) : (
                          <CreditCard className="h-4 w-4 shrink-0" />
                        ))}
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Ziva AI Quick-Prompts & Message Composer */}
      {aiControls && (
        <div className="border-t border-[#D4CBC2] bg-[#F6F2EE] p-2.5">
          {aiControls.aiPaused ? (
            <div className="mb-2 flex items-center gap-2 rounded-lg border border-[#C26D1F]/35 bg-[#FDF3E7] px-3 py-2 text-xs font-medium text-[#111315]">
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#C26D1F]" />
              <span>AI paused for sales handoff. Reset Demo or resume on the right panel to ask more.</span>
            </div>
          ) : (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {aiControls.quickPrompts.map((qp) => (
                <button
                  key={qp.id}
                  type="button"
                  lang={isGujaratiActive ? "gu" : undefined}
                  onClick={() => aiControls.onQuickPrompt(qp.id)}
                  className={`min-h-[44px] rounded-lg border border-[#D4CBC2] bg-[#FFFFFF] px-3 py-2.5 text-left text-xs font-medium text-[#111315] transition-colors hover:border-[#0F766E] hover:bg-[#E6F4F1] ${
                    isGujaratiActive ? "font-gujarati" : ""
                  }`}
                >
                  {qp.label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={aiControls.aiPaused}
              lang={isGujaratiActive ? "gu" : undefined}
              placeholder={AI_LANGUAGE_PACKS[aiControls.language].inputPlaceholder}
              className={`min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#D4CBC2] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#111315] placeholder:text-[#525866] focus:border-[#0F766E] focus:outline-none disabled:bg-[#E8E2DC]/60 ${
                isGujaratiActive ? "font-gujarati" : ""
              }`}
            />
            <button
              type="submit"
              disabled={aiControls.aiPaused || !draft.trim()}
              aria-label="Send test message"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white transition-colors hover:bg-[#0B5B55] disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Authentic WhatsApp Interactive List Bottom Sheet */}
      {listModal?.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={listModal.sectionTitle}
          className="absolute inset-0 z-20 flex flex-col justify-end bg-black/45"
        >
          <div className="rounded-t-2xl bg-[#FFFFFF] p-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E8E2DC] pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  {listModal.sectionTitle}
                </p>
                <p className="text-sm font-bold text-[#111315]">
                  Select one option
                </p>
              </div>
              <button
                type="button"
                onClick={listModal.onClose}
                aria-label="Close product list"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#525866] hover:bg-[#F6F2EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-2 divide-y divide-[#E8E2DC]">
              {listModal.rows.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => listModal.onSelectRow(row)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-[#F6F2EE]/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111315]">
                      {row.title}
                    </p>
                    <p className="text-xs text-[#525866]">{row.description}</p>
                  </div>
                  <span className="h-4 w-4 shrink-0 rounded-full border-2 border-[#0F766E]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Simulated Razorpay / Stripe Checkout Overlay inside PhoneFrame */}
      {checkoutOverlay?.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Simulated checkout"
          className="absolute inset-0 z-20 flex flex-col justify-end bg-black/50 p-3"
        >
          <div className="rounded-2xl border border-[#E8E2DC] bg-[#FFFFFF] p-4 shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#E8E2DC] pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  {checkoutOverlay.config.gatewayName} Checkout Simulation
                </p>
                <p className="text-base font-bold text-[#111315]">
                  {checkoutOverlay.config.storeName} · {checkoutOverlay.config.orderId}
                </p>
              </div>
              <button
                type="button"
                onClick={checkoutOverlay.onClose}
                aria-label="Close checkout simulation"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#525866] hover:bg-[#F6F2EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-2 rounded-xl bg-[#F6F2EE] p-3 text-xs">
              <div className="flex justify-between text-[#525866]">
                <span>COD Order Total</span>
                <span className="font-mono tabular-nums line-through">
                  {checkoutOverlay.config.originalAmount}
                </span>
              </div>
              <div className="flex justify-between text-[#0F766E]">
                <span>Prepaid Instant Discount</span>
                <span className="font-mono tabular-nums font-semibold">
                  -{checkoutOverlay.config.discountLabel}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#D4CBC2] pt-2 text-sm font-bold text-[#111315]">
                <span>Payable Now ({checkoutOverlay.config.methodLabel})</span>
                <span className="font-mono tabular-nums">
                  {checkoutOverlay.config.payableAmount}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={checkoutOverlay.onSimulatePaid}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5B55]"
              >
                <Check className="h-4 w-4" />
                <span>Simulate Paid</span>
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#525866]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                <span>Demo sandbox only. Triggers verified invoice PDF.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
