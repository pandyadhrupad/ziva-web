import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import {
  DESK_CONFIG,
  AI_LANGUAGE_PACKS,
  FLOW_CONFIG,
} from "../src/lib/simulator-data.ts";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

function codePointLength(str) {
  return [...str].length;
}

async function main() {
  const errors = [];

  // 1. Style check on globals.css
  const globalsCss = fs.readFileSync(
    path.join(SRC_DIR, "app", "globals.css"),
    "utf8"
  );
  if (!globalsCss.includes("#FFFCFA")) {
    errors.push("globals.css missing #FFFCFA canvas background.");
  }
  if (!globalsCss.includes("system-ui")) {
    errors.push("globals.css missing system-ui font stack.");
  }

  // 2. Copy lint across all src files
  const bannedPhrases = [
    "delve",
    "unlock",
    "supercharge",
    "revolutionize",
    "seamless",
    "game-changer",
    "elevate",
  ];

  const srcFiles = walkFiles(SRC_DIR);
  for (const file of srcFiles) {
    const raw = fs.readFileSync(file, "utf8");
    const rel = path.relative(ROOT, file);

    if (raw.includes("—")) {
      errors.push(`${rel}: contains banned em-dash (—).`);
    }

    // Check double hyphens outside CSS variables (--color-*, --font-*) and JS decrement i--
    const cleanedForHyphenCheck = raw
      .replace(/--color-[a-z-]+/gi, "")
      .replace(/--font-[a-z-]+/gi, "")
      .replace(/\+\+|--(?=[;\s)\]])/g, "");
    if (/--/.test(cleanedForHyphenCheck)) {
      errors.push(`${rel}: contains double hyphen (--) in source/copy.`);
    }

    const lower = raw.toLowerCase();
    for (const phrase of bannedPhrases) {
      const re = new RegExp(`\\b${phrase}\\b`, "i");
      if (re.test(lower)) {
        errors.push(`${rel}: contains banned cliché "${phrase}".`);
      }
    }

    // Check fake millisecond latencies or robotic stats
    if (/\b\d+\s?ms\b/i.test(raw) || /99\.98%|3\.4x ROI|10,000\+\s+happy/i.test(raw)) {
      errors.push(`${rel}: contains banned fake latency or robotic number.`);
    }

    // Ensure privacy page never mentions Data Protection Officer
    if (rel.includes("privacy") && /data protection officer/i.test(raw)) {
      errors.push(`${rel}: must NOT use the title "Data Protection Officer".`);
    }
  }

  // 3. WhatsApp Cloud API limit assertions on simulator-data.ts
  const checkBtn = (context, label) => {
    const len = codePointLength(label);
    if (len > 20) {
      errors.push(`WhatsApp limit failed (${context}): "${label}" has ${len} code points (> 20).`);
    }
  };

  if (DESK_CONFIG.openingButtons.length > 3) {
    errors.push("DESK_CONFIG.openingButtons exceeds max 3 reply buttons.");
  }
  DESK_CONFIG.openingButtons.forEach((b) => checkBtn("DESK openingButtons", b));
  DESK_CONFIG.catalogFollowUpButtons.forEach((b) =>
    checkBtn("DESK catalogFollowUpButtons", b)
  );
  checkBtn("DESK listTriggerLabel", DESK_CONFIG.listTriggerLabel);
  if (DESK_CONFIG.products.length > 10) {
    errors.push("DESK_CONFIG.products exceeds max 10 list rows.");
  }
  for (const row of DESK_CONFIG.products) {
    if (codePointLength(row.title) > 24) {
      errors.push(`List row title > 24 chars: "${row.title}"`);
    }
    if (codePointLength(row.description) > 72) {
      errors.push(`List row description > 72 chars: "${row.description}"`);
    }
  }
  if (DESK_CONFIG.quantities.length > 3) {
    errors.push("DESK_CONFIG.quantities exceeds max 3 reply buttons.");
  }
  DESK_CONFIG.quantities.forEach((b) => checkBtn("DESK quantities", b));
  if (DESK_CONFIG.cities.length > 3) {
    errors.push("DESK_CONFIG.cities exceeds max 3 reply buttons.");
  }
  DESK_CONFIG.cities.forEach((b) => checkBtn("DESK cities", b));

  for (const [lang, pack] of Object.entries(AI_LANGUAGE_PACKS)) {
    checkBtn(`AI ${lang} handoffButtonLabel`, pack.handoffButtonLabel);
    for (const [pid, prompt] of Object.entries(pack.prompts)) {
      if (prompt.buttons.length > 3) {
        errors.push(`AI ${lang}.${pid} buttons exceeds max 3.`);
      }
      prompt.buttons.forEach((b) => checkBtn(`AI ${lang}.${pid}`, b));
    }
  }

  for (const [curr, cfg] of Object.entries(FLOW_CONFIG)) {
    checkBtn(`FLOW ${curr} payButtonLabel`, cfg.payButtonLabel);
    checkBtn(`FLOW ${curr} trackButtonLabel`, cfg.trackButtonLabel);
  }

  // 4. OG Image verification
  const ogPath = path.join(ROOT, "public", "og-ziva.jpg");
  if (!fs.existsSync(ogPath)) {
    errors.push("Missing public/og-ziva.jpg.");
  } else {
    const stat = fs.statSync(ogPath);
    const meta = await sharp(ogPath).metadata();
    if (meta.width !== 1200 || meta.height !== 630 || meta.format !== "jpeg") {
      errors.push(
        `public/og-ziva.jpg invalid metadata: ${meta.width}x${meta.height} (${meta.format})`
      );
    }
    if (stat.size >= 250 * 1024) {
      errors.push(`public/og-ziva.jpg exceeds 250 KB: ${stat.size} bytes`);
    }
  }

  if (errors.length > 0) {
    console.error("Verification failed with errors:");
    for (const err of errors) {
      console.error(` - ${err}`);
    }
    process.exit(1);
  }

  console.log("All copy, style, WhatsApp API limit, and OG asset assertions passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
