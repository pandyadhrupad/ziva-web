export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "meta-2026-policy",
    question: "Does Meta's 2026 AI policy ban WhatsApp bots like Ziva?",
    answer:
      "No. Meta's Section 4.7 update targets general-purpose consumer AI assistants distributed on WhatsApp as standalone chatbots. Dedicated business customer-service, lead qualification, catalog support, and order automation built by a business for its own customers remain fully permitted on the official WhatsApp Cloud API.",
  },
  {
    id: "ziva-vs-meta-ai",
    question: "Meta gives Business AI inside the app for free. Why pay for Ziva?",
    answer:
      "Meta's in-app Business AI only answers basic chats inside one phone and, per Meta's own Help Center, disconnects linked devices and can interfere with broadcast, greeting, and away tools. Ziva runs on the official Cloud API so your WhatsApp stays linked to Google Sheets, Shopify, Razorpay or Stripe, GST invoice PDFs, and team handoffs, while avoiding Meta Business Agent's $2.00 per million token fees.",
  },
  {
    id: "keep-number",
    question: "Can I keep my existing WhatsApp Business phone number?",
    answer:
      "Yes. You can migrate your existing number to the official WhatsApp Cloud API, connect via WhatsApp Coexistence in supported setups so you still see chats on your phone, or onboard a dedicated virtual number while keeping full ownership of your WhatsApp Business Account (WABA).",
  },
  {
    id: "no-hallucination",
    question: "How does Ziva prevent the AI from quoting wrong prices or discounts?",
    answer:
      "Ziva Desk uses zero generative AI and relies purely on deterministic buttons and list drawers. Ziva AI uses strict PDF rate-card grounding: if a buyer asks for an unlisted product or asks for custom credit terms, Ziva refuses to guess, pauses automation, and escalates to your human sales team within 2 turns.",
  },
  {
    id: "meta-billing",
    question: "How do Meta Cloud API messaging charges work?",
    answer:
      "You pay Meta directly from your own Meta Business Manager account with 0% Ziva markup. The first 1,000 customer-initiated service replies each month are free per phone number. For Indian businesses, Meta supports INR WABA billing. Ziva also enforces a Single-Bubble Reply Architecture so every answer uses one message instead of three or four chatty bubbles.",
  },
  {
    id: "gujarati-hinglish",
    question: "How accurately does Ziva handle Gujarati and Hinglish inquiries?",
    answer:
      "Ziva AI parses natural Romanized Hinglish (such as 'Bhai 500 pcs ka rate kya hoga') alongside native Gujarati script without forcing buyers into rigid English commands. All Gujarati replies are matched against your verified price sheets, and any unclear query routes cleanly to a team member.",
  },
  {
    id: "setup-verification",
    question: "How long does setup and Meta Business Verification take?",
    answer:
      "Ziva Desk and Ziva AI typically launch in 5 to 10 days. To complete Meta Business Verification smoothly, you need one official business document (such as a GST certificate, Udyam registration, or Certificate of Incorporation), a live website matching your business name, and a custom-domain email address.",
  },
  {
    id: "ownership-exit",
    question: "What happens to my phone number and data if I cancel?",
    answer:
      "You own your phone number, your Meta WhatsApp Business Account, your Google Sheets lead ledgers, and your Shopify/payment accounts from day one. You can export everything or switch off Ziva anytime with zero vendor lock-in.",
  },
];
