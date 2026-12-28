"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useZiva } from "@/components/providers/CurrencyProvider";
import type { SimulatorTier } from "@/lib/pricing-data";
import {
  AI_LANGUAGE_PACKS,
  DESK_CONFIG,
  FLOW_CONFIG,
  type AiLanguage,
  type DeskListRow,
  type FlowScenario,
} from "@/lib/simulator-data";
import { BackendSyncPanel } from "@/components/simulator/BackendSyncPanel";
import { LiveWhatsAppBar } from "@/components/simulator/LiveWhatsAppBar";
import { PhoneFrame, type ChatMessage } from "@/components/simulator/PhoneFrame";

interface DeskState {
  messages: ChatMessage[];
  listOpen: boolean;
  selectedProduct: string | null;
  selectedQty: string | null;
  selectedCity: string | null;
  rowInserted: boolean;
  teamEscalated: boolean;
  catalogSent: boolean;
  stepLabel: string;
}

function createInitialDeskState(): DeskState {
  return {
    messages: [
      {
        id: "desk-welcome",
        sender: "bot",
        text: DESK_CONFIG.openingMessage,
        timestamp: "10:12 AM",
        buttons: [
          { id: "view_catalog", label: DESK_CONFIG.openingButtons[0], variant: "reply" },
          { id: "bulk_quote", label: DESK_CONFIG.openingButtons[1], variant: "reply" },
          { id: "talk_team", label: DESK_CONFIG.openingButtons[2], variant: "reply" },
        ],
      },
    ],
    listOpen: false,
    selectedProduct: null,
    selectedQty: null,
    selectedCity: null,
    rowInserted: false,
    teamEscalated: false,
    catalogSent: false,
    stepLabel: "Step 1 of 4 · Choose Action",
  };
}

interface AiMessageRecord {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  isGujarati?: boolean;
  buttons?: { id: string; label: string; isGujarati?: boolean }[];
}

interface AiState {
  language: AiLanguage;
  aiPaused: boolean;
  citationSource: string;
  citationExcerpt: string;
  staffBrief: {
    buyerIntent: string;
    orderSize: string;
    actionNeeded: string;
  } | null;
  messages: AiMessageRecord[];
  stepLabel: string;
}

function createInitialAiState(language: AiLanguage): AiState {
  const pack = AI_LANGUAGE_PACKS[language];
  return {
    language,
    aiPaused: false,
    citationSource: pack.prompts.moq_rate.citationSource,
    citationExcerpt: pack.prompts.moq_rate.citationExcerpt,
    staffBrief: null,
    messages: [
      {
        id: "ai-disclosure",
        sender: "bot",
        text: pack.openingDisclosure,
        timestamp: "11:04 AM",
        isGujarati: pack.isGujarati,
        buttons: [{ id: "talk_sales", label: pack.handoffButtonLabel, isGujarati: pack.isGujarati }],
      },
    ],
    stepLabel: "Step 1 of 3 · Ask Catalog Question",
  };
}

interface FlowState {
  scenario: FlowScenario;
  paid: boolean;
  checkoutOpen: boolean;
  extraMessages: {
    id: string;
    sender: "bot" | "user";
    text: string;
    timestamp: string;
    pdf?: { fileName: string; meta: string };
  }[];
  stepLabel: string;
}

function createInitialFlowState(scenario: FlowScenario = "cod"): FlowState {
  return {
    scenario,
    paid: false,
    checkoutOpen: false,
    extraMessages: [],
    stepLabel:
      scenario === "cod"
        ? "Step 1 of 2 · Review COD-to-Prepaid Link"
        : "Shopify Fulfillment Synced",
  };
}

const TIER_TABS: { id: SimulatorTier; title: string; subtitle: string }[] = [
  { id: "desk", title: "Ziva Desk", subtitle: "Menus + Sheets · No AI" },
  { id: "ai", title: "Ziva AI", subtitle: "Multilingual Catalogs" },
  { id: "flow", title: "Ziva Flow", subtitle: "Shopify + Razorpay + GST" },
];

export function WhatsAppSimulator() {
  const { activeTier, setActiveTier, currency } = useZiva();
  const [deskState, setDeskState] = useState<DeskState>(() => createInitialDeskState());
  const [aiState, setAiState] = useState<AiState>(() => createInitialAiState("en"));
  const [flowState, setFlowState] = useState<FlowState>(() => createInitialFlowState("cod"));
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleReset = () => {
    if (activeTier === "desk") {
      setDeskState(createInitialDeskState());
    } else if (activeTier === "ai") {
      setAiState((prev) => createInitialAiState(prev.language));
    } else {
      setFlowState(createInitialFlowState(flowState.scenario));
    }
  };

  // Ziva Desk interaction handlers
  const handleDeskButtonClick = (buttonId: string, label: string) => {
    const now = "10:13 AM";

    if (buttonId === "view_catalog") {
      setDeskState((prev) => ({
        ...prev,
        catalogSent: true,
        stepLabel: "Step 2 of 4 · Catalog Delivered",
        messages: [
          ...prev.messages,
          { id: `u-${Date.now()}`, sender: "user", text: label, timestamp: now },
          {
            id: `b-${Date.now() + 1}`,
            sender: "bot",
            text: "Here is our latest 2026 wholesale packaging catalog and pack specifications.",
            timestamp: now,
            pdf: DESK_CONFIG.catalogPdf,
            buttons: [
              { id: "bulk_quote", label: DESK_CONFIG.catalogFollowUpButtons[0], variant: "reply" },
              { id: "talk_team", label: DESK_CONFIG.catalogFollowUpButtons[1], variant: "reply" },
            ],
          },
        ],
      }));
      return;
    }

    if (buttonId === "bulk_quote") {
      setDeskState((prev) => ({
        ...prev,
        stepLabel: "Step 2 of 4 · Pick Product",
        messages: [
          ...prev.messages,
          { id: `u-${Date.now()}`, sender: "user", text: label, timestamp: now },
          {
            id: `b-${Date.now() + 1}`,
            sender: "bot",
            text: DESK_CONFIG.listPromptBody,
            timestamp: now,
            buttons: [
              { id: "open_list", label: DESK_CONFIG.listTriggerLabel, variant: "list" },
            ],
          },
        ],
      }));
      return;
    }

    if (buttonId === "open_list") {
      setDeskState((prev) => ({ ...prev, listOpen: true }));
      return;
    }

    if (buttonId === "talk_team") {
      setDeskState((prev) => ({
        ...prev,
        teamEscalated: true,
        stepLabel: "Escalated · Human Callback Queued",
        messages: [
          ...prev.messages,
          { id: `u-${Date.now()}`, sender: "user", text: label, timestamp: now },
          {
            id: `b-${Date.now() + 1}`,
            sender: "bot",
            text: DESK_CONFIG.handoffReply,
            timestamp: now,
          },
        ],
      }));
      return;
    }

    if (buttonId.startsWith("qty:")) {
      const chosenQty = buttonId.slice(4);
      setDeskState((prev) => ({
        ...prev,
        selectedQty: chosenQty,
        stepLabel: "Step 4 of 4 · Select City",
        messages: [
          ...prev.messages,
          { id: `u-${Date.now()}`, sender: "user", text: chosenQty, timestamp: "10:14 AM" },
          {
            id: `b-${Date.now() + 1}`,
            sender: "bot",
            text: `Got it (${chosenQty}). Which delivery city should we calculate transport freight for?`,
            timestamp: "10:14 AM",
            buttons: DESK_CONFIG.cities.map((city) => ({
              id: `city:${city}`,
              label: city,
              variant: "reply" as const,
            })),
          },
        ],
      }));
      return;
    }

    if (buttonId.startsWith("city:")) {
      const chosenCity = buttonId.slice(5);
      setDeskState((prev) => {
        const product = prev.selectedProduct || "HDPE Woven Sacks";
        const qty = prev.selectedQty || "2,000 to 5,000 pcs";
        return {
          ...prev,
          selectedCity: chosenCity,
          rowInserted: true,
          stepLabel: "Complete · Logged to Google Sheets",
          messages: [
            ...prev.messages,
            { id: `u-${Date.now()}`, sender: "user", text: chosenCity, timestamp: "10:15 AM" },
            {
              id: `b-${Date.now() + 1}`,
              sender: "bot",
              text: `Thanks! Your quote request is logged for ${qty} ${product} (${chosenCity}). Our sales desk has been alerted and will call you shortly.`,
              timestamp: "10:15 AM",
            },
          ],
        };
      });
    }
  };

  const handleDeskListSelect = (row: DeskListRow) => {
    setDeskState((prev) => ({
      ...prev,
      listOpen: false,
      selectedProduct: row.title,
      stepLabel: "Step 3 of 4 · Choose Quantity",
      messages: [
        ...prev.messages,
        {
          id: `u-${Date.now()}`,
          sender: "user",
          text: row.title,
          timestamp: "10:13 AM",
        },
        {
          id: `b-${Date.now() + 1}`,
          sender: "bot",
          text: `Selected ${row.title}. What order quantity are you looking for?`,
          timestamp: "10:13 AM",
          buttons: DESK_CONFIG.quantities.map((qty) => ({
            id: `qty:${qty}`,
            label: qty,
            variant: "reply" as const,
          })),
        },
      ],
    }));
  };

  // Ziva AI interaction handlers
  const handleAiLanguageChange = (nextLang: AiLanguage) => {
    setAiState(createInitialAiState(nextLang));
  };

  const appendAiPrompt = (promptId: "moq_rate" | "dispatch_gst" | "credit_handoff") => {
    setAiState((prev) => {
      if (prev.aiPaused) return prev;
      const pack = AI_LANGUAGE_PACKS[prev.language];
      const fixture = pack.prompts[promptId];
      const isGu = Boolean(pack.isGujarati);

      return {
        ...prev,
        aiPaused: fixture.triggersHandoff,
        citationSource: fixture.citationSource,
        citationExcerpt: fixture.citationExcerpt,
        staffBrief: fixture.staffBrief ?? prev.staffBrief,
        stepLabel: fixture.triggersHandoff
          ? "AI Paused · Sales Team Brief Sent"
          : "Grounded Reply Sent",
        messages: [
          ...prev.messages,
          {
            id: `u-${Date.now()}`,
            sender: "user",
            text: fixture.buyerMessage,
            timestamp: "11:05 AM",
            isGujarati: isGu,
          },
          {
            id: `b-${Date.now() + 1}`,
            sender: "bot",
            text: fixture.botReply,
            timestamp: "11:05 AM",
            isGujarati: isGu,
            buttons: fixture.buttons.map((lbl, idx) => ({
              id:
                lbl === pack.handoffButtonLabel
                  ? "talk_sales"
                  : idx === 1 && fixture.buttons.length === 3
                    ? "moq_sheet"
                    : lbl === "કેટલોગ જુઓ"
                      ? "moq_sheet"
                      : idx === 0 && fixture.buttons.length === 1
                        ? "moq_sheet"
                        : "sample",
              label: lbl,
              isGujarati: isGu,
            })),
          },
        ],
      };
    });
  };

  const handleAiButtonClick = (buttonId: string, label: string) => {
    if (buttonId === "talk_sales") {
      setAiState((prev) => {
        const pack = AI_LANGUAGE_PACKS[prev.language];
        const credit = pack.prompts.credit_handoff;
        const isGu = Boolean(pack.isGujarati);
        return {
          ...prev,
          aiPaused: true,
          citationSource: credit.citationSource,
          citationExcerpt: credit.citationExcerpt,
          staffBrief: {
            buyerIntent: "Direct Sales Escalation (Wholesale Inquiry)",
            orderSize: "500 pcs + Private Label",
            actionNeeded: "Call buyer and share custom pricing/credit terms",
          },
          stepLabel: "AI Paused · Sales Team Brief Sent",
          messages: [
            ...prev.messages,
            {
              id: `u-${Date.now()}`,
              sender: "user",
              text: label,
              timestamp: "11:06 AM",
              isGujarati: isGu,
            },
            {
              id: `b-${Date.now() + 1}`,
              sender: "bot",
              text: credit.botReply,
              timestamp: "11:06 AM",
              isGujarati: isGu,
            },
          ],
        };
      });
      return;
    }

    if (buttonId === "moq_sheet") {
      setAiState((prev) => {
        const pack = AI_LANGUAGE_PACKS[prev.language];
        const isGu = Boolean(pack.isGujarati);
        return {
          ...prev,
          citationSource: "Wholesale_RateCard.pdf · Page 1",
          citationExcerpt: pack.moqSheetReply,
          messages: [
            ...prev.messages,
            {
              id: `u-${Date.now()}`,
              sender: "user",
              text: label,
              timestamp: "11:06 AM",
              isGujarati: isGu,
            },
            {
              id: `b-${Date.now() + 1}`,
              sender: "bot",
              text: pack.moqSheetReply,
              timestamp: "11:06 AM",
              isGujarati: isGu,
              buttons: [
                { id: "talk_sales", label: pack.handoffButtonLabel, isGujarati: isGu },
              ],
            },
          ],
        };
      });
      return;
    }

    if (buttonId === "sample") {
      setAiState((prev) => {
        const pack = AI_LANGUAGE_PACKS[prev.language];
        const isGu = Boolean(pack.isGujarati);
        return {
          ...prev,
          citationSource: "Sample_Dispatch_Terms.pdf · Page 1",
          citationExcerpt: pack.sampleReply,
          messages: [
            ...prev.messages,
            {
              id: `u-${Date.now()}`,
              sender: "user",
              text: label,
              timestamp: "11:06 AM",
              isGujarati: isGu,
            },
            {
              id: `b-${Date.now() + 1}`,
              sender: "bot",
              text: pack.sampleReply,
              timestamp: "11:06 AM",
              isGujarati: isGu,
              buttons: [
                { id: "talk_sales", label: pack.handoffButtonLabel, isGujarati: isGu },
              ],
            },
          ],
        };
      });
    }
  };

  const handleAiFreeText = (text: string) => {
    const q = text.toLowerCase();
    if (
      q.includes("credit") ||
      q.includes("45") ||
      q.includes("udhar") ||
      q.includes("pdc") ||
      q.includes("ક્રેડિટ")
    ) {
      appendAiPrompt("credit_handoff");
      return;
    }
    if (
      q.includes("gst") ||
      q.includes("dispatch") ||
      q.includes("ship") ||
      q.includes("mumbai") ||
      q.includes("bill") ||
      q.includes("દિવસ") ||
      q.includes("બિલ")
    ) {
      appendAiPrompt("dispatch_gst");
      return;
    }
    if (
      q.includes("moq") ||
      q.includes("price") ||
      q.includes("rate") ||
      q.includes("kurti") ||
      q.includes("cotton") ||
      q.includes("500") ||
      q.includes("private") ||
      q.includes("ભાવ") ||
      q.includes("કુર્તી")
    ) {
      appendAiPrompt("moq_rate");
      return;
    }

    setAiState((prev) => {
      const pack = AI_LANGUAGE_PACKS[prev.language];
      const isGu = Boolean(pack.isGujarati);
      return {
        ...prev,
        messages: [
          ...prev.messages,
          {
            id: `u-${Date.now()}`,
            sender: "user",
            text,
            timestamp: "11:06 AM",
            isGujarati: isGu,
          },
          {
            id: `b-${Date.now() + 1}`,
            sender: "bot",
            text: pack.fallbackReply,
            timestamp: "11:06 AM",
            isGujarati: isGu,
            buttons: [
              { id: "talk_sales", label: pack.handoffButtonLabel, isGujarati: isGu },
            ],
          },
        ],
      };
    });
  };

  // Ziva Flow messages derived cleanly from active currency + state
  const flowCfg = FLOW_CONFIG[currency];
  const flowMessages: ChatMessage[] = useMemo(() => {
    if (flowState.scenario === "tracking") {
      return [
        {
          id: "flow-tracking",
          sender: "bot",
          text: flowCfg.trackingMessage,
          timestamp: "02:18 PM",
        },
        ...flowState.extraMessages,
      ];
    }

    const base: ChatMessage[] = [
      {
        id: "flow-cod-confirm",
        sender: "bot",
        text: flowCfg.codMessage,
        timestamp: "02:15 PM",
        buttons: flowState.paid
          ? undefined
          : [
              { id: "pay_now", label: flowCfg.payButtonLabel, variant: "cta" },
              { id: "track", label: flowCfg.trackButtonLabel, variant: "cta" },
            ],
      },
    ];

    return [...base, ...flowState.extraMessages];
  }, [flowCfg, flowState.scenario, flowState.paid, flowState.extraMessages]);

  const handleFlowButtonClick = (buttonId: string, label: string) => {
    if (buttonId === "pay_now") {
      setFlowState((prev) => ({ ...prev, checkoutOpen: true }));
      return;
    }

    if (buttonId === "track") {
      setFlowState((prev) => ({
        ...prev,
        scenario: "tracking",
        stepLabel: "Shopify Fulfillment Synced",
        extraMessages: [
          {
            id: `u-track-${Date.now()}`,
            sender: "user",
            text: label,
            timestamp: "02:16 PM",
          },
        ],
      }));
    }
  };

  const handleFlowSimulatePaid = () => {
    setFlowState((prev) => ({
      ...prev,
      paid: true,
      checkoutOpen: false,
      stepLabel: "Complete · Paid & Invoice PDF Sent",
      extraMessages: [
        {
          id: `u-paid-${Date.now()}`,
          sender: "user",
          text: `Paid ${flowCfg.payableAmount} via ${flowCfg.gatewayName}`,
          timestamp: "02:16 PM",
        },
        {
          id: `b-invoice-${Date.now() + 1}`,
          sender: "bot",
          text: flowCfg.paidConfirmation,
          timestamp: "02:16 PM",
          pdf: {
            fileName: flowCfg.invoiceFileName,
            meta: flowCfg.invoiceMeta,
          },
        },
      ],
    }));
  };

  const currentPack = AI_LANGUAGE_PACKS[aiState.language];

  const activePhoneProps =
    activeTier === "desk"
      ? {
          businessName: DESK_CONFIG.businessName,
          subtitle: `${DESK_CONFIG.location} · Automated Desk`,
          messages: deskState.messages,
          onButtonClick: handleDeskButtonClick,
          listModal: {
            open: deskState.listOpen,
            sectionTitle: DESK_CONFIG.listSectionTitle,
            rows: DESK_CONFIG.products,
            onSelectRow: handleDeskListSelect,
            onClose: () => setDeskState((prev) => ({ ...prev, listOpen: false })),
          },
        }
      : activeTier === "ai"
        ? {
            businessName: currentPack.businessName,
            subtitle: aiState.aiPaused ? "Human Team Connected" : "Official Rate Card AI",
            messages: aiState.messages.map((m) => ({
              ...m,
              buttons: m.buttons?.map((b) => ({ ...b, variant: "reply" as const })),
            })),
            onButtonClick: handleAiButtonClick,
            aiControls: {
              language: aiState.language,
              onLanguageChange: handleAiLanguageChange,
              aiPaused: aiState.aiPaused,
              quickPrompts: [
                { id: "moq_rate" as const, label: currentPack.prompts.moq_rate.shortLabel },
                {
                  id: "dispatch_gst" as const,
                  label: currentPack.prompts.dispatch_gst.shortLabel,
                },
                {
                  id: "credit_handoff" as const,
                  label: currentPack.prompts.credit_handoff.shortLabel,
                },
              ],
              onQuickPrompt: appendAiPrompt,
              onSendText: handleAiFreeText,
            },
          }
        : {
            businessName: flowCfg.storeName,
            subtitle: "Verified Order & Payment Updates",
            messages: flowMessages,
            onButtonClick: handleFlowButtonClick,
            checkoutOverlay: {
              open: flowState.checkoutOpen,
              config: {
                storeName: flowCfg.storeName,
                orderId: flowCfg.orderId,
                gatewayName: flowCfg.gatewayName,
                methodLabel: flowCfg.methodLabel,
                originalAmount: flowCfg.originalAmount,
                discountLabel: flowCfg.discountLabel,
                payableAmount: flowCfg.payableAmount,
              },
              onSimulatePaid: handleFlowSimulatePaid,
              onClose: () => setFlowState((prev) => ({ ...prev, checkoutOpen: false })),
            },
          };

  const activeStepLabel =
    activeTier === "desk"
      ? deskState.stepLabel
      : activeTier === "ai"
        ? aiState.stepLabel
        : flowState.stepLabel;

  const mobileDrawerBadge =
    activeTier === "desk"
      ? deskState.rowInserted
        ? "Hot Lead Synced"
        : deskState.teamEscalated
          ? "Callback Queued"
          : "Google Sheets Ready"
      : activeTier === "ai"
        ? aiState.aiPaused
          ? "AI PAUSED (Human Owned)"
          : "AI Active (Strict Docs)"
        : flowState.paid
          ? "Invoice PDF Sent"
          : flowState.scenario === "tracking"
            ? "Fulfillment Synced"
            : "Shopify Synced";

  return (
    <section
      id="demo"
      aria-labelledby="demo-heading"
      className="scroll-mt-20 border-b border-[#E8E2DC] bg-[#FFFCFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-semibold text-[#0F766E]">
            Interactive Product Demo
          </span>
          <h2
            id="demo-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#111315] sm:text-4xl"
          >
            Click through all three Ziva tiers before you book
          </h2>
          <p className="mt-3 text-base text-[#525866]">
            Tap the buttons inside WhatsApp on the left and watch your Google Sheets ledger, AI safety lock, or Shopify and GST workflow update in real time.
          </p>
        </div>

        {/* Tier Tabs + Step Indicator + Reset Demo */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#E8E2DC] bg-[#F6F2EE] p-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Ziva simulator tiers"
            className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap"
          >
            {TIER_TABS.map((tab) => {
              const selected = activeTier === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTier(tab.id)}
                  className={`flex min-h-[48px] flex-col items-start justify-center rounded-xl px-4 py-2 text-left transition-colors ${
                    selected
                      ? "border border-[#0F766E] bg-[#FFFFFF] shadow-2xs"
                      : "border border-transparent bg-transparent hover:bg-[#FFFFFF]/60"
                  }`}
                >
                  <span
                    className={`text-sm font-bold ${
                      selected ? "text-[#0F766E]" : "text-[#111315]"
                    }`}
                  >
                    {tab.title}
                  </span>
                  <span className="text-[11px] font-medium text-[#525866]">
                    {tab.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 lg:justify-end">
            <span className="rounded-full border border-[#E8E2DC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#111315]">
              {activeStepLabel}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CBC2] bg-[#FFFFFF] px-3.5 text-xs font-semibold text-[#111315] transition-colors hover:bg-[#E6F4F1] hover:text-[#0F766E]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>

        {/* Flow Scenario Toggle (only shown on Ziva Flow) */}
        {activeTier === "flow" && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Scenario:
            </span>
            <button
              type="button"
              onClick={() => setFlowState(createInitialFlowState("cod"))}
              aria-pressed={flowState.scenario === "cod"}
              className={`min-h-[44px] rounded-xl px-4 text-xs font-semibold transition-colors ${
                flowState.scenario === "cod"
                  ? "bg-[#0F766E] text-white"
                  : "border border-[#E8E2DC] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F2EE]"
              }`}
            >
              {currency === "INR"
                ? "COD-to-Prepaid + GST Invoice"
                : "COD-to-Prepaid + PDF Receipt"}
            </button>
            <button
              type="button"
              onClick={() => setFlowState(createInitialFlowState("tracking"))}
              aria-pressed={flowState.scenario === "tracking"}
              className={`min-h-[44px] rounded-xl px-4 text-xs font-semibold transition-colors ${
                flowState.scenario === "tracking"
                  ? "bg-[#0F766E] text-white"
                  : "border border-[#E8E2DC] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F2EE]"
              }`}
            >
              Order Tracking (Shopify)
            </button>
          </div>
        )}

        {/* 60/40 Desktop Split & Mobile Collapsible Drawer */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <PhoneFrame {...activePhoneProps} />
          </div>

          {/* Desktop 40% Right Sync Panel */}
          <div className="hidden min-w-0 lg:col-span-5 lg:block">
            <BackendSyncPanel
              activeTier={activeTier}
              deskSync={{
                product: deskState.selectedProduct,
                qty: deskState.selectedQty,
                city: deskState.selectedCity,
                rowInserted: deskState.rowInserted,
                teamEscalated: deskState.teamEscalated,
                catalogSent: deskState.catalogSent,
              }}
              aiSync={{
                aiPaused: aiState.aiPaused,
                citationSource: aiState.citationSource,
                citationExcerpt: aiState.citationExcerpt,
                staffBrief: aiState.staffBrief,
                onResumeAi: () =>
                  setAiState((prev) => ({
                    ...prev,
                    aiPaused: false,
                    stepLabel: "AI Active · Ready",
                  })),
              }}
              flowSync={{
                currency,
                scenario: flowState.scenario,
                paid: flowState.paid,
              }}
            />
          </div>

          {/* Mobile/Tablet Collapsible Live-Sync Drawer */}
          <div className="min-w-0 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen((prev) => !prev)}
              aria-expanded={mobileDrawerOpen}
              className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-2xl border border-[#D4CBC2] bg-[#FFFFFF] px-4 py-3 text-left"
            >
              <div>
                <p className="text-sm font-bold text-[#111315]">
                  Live Backend Sync Panel
                </p>
                <p className="text-xs font-medium text-[#0F766E]">
                  {mobileDrawerBadge}
                </p>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#525866] transition-transform ${
                  mobileDrawerOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileDrawerOpen && (
              <div className="mt-3">
                <BackendSyncPanel
                  activeTier={activeTier}
                  deskSync={{
                    product: deskState.selectedProduct,
                    qty: deskState.selectedQty,
                    city: deskState.selectedCity,
                    rowInserted: deskState.rowInserted,
                    teamEscalated: deskState.teamEscalated,
                    catalogSent: deskState.catalogSent,
                  }}
                  aiSync={{
                    aiPaused: aiState.aiPaused,
                    citationSource: aiState.citationSource,
                    citationExcerpt: aiState.citationExcerpt,
                    staffBrief: aiState.staffBrief,
                    onResumeAi: () =>
                      setAiState((prev) => ({
                        ...prev,
                        aiPaused: false,
                        stepLabel: "AI Active · Ready",
                      })),
                  }}
                  flowSync={{
                    currency,
                    scenario: flowState.scenario,
                    paid: flowState.paid,
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <LiveWhatsAppBar activeTier={activeTier} />
      </div>
    </section>
  );
}
