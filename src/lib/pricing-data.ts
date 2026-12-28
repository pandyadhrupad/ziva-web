export type CurrencyCode = "INR" | "USD";
export type SimulatorTier = "desk" | "ai" | "flow";

export interface PricingTier {
  id: SimulatorTier;
  name: string;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  setup: Record<CurrencyCode, string>;
  monthly: Record<CurrencyCode, string>;
  billingNote: Record<CurrencyCode, string>;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "desk",
    name: "Ziva Desk",
    tagline: "100% Deterministic · No AI",
    setup: {
      INR: "₹10,000 to ₹20,000",
      USD: "$350 to $700",
    },
    monthly: {
      INR: "₹1,500 to ₹3,000/mo",
      USD: "$50 to $100/mo",
    },
    billingNote: {
      INR: "One-time build + monthly hosting & updates",
      USD: "One-time build + monthly hosting & updates",
    },
    summary:
      "Fast interactive menus, PDF catalog delivery, and Google Sheets lead capture without any AI guesswork.",
    features: [
      "Official WhatsApp Cloud API number onboarding",
      "Up to 3 button menus and 10-row product list drawers",
      "Instant PDF catalog and price sheet delivery",
      "Live Google Sheets lead sync with city, item, and MOQ",
      "Instant owner WhatsApp alert and human callback handoff",
    ],
    ctaLabel: "Start with Ziva Desk",
  },
  {
    id: "ai",
    name: "Ziva AI",
    tagline: "Multilingual AI Catalog & Support",
    badge: "Most Popular",
    highlighted: true,
    setup: {
      INR: "₹25,000 to ₹50,000",
      USD: "$900 to $2,000",
    },
    monthly: {
      INR: "₹3,500 to ₹7,000/mo",
      USD: "$150 to $300/mo",
    },
    billingNote: {
      INR: "Includes catalog indexing + 14-day post-launch tuning",
      USD: "Includes catalog indexing + 14-day post-launch tuning",
    },
    summary:
      "Answers Gujarati, Hinglish, and English buyer questions strictly from your rate cards and hands off to your team cleanly.",
    features: [
      "Everything in Ziva Desk included",
      "Gujarati, Hinglish, and English buyer query handling",
      "Strict PDF rate-card grounding with zero price guessing",
      "Single-Bubble Reply Architecture to keep Meta bills low",
      "Automatic AI Pause Lock + 3-bullet summary on handoff",
    ],
    ctaLabel: "Build with Ziva AI",
  },
  {
    id: "flow",
    name: "Ziva Flow",
    tagline: "Custom Workflow & Order Automation",
    setup: {
      INR: "Custom Quote",
      USD: "Custom Quote",
    },
    monthly: {
      INR: "Scoped by integrations",
      USD: "Scoped by integrations",
    },
    billingNote: {
      INR: "Fixed quote after a 15-minute workflow audit",
      USD: "Fixed quote after a 15-minute workflow audit",
    },
    summary:
      "Connects Shopify, Razorpay or Stripe payment links, COD-to-prepaid nudges, and automated GST invoice PDFs.",
    features: [
      "Everything in Ziva AI included",
      "Shopify order confirmation and live shipping tracking",
      "COD-to-prepaid nudges with Razorpay or Stripe links",
      "Auto-generated GST invoice or receipt PDFs via Utility templates",
      "Custom ERP, Zoho, or webhook integrations",
    ],
    ctaLabel: "Scope Ziva Flow",
  },
];

export interface FeatureMatrixRow {
  feature: string;
  desk: string;
  ai: string;
  flow: string;
}

export const FEATURE_MATRIX_ROWS: FeatureMatrixRow[] = [
  {
    feature: "Official Meta Cloud API (0% markup)",
    desk: "Included",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "Interactive button menus & list drawers",
    desk: "Included",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "PDF catalog & rate card delivery",
    desk: "Included",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "Live Google Sheets lead ledger",
    desk: "Included",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "Gujarati, Hinglish & English AI Q&A",
    desk: "Not included",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "Strict PDF grounding (no price guessing)",
    desk: "100% menu driven",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "AI Pause Lock + 3-bullet staff handoff",
    desk: "Direct callback",
    ai: "Included",
    flow: "Included",
  },
  {
    feature: "Shopify / WooCommerce order sync",
    desk: "Not included",
    ai: "Optional add-on",
    flow: "Included",
  },
  {
    feature: "Razorpay / Stripe COD-to-prepaid links",
    desk: "Not included",
    ai: "Not included",
    flow: "Included",
  },
  {
    feature: "Automated GST invoice / receipt PDFs",
    desk: "Not included",
    ai: "Not included",
    flow: "Included",
  },
  {
    feature: "Typical launch window",
    desk: "5 to 7 days",
    ai: "7 to 10 days",
    flow: "10 to 14 days",
  },
];

export interface ComparisonRow {
  capability: string;
  metaAppAi: string;
  metaBusinessAgent: string;
  zivaCloudApi: string;
}

export const META_COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: "External Integrations",
    metaAppAi: "None. Stays strictly inside the phone app.",
    metaBusinessAgent: "Limited to Meta product catalog and basic connectors.",
    zivaCloudApi: "Google Sheets, Shopify, Razorpay, Stripe, GST invoice PDFs, and custom webhooks.",
  },
  {
    capability: "Linked Devices & Broadcasts",
    metaAppAi:
      "Meta Help Center notes Business AI disconnects linked devices and may impede broadcast, greeting, and away tools.",
    metaBusinessAgent: "Platform-managed Cloud API endpoint.",
    zivaCloudApi: "Full Cloud API routing, team inbox handoff, and approved broadcast templates with zero device lockouts.",
  },
  {
    capability: "Exact Pricing & Hallucination Control",
    metaAppAi: "Reads app catalog items without strict slab-rate rules.",
    metaBusinessAgent: "Prompt-guided responses across broad context windows.",
    zivaCloudApi: "Deterministic Desk menus or strict PDF rate-card grounding that blocks unverified quotes.",
  },
  {
    capability: "Team Handoff + AI Pause Lock",
    metaAppAi: "Manual takeover inside the mobile app only.",
    metaBusinessAgent: "Basic conversation pause inside Meta Business Suite.",
    zivaCloudApi: "Instant AI Pause Lock on escalation plus a 3-bullet staff brief sent to your team.",
  },
  {
    capability: "Automated Utility Templates",
    metaAppAi: "Not supported.",
    metaBusinessAgent: "Basic confirmation triggers only.",
    zivaCloudApi: "Approved Meta Utility templates for COD-to-prepaid payment links, tracking, and GST PDFs.",
  },
  {
    capability: "Industry Eligibility",
    metaAppAi: "Limited to supported retail markets.",
    metaBusinessAgent: "Subject to Meta Business Agent regional and account rollout.",
    zivaCloudApi: "Available for any Meta-compliant B2B manufacturer, wholesaler, D2C store, or service firm.",
  },
  {
    capability: "Oct 2026 Usage Economics",
    metaAppAi: "Free inside WhatsApp Business App, limited scope.",
    metaBusinessAgent: "$2.00 per 1M tokens at Meta's 20k to 25k token per reply estimate ($0.04 to $0.05/reply).",
    zivaCloudApi: "1,000 free service replies/mo, then ₹0.115/reply (India) or $0.0034/reply (North America) + lightweight LLM usage.",
  },
  {
    capability: "Click-to-WhatsApp Free Entry Point",
    metaAppAi: "Standard ad chat window.",
    metaBusinessAgent: "Token usage still bills when Business Agent replies.",
    zivaCloudApi: "Up to 7 days free conversation window on standard WhatsApp Cloud API.",
  },
];

export type VolumeTier = 1000 | 2500 | 5000;

export const USAGE_VOLUMES: VolumeTier[] = [1000, 2500, 5000];

export function calculateUsageEstimate(volume: VolumeTier, currency: CurrencyCode) {
  const billableReplies = Math.max(0, volume - 1000);
  const inrMetaFee = billableReplies * 0.115;
  const usdMetaFee = billableReplies * 0.0034;

  // Meta Business Agent published range: $2.00 / 1M tokens at 20k to 25k tokens per reply => $0.04 to $0.05 per reply
  const agentUsdLow = volume * 0.04;
  const agentUsdHigh = volume * 0.05;
  const approxInrPerUsd = 85;

  if (currency === "INR") {
    const formattedMetaFee =
      inrMetaFee === 0 ? "₹0" : `₹${inrMetaFee.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const agentInrLow = Math.round(agentUsdLow * approxInrPerUsd).toLocaleString("en-IN");
    const agentInrHigh = Math.round(agentUsdHigh * approxInrPerUsd).toLocaleString("en-IN");

    return {
      billableReplies,
      zivaMetaFee: formattedMetaFee,
      zivaRateLabel: "1,000 free/mo, then ₹0.115/reply + lightweight LLM API at cost",
      metaAgentRange: `$${agentUsdLow.toFixed(0)} to $${agentUsdHigh.toFixed(0)} (approx. ₹${agentInrLow} to ₹${agentInrHigh})`,
      metaAgentRateLabel: "$2.00/1M tokens · 20k to 25k tokens/reply estimate",
    };
  }

  const formattedUsdMetaFee = `$${usdMetaFee.toFixed(2)}`;
  return {
    billableReplies,
    zivaMetaFee: formattedUsdMetaFee,
    zivaRateLabel: "1,000 free/mo, then $0.0034/reply + lightweight LLM API at cost",
    metaAgentRange: `$${agentUsdLow.toFixed(2)} to $${agentUsdHigh.toFixed(2)}`,
    metaAgentRateLabel: "$2.00/1M tokens · 20k to 25k tokens/reply estimate",
  };
}
