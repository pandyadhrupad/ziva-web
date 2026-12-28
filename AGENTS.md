# Ziva Web Workspace Rules (AGENTS.md)

These rules are permanent invariants for `C:\Users\dhrup\Desktop\projects\ziva-web` (`https://ziva.dhrupad.dev`). Follow every invariant in all edits, components, copy, scripts, and tests.

## 1. Clean Human Design (Zero AI Blueprints or AI Slop)
- Use `#FFFCFA` as the primary page background and `system-ui` (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) as the primary display and body font stack.
- Never use AI-looking blueprints, node-graph diagrams, wireframe schematics, purple/cyan neon gradients, glowing orbs, dark glassmorphism templates, stock-photo avatars, or fabricated client logo strips.
- Enforce a clean, warm, daylight-first editorial layout with crisp 1px borders (`#E8E2DC`), strong typographic hierarchy, and restrained deep forest emerald (`#0F766E`) + spiced warm amber (`#C26D1F`) accents.

## 2. Zero AI Language Patterns
- Strictly ban AI writing clichés across all website copy, headings, FAQs, legal copy, and simulator scripts.
- Never use em-dashes (`—`) or double hyphens (`--`) in copy.
- Never use filler phrases like `delve`, `unlock`, `supercharge`, `revolutionize`, `seamless`, `game-changer`, or `elevate`.
- Write like a sharp, direct human business owner talking to another business owner.

## 3. Zero AI-ish Numbers
- Never invent fake, overly precise, or robotic numbers (such as `142ms`, `89ms`, `99.98%`, `3.4x ROI`, or `10,000+ happy users`).
- Use only real, verifiable pricing, official Meta rate-card figures, or plain human status labels (such as `Synced`, `Verified`, `Sent`, `Instant`).

## 4. Universal Device Compatibility
- Work cleanly across every viewport from compact 320px/360px/390px phones to tablets (768px), laptops (1280px), and large desktops (1440px+).
- Guarantee zero horizontal overflow (`scrollWidth <= innerWidth`), zero clipped text, minimum `44px` (`min-h-[44px]`) touch targets on interactive controls, and clean rendering across Safari, Chrome, Firefox, and mobile WebViews (including WhatsApp's in-app browser).

## 5. Server / Client Component Boundaries
- Keep `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, and `src/app/data-deletion/page.tsx` as Server Components so initial SSR HTML delivers full copy and Open Graph metadata within the first 300 KB.
- Restrict `'use client'` strictly to interactive leaf islands (WhatsApp Simulator, Currency/Simulator Provider & Toggle, Tier Matcher, FAQ Accordion, Live WhatsApp QR Modal, interactive trigger buttons).

## 6. Authentic WhatsApp Cloud API Limits
- Every simulated reply button and CTA URL button label MUST be `<= 20` Unicode code points (`[...label].length <= 20`), with max `3` reply buttons per message.
- Every interactive list menu trigger label MUST be `<= 20` Unicode code points.
- Every interactive list row title MUST be `<= 24` Unicode code points, row description `<= 72` Unicode code points, max `10` rows total.
- Always disclose automation transparently in the opening message and include a clear human escalation path.

## 7. Gujarati Typography Integrity
- Wrap all Gujarati text with `lang="gu"` and `.font-gujarati` (`line-height: 1.7`, `letter-spacing: 0`, +1px optical size boost, font stack `system-ui, "Noto Sans Gujarati", "Shruti", sans-serif`).
- Never place fixed pixel heights (`h-8`, `h-9`, `h-10`, `h-11`, `h-12`) or `overflow-hidden` on containers holding Gujarati text; always use vertical padding (`py-2.5` or `py-3`) and `min-h-[44px]` so vowel diacritics (*matras*) never clip.

## 8. Zero Placeholder Copy
- Ship 100% real B2B/D2C copy, verifiable pricing math, and Meta/DPDP legal copy. Never use `Lorem ipsum` or `Coming soon`.
