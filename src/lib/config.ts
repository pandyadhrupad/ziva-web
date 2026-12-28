export const SITE_CONFIG = {
  brandName: "Ziva",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ziva.dhrupad.dev",
  parentUrl: process.env.NEXT_PUBLIC_PARENT_URL || "https://dhrupad.dev",
  waNumber: (process.env.NEXT_PUBLIC_ZIVA_WA_NUMBER || "919099929535").replace(/\D/g, ""),
  waDisplayNumber: "+91 90999 29535",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/dhrupad/ziva-15min",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@dhrupad.dev",
  privacyEmail: process.env.NEXT_PUBLIC_PRIVACY_EMAIL || "privacy@dhrupad.dev",
  legalEntityName: process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME || "Dhrupad Pandya",
  businessAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "Vadodara, Gujarat, India",
} as const;

export function buildWaLink(message: string): string {
  const cleanMessage = message.trim();
  return `https://wa.me/${SITE_CONFIG.waNumber}?text=${encodeURIComponent(cleanMessage)}`;
}
