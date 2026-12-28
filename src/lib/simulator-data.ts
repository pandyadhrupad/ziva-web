export type DeskStep =
  | "welcome"
  | "catalog"
  | "list_prompt"
  | "quantity"
  | "city"
  | "confirmed"
  | "handoff";

export interface DeskListRow {
  id: string;
  title: string; // <= 24 chars
  description: string; // <= 72 chars
}

export const DESK_CONFIG = {
  businessName: "Shreeji Packaging",
  location: "Vadodara, Gujarat",
  openingMessage:
    "Welcome to Shreeji Packaging (Automated Desk). Tap an option below for our catalog or bulk pricing.",
  openingButtons: ["View Catalog", "Get Bulk Quote", "Talk to Team"] as const, // each <= 20 chars
  catalogPdf: {
    fileName: "Shreeji_Wholesale_Catalog.pdf",
    meta: "PDF · Wholesale Catalog",
  },
  catalogFollowUpButtons: ["Get Bulk Quote", "Talk to Team"] as const,
  listTriggerLabel: "Choose Product", // <= 20 chars
  listSectionTitle: "Industrial Packaging",
  listPromptBody:
    "Select your packaging category below so we can collect quantity and delivery city for an exact quote.",
  products: [
    {
      id: "hdpe",
      title: "HDPE Woven Sacks",
      description: "25kg to 50kg laminated, MOQ 500 pcs",
    },
    {
      id: "bopp",
      title: "BOPP Printed Bags",
      description: "Multicolor gravure, MOQ 1,000 pcs",
    },
    {
      id: "fibc",
      title: "FIBC Jumbo Bags",
      description: "500kg to 1,500kg bulk export grade",
    },
    {
      id: "leno",
      title: "PP Leno Mesh Bags",
      description: "Agro & vegetable grade, MOQ 2,000",
    },
  ] satisfies DeskListRow[],
  quantities: ["500 to 1,000 pcs", "2,000 to 5,000 pcs", "10,000+ pcs"] as const, // each <= 20 chars
  cities: ["Surat", "Ahmedabad", "Mumbai"] as const, // each <= 20 chars
  handoffReply:
    "Connecting you to Rajeshbhai on our sales desk. Your chat history is shared, and our team will call you within business hours.",
  initialSheetRows: [
    {
      buyer: "Mehta Agro Traders",
      product: "FIBC Jumbo Bags",
      qty: "500 to 1,000 pcs",
      city: "Ahmedabad",
      status: "Quoted",
    },
    {
      buyer: "Kisan Flour Mill",
      product: "BOPP Printed Bags",
      qty: "10,000+ pcs",
      city: "Surat",
      status: "Sample Sent",
    },
  ],
} as const;

export type AiLanguage = "en" | "hinglish" | "gu";
export type AiPromptId = "moq_rate" | "dispatch_gst" | "credit_handoff" | "moq_sheet" | "sample";

export interface AiPromptFixture {
  id: "moq_rate" | "dispatch_gst" | "credit_handoff";
  shortLabel: string;
  buyerMessage: string;
  botReply: string;
  buttons: readonly string[]; // <= 3 buttons, each <= 20 Unicode code points
  citationSource: string;
  citationExcerpt: string;
  triggersHandoff: boolean;
  staffBrief?: {
    buyerIntent: string;
    orderSize: string;
    actionNeeded: string;
  };
}

export interface AiLanguagePack {
  label: string;
  isGujarati?: boolean;
  businessName: string;
  openingDisclosure: string;
  inputPlaceholder: string;
  fallbackReply: string;
  moqSheetReply: string;
  sampleReply: string;
  handoffButtonLabel: string;
  prompts: Record<"moq_rate" | "dispatch_gst" | "credit_handoff", AiPromptFixture>;
}

export const AI_LANGUAGE_PACKS: Record<AiLanguage, AiLanguagePack> = {
  en: {
    label: "English",
    businessName: "Kesar Textiles Wholesale",
    openingDisclosure:
      "Kesar Textiles AI Assistant. Answers directly from our official wholesale rate card. Tap Talk to Sales anytime for our team.",
    inputPlaceholder: "Ask about MOQ, GST invoice, or credit...",
    fallbackReply:
      "I only quote verified terms from our Wholesale Rate Card and Dispatch Policy. Tap Talk to Sales below and our Surat team will assist you directly.",
    moqSheetReply:
      "Wholesale Cotton Kurti Slabs (Wholesale_RateCard.pdf): 50 to 199 pcs at ₹460/pc, 200 to 499 pcs at ₹435/pc, 500+ pcs at ₹410/pc. Design MOQ is 50 pcs.",
    sampleReply:
      "Sample sets (3 kurtis across M, L, XL) ship within 24 hours at ₹1,650 including courier. The full ₹1,650 is adjusted against your first 100+ pc order.",
    handoffButtonLabel: "Talk to Sales",
    prompts: {
      moq_rate: {
        id: "moq_rate",
        shortLabel: "MOQ & 500-pc rate",
        buyerMessage:
          "What is your MOQ and wholesale price for 500 cotton kurtis? Can you do private label?",
        botReply:
          "For 500+ cotton kurtis, our Wholesale Rate Card lists ₹410/pc (MOQ 50 pcs per design). Private label neck tags and wash-care labels are included from 300+ pcs, with 7-day Surat and pan-India dispatch.",
        buttons: ["Talk to Sales", "See MOQ Sheet", "Request Sample"],
        citationSource: "Wholesale_RateCard.pdf · Page 2",
        citationExcerpt:
          "Cotton Kurti 3-Pc Set: 50-199 pcs ₹460 | 200-499 pcs ₹435 | 500+ pcs ₹410. Design MOQ: 50 pcs. Private label available at 300+ pcs (7-day dispatch).",
        triggersHandoff: false,
      },
      dispatch_gst: {
        id: "dispatch_gst",
        shortLabel: "Dispatch & GST bill",
        buyerMessage:
          "How fast do you dispatch to Mumbai, and do we get a proper GST invoice?",
        botReply:
          "Ready stock dispatches from Surat within 24 hours, reaching Mumbai in 2 to 3 days and pan-India in 4 to 6 days. Private label orders dispatch in 7 days. Every order includes a 5% GST invoice under HSN 6204.",
        buttons: ["Talk to Sales", "See MOQ Sheet", "Request Sample"],
        citationSource: "Dispatch_Policy.pdf · Page 1",
        citationExcerpt:
          "Surat Hub Dispatch: 24h ready stock, 7 days private label. Transport: Mumbai 2-3 days, Pan-India 4-6 days. Mandatory 5% GST invoice (HSN 6204) issued.",
        triggersHandoff: false,
      },
      credit_handoff: {
        id: "credit_handoff",
        shortLabel: "45-day credit terms",
        buyerMessage:
          "Can we get 45-day credit terms for a 500-pc private label order?",
        botReply:
          "Custom 45-day credit terms require direct approval from our accounts head. I have paused automated replies and handed this thread with your 500-pc requirement to our sales team.",
        buttons: ["See MOQ Sheet", "Request Sample"],
        citationSource: "Credit_Approval_Rule.pdf · Escalation",
        citationExcerpt:
          "Standard terms: 50% advance, 50% on LR copy. Any request for 30 or 45-day credit must pause AI and alert Sales Desk immediately.",
        triggersHandoff: true,
        staffBrief: {
          buyerIntent: "Wholesale Cotton Kurtis + 45-day credit request",
          orderSize: "500 pcs + Private Label",
          actionNeeded: "Approve 45-day credit terms and share proforma",
        },
      },
    },
  },
  hinglish: {
    label: "Hinglish",
    businessName: "Kesar Textiles Wholesale",
    openingDisclosure:
      "Kesar Textiles AI Assistant. Sabhi jawab hamare official wholesale rate card se milte hain. Team se baat karne ke liye Talk to Sales dabayein.",
    inputPlaceholder: "MOQ, rate, GST bill ya credit poochein...",
    fallbackReply:
      "Main sirf hamare official Wholesale Rate Card aur Dispatch Policy ke verified details deta hoon. Team se baat karne ke liye Talk to Sales dabayein.",
    moqSheetReply:
      "Wholesale Rate Card ke hisab se Cotton Kurti: 50-199 pcs ₹460/pc, 200-499 pcs ₹435/pc, aur 500+ pcs ₹410/pc. Har design ka MOQ 50 pcs hai.",
    sampleReply:
      "3-pc sample set (M, L, XL) 24 ghante mein dispatch hota hai (₹1,650 courier sahit). Pehle 100+ pc order par ₹1,650 adjust ho jata hai.",
    handoffButtonLabel: "Talk to Sales",
    prompts: {
      moq_rate: {
        id: "moq_rate",
        shortLabel: "500 kurti rate & MOQ",
        buyerMessage:
          "Bhai 500 pcs cotton kurti ka wholesale rate aur MOQ kya rahega? Private label chalega?",
        botReply:
          "500+ cotton kurtis par hamara verified wholesale rate ₹410/pc hai (design MOQ 50 pcs). 300+ pcs par aapke brand ka private label tag lag jata hai aur 7 din mein Surat se pan-India dispatch hota hai.",
        buttons: ["Talk to Sales", "See MOQ Sheet", "Request Sample"],
        citationSource: "Wholesale_RateCard.pdf · Page 2",
        citationExcerpt:
          "Cotton Kurti 3-Pc Set: 50-199 pcs ₹460 | 200-499 pcs ₹435 | 500+ pcs ₹410. Design MOQ: 50 pcs. Private label available at 300+ pcs (7-day dispatch).",
        triggersHandoff: false,
      },
      dispatch_gst: {
        id: "dispatch_gst",
        shortLabel: "Dispatch & GST bill",
        buyerMessage:
          "Mumbai dispatch mein kitne din lagte hain aur 5% GST pakka bill milega?",
        botReply:
          "Ready stock 24 ghante mein Surat transport se nikalta hai (Mumbai 2 se 3 din, pan-India 4 se 6 din). Private label mein 7 din lagte hain. Har order ke saath 5% GST tax invoice (HSN 6204) milta hai.",
        buttons: ["Talk to Sales", "See MOQ Sheet", "Request Sample"],
        citationSource: "Dispatch_Policy.pdf · Page 1",
        citationExcerpt:
          "Surat Hub Dispatch: 24h ready stock, 7 days private label. Transport: Mumbai 2-3 days, Pan-India 4-6 days. Mandatory 5% GST invoice (HSN 6204) issued.",
        triggersHandoff: false,
      },
      credit_handoff: {
        id: "credit_handoff",
        shortLabel: "45-day credit terms",
        buyerMessage:
          "Kya humein 500 pcs ke order par 45-day credit mil sakta hai?",
        botReply:
          "45-day credit approval hamari accounts team directly check karti hai. Maine AI reply pause kar diya hai aur aapki 500-pc inquiry sales desk ko bhej di hai.",
        buttons: ["See MOQ Sheet", "Request Sample"],
        citationSource: "Credit_Approval_Rule.pdf · Escalation",
        citationExcerpt:
          "Standard terms: 50% advance, 50% on LR copy. Any request for 30 or 45-day credit must pause AI and alert Sales Desk immediately.",
        triggersHandoff: true,
        staffBrief: {
          buyerIntent: "Wholesale Cotton Kurtis + 45-day credit inquiry",
          orderSize: "500 pcs + Private Label",
          actionNeeded: "Approve 45-day credit terms",
        },
      },
    },
  },
  gu: {
    label: "ગુજરાતી",
    isGujarati: true,
    businessName: "કેસર ટેક્સટાઇલ્સ હોલસેલ",
    openingDisclosure:
      "કેસર ટેક્સટાઇલ્સ AI આસિસ્ટન્ટ. બધા જવાબ અમારા ઓફિશિયલ હોલસેલ રેટ કાર્ડમાંથી મળે છે. ટીમ સાથે વાત કરવા નીચે બટન દબાવો.",
    inputPlaceholder: "ભાવ, MOQ, GST બિલ અથવા ક્રેડિટ પૂછો...",
    fallbackReply:
      "હું ફક્ત અમારા ઓફિશિયલ હોલસેલ રેટ કાર્ડ અને ડિસ્પેચ પોલિસી મુજબ જવાબ આપું છું. વધુ વિગત માટે નીચે સેલ્સ ટીમ સાથે વાત કરો.",
    moqSheetReply:
      "હોલસેલ રેટ કાર્ડ: ૫૦ થી ૧૯૯ પીસ ₹460/pc, ૨૦૦ થી ૪૯૯ પીસ ₹435/pc, અને ૫૦૦+ પીસ ₹410/pc. દરેક ડિઝાઇનનો MOQ ૫૦ પીસ છે.",
    sampleReply:
      "૩ કુર્તીનો સેમ્પલ સેટ (M, L, XL) ૨૪ કલાકમાં ₹1,650 (કુરિયર સહિત) માં મોકલાય છે. તમારા પહેલા ૧૦૦+ પીસના ઓર્ડરમાં ₹1,650 મજરે મળે છે.",
    handoffButtonLabel: "સેલ્સ ટીમ સાથે વાત",
    prompts: {
      moq_rate: {
        id: "moq_rate",
        shortLabel: "૫૦૦ કુર્તી ભાવ અને MOQ",
        buyerMessage:
          "૫૦૦ કોટન કુર્તીનો હોલસેલ ભાવ અને MOQ શું છે? પ્રાઇવેટ લેબલ થશે?",
        botReply:
          "૫૦૦+ કોટન કુર્તીનો હોલસેલ ભાવ ₹410/pc છે અને દરેક ડિઝાઇનમાં MOQ ૫૦ પીસ રહેશે. ૩૦૦+ પીસ પર પ્રાઇવેટ લેબલ ટેગ કરી આપવામાં આવે છે અને સુરતથી ૭ દિવસમાં ડિસ્પેચ થાય છે.",
        buttons: ["સેલ્સ ટીમ સાથે વાત", "કેટલોગ જુઓ"],
        citationSource: "Wholesale_RateCard.pdf · Page 2",
        citationExcerpt:
          "Cotton Kurti 3-Pc Set: 50-199 pcs ₹460 | 200-499 pcs ₹435 | 500+ pcs ₹410. Design MOQ: 50 pcs. Private label available at 300+ pcs (7-day dispatch).",
        triggersHandoff: false,
      },
      dispatch_gst: {
        id: "dispatch_gst",
        shortLabel: "ડિસ્પેચ અને GST બિલ",
        buyerMessage:
          "મુંબઈ ડિસ્પેચમાં કેટલા દિવસ લાગે છે અને ૫% GST બિલ મળશે?",
        botReply:
          "રેડી સ્ટોક ૨૪ કલાકમાં સુરત ટ્રાન્સપોર્ટથી નીકળે છે (મુંબઈ ૨ થી ૩ દિવસ, સમગ્ર ભારત ૪ થી ૬ દિવસ). પ્રાઇવેટ લેબલ ઓર્ડર ૭ દિવસમાં રવાના થાય છે. દરેક ઓર્ડર સાથે ૫% GST બિલ (HSN 6204) મળે છે.",
        buttons: ["સેલ્સ ટીમ સાથે વાત", "કેટલોગ જુઓ"],
        citationSource: "Dispatch_Policy.pdf · Page 1",
        citationExcerpt:
          "Surat Hub Dispatch: 24h ready stock, 7 days private label. Transport: Mumbai 2-3 days, Pan-India 4-6 days. Mandatory 5% GST invoice (HSN 6204) issued.",
        triggersHandoff: false,
      },
      credit_handoff: {
        id: "credit_handoff",
        shortLabel: "૪૫ દિવસ ક્રેડિટ વિનંતી",
        buyerMessage:
          "શું અમને ૫૦૦ પીસના ઓર્ડર પર ૪૫ દિવસની ક્રેડિટ મળી શકે?",
        botReply:
          "૪૫ દિવસની ક્રેડિટ માટે અમારી એકાઉન્ટ્સ ટીમની મંજૂરી જરૂરી છે. મેં AI જવાબ બંધ કરીને તમારી ૫૦૦ પીસની રિક્વેસ્ટ સેલ્સ ટીમને સોંપી દીધી છે.",
        buttons: ["કેટલોગ જુઓ"],
        citationSource: "Credit_Approval_Rule.pdf · Escalation",
        citationExcerpt:
          "Standard terms: 50% advance, 50% on LR copy. Any request for 30 or 45-day credit must pause AI and alert Sales Desk immediately.",
        triggersHandoff: true,
        staffBrief: {
          buyerIntent: "Wholesale Cotton Kurtis + 45-day credit inquiry",
          orderSize: "500 pcs + Private Label",
          actionNeeded: "Approve 45-day credit terms",
        },
      },
    },
  },
};

export type FlowScenario = "cod" | "tracking";

export const FLOW_CONFIG = {
  INR: {
    storeName: "Aura Botanicals India",
    orderId: "#4821",
    gatewayName: "Razorpay",
    methodLabel: "UPI / Card / Netbanking",
    originalAmount: "₹14,800",
    discountLabel: "₹50",
    payableAmount: "₹14,750",
    payButtonLabel: "Pay ₹14,750 Now", // 15 chars <= 20
    trackButtonLabel: "Track Shipment", // 14 chars <= 20
    codMessage:
      "Aura Botanicals Order #4821 confirmed (Cash on Delivery: ₹14,800). Pay now via UPI and save ₹50 to skip delivery-day cash hassle.",
    paidConfirmation:
      "Payment received for Order #4821 (₹14,750 via Razorpay UPI). Your GST tax invoice is attached below.",
    invoiceFileName: "INV-4821_GST.pdf",
    invoiceMeta: "PDF · HSN 3304 · 18% GST Included",
    trackingMessage:
      "Shopify Fulfillment Update for Order #4821: Packed at our Vadodara warehouse and handed to BlueDart Express (AWB: BD99284120). Expected delivery in 2 days.",
    milestonesPaid: [
      { label: "Shopify Order #4821 Synced", status: "Synced" },
      { label: "Razorpay Payment Verified", status: "Verified" },
      { label: "GST Invoice PDF Sent via Utility Template", status: "Sent" },
    ],
    milestonesPending: [
      { label: "Shopify Order #4821 Synced", status: "Synced" },
      { label: "Razorpay Payment Verified", status: "Awaiting Checkout" },
      { label: "GST Invoice PDF Sent via Utility Template", status: "Queued" },
    ],
    milestonesTracking: [
      { label: "Shopify Order #4821 Synced", status: "Synced" },
      { label: "BlueDart AWB Assigned", status: "Verified" },
      { label: "Utility Tracking Alert Delivered", status: "Sent" },
    ],
  },
  USD: {
    storeName: "Aura Botanicals US",
    orderId: "#4821",
    gatewayName: "Stripe",
    methodLabel: "Apple Pay / Card",
    originalAmount: "$190.00",
    discountLabel: "$5.00",
    payableAmount: "$185.00",
    payButtonLabel: "Pay $185.00 Now", // 15 chars <= 20
    trackButtonLabel: "Track Shipment", // 14 chars <= 20
    codMessage:
      "Aura Botanicals Order #4821 confirmed (Pay on Delivery: $190.00). Pay online now and save $5.00 to skip cash-on-delivery hassle.",
    paidConfirmation:
      "Payment received for Order #4821 ($185.00 via Stripe). Your official PDF receipt is attached below.",
    invoiceFileName: "INV-4821_Receipt.pdf",
    invoiceMeta: "PDF · Paid via Stripe · Tax Summary",
    trackingMessage:
      "Shopify Fulfillment Update for Order #4821: Packed at our Austin hub and handed to UPS Ground (Tracking: 1Z999AA1019283). Expected delivery in 3 business days.",
    milestonesPaid: [
      { label: "Shopify Order #4821 Synced", status: "Synced" },
      { label: "Stripe Payment Verified", status: "Verified" },
      { label: "PDF Receipt Sent via Utility Template", status: "Sent" },
    ],
    milestonesPending: [
      { label: "Shopify Order #4821 Synced", status: "Synced" },
      { label: "Stripe Payment Verified", status: "Awaiting Checkout" },
      { label: "PDF Receipt Sent via Utility Template", status: "Queued" },
    ],
    milestonesTracking: [
      { label: "Shopify Order #4821 Synced", status: "Synced" },
      { label: "UPS Tracking Synced", status: "Verified" },
      { label: "Utility Tracking Alert Delivered", status: "Sent" },
    ],
  },
} as const;
