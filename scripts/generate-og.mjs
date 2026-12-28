import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "public", "og-ziva.jpg");

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error("No Chromium/Edge executable found to render HTML OG card.");
}

const OG_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      background: #FFFCFA;
      color: #111315;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      overflow: hidden;
    }
    .canvas {
      width: 1200px;
      height: 630px;
      padding: 68px 108px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 44px;
      background: #FFFCFA;
      position: relative;
    }
    .frame-accent {
      position: absolute;
      inset: 28px;
      border: 1px solid #E8E2DC;
      border-radius: 20px;
      pointer-events: none;
    }
    .left {
      flex: 1 1 56%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 22px;
      z-index: 1;
    }
    .brand-row {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .wordmark {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0F766E;
    }
    .wordmark-dot {
      width: 14px;
      height: 14px;
      border-radius: 4px;
      background: #0F766E;
      display: inline-block;
    }
    .pill {
      display: inline-block;
      background: #E6F4F1;
      color: #0F766E;
      border: 1px solid #BFE3DC;
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 14px;
      font-weight: 600;
    }
    h1 {
      font-size: 42px;
      line-height: 1.12;
      letter-spacing: -0.025em;
      font-weight: 800;
      color: #111315;
    }
    .sub {
      font-size: 20px;
      line-height: 1.45;
      color: #525866;
      font-weight: 500;
    }
    .tiers-strip {
      display: flex;
      gap: 10px;
      margin-top: 4px;
    }
    .tier-chip {
      background: #F6F2EE;
      border: 1px solid #E8E2DC;
      border-radius: 10px;
      padding: 8px 14px;
      font-size: 14px;
      font-weight: 600;
      color: #111315;
    }
    .tier-chip strong {
      color: #0F766E;
    }
    .right {
      flex: 0 0 385px;
      background: #FFFFFF;
      border: 1.5px solid #D4CBC2;
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 12px 32px rgba(17, 19, 21, 0.08);
      z-index: 1;
    }
    .wa-header {
      background: #075E54;
      color: #FFFFFF;
      padding: 14px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .wa-title {
      font-size: 16px;
      font-weight: 700;
    }
    .wa-sub {
      font-size: 12px;
      opacity: 0.85;
      margin-top: 2px;
    }
    .wa-badge {
      background: rgba(255, 255, 255, 0.16);
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
    }
    .wa-body {
      background: #EFEAE2;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    .bubble {
      background: #FFFFFF;
      border-radius: 12px;
      padding: 11px 14px;
      font-size: 13.5px;
      line-height: 1.4;
      color: #111315;
      box-shadow: 0 1px 2px rgba(0,0,0,0.06);
    }
    .bubble.user {
      background: #D9FDD3;
      align-self: flex-end;
      max-width: 88%;
    }
    .tag {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0F766E;
      margin-bottom: 3px;
    }
    .tag.amber {
      color: #C26D1F;
    }
    .meta-footer {
      background: #FFFFFF;
      border-top: 1px solid #E8E2DC;
      padding: 10px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #525866;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="frame-accent"></div>
    <div class="left">
      <div class="brand-row">
        <div class="wordmark"><span class="wordmark-dot"></span>ZIVA</div>
        <span class="pill">Official WhatsApp Cloud API · 0% Markup</span>
      </div>
      <h1>24/7 WhatsApp Automation for Leads, AI &amp; Orders.</h1>
      <p class="sub">Capture leads to Google Sheets, answer catalogs in Gujarati, Hinglish, and English, and collect Razorpay or Stripe payments in chat.</p>
      <div class="tiers-strip">
        <div class="tier-chip"><strong>Ziva Desk</strong> · Menus</div>
        <div class="tier-chip"><strong>Ziva AI</strong> · Catalogs</div>
        <div class="tier-chip"><strong>Ziva Flow</strong> · Orders</div>
      </div>
    </div>
    <div class="right">
      <div class="wa-header">
        <div>
          <div class="wa-title">Ziva Business Suite</div>
          <div class="wa-sub">Verified Cloud API · Active</div>
        </div>
        <div class="wa-badge">ziva.dhrupad.dev</div>
      </div>
      <div class="wa-body">
        <div class="bubble">
          <div class="tag">1. Ziva Desk</div>
          <div>Quote logged for 2,000 HDPE Sacks (Surat). Row added to Google Sheets.</div>
        </div>
        <div class="bubble user">
          500 cotton kurtis ka wholesale rate?
        </div>
        <div class="bubble">
          <div class="tag">2. Ziva AI · Grounded</div>
          <div>Verified Rate Card: ₹410/pc for 500+ pcs. 7-day pan-India dispatch.</div>
        </div>
        <div class="bubble">
          <div class="tag amber">3. Ziva Flow · GST PDF</div>
          <div>Razorpay ₹14,750 Paid · INV-4821_GST.pdf sent automatically.</div>
        </div>
      </div>
      <div class="meta-footer">
        <span>India (INR) &amp; Global (USD)</span>
        <span>By Dhrupad Pandya</span>
      </div>
    </div>
  </div>
</body>
</html>`;

async function main() {
  const browser = findBrowserExecutable();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ziva-og-"));
  const htmlPath = path.join(tmpDir, "og.html");
  const pngPath = path.join(tmpDir, "og.png");

  fs.writeFileSync(htmlPath, OG_HTML, "utf8");
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      `--screenshot=${pngPath}`,
      `file:///${htmlPath.replace(/\\/g, "/")}`,
    ],
    { stdio: "inherit" }
  );

  await sharp(pngPath)
    .resize(1200, 630, { fit: "cover" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(OUT_PATH);

  fs.rmSync(tmpDir, { recursive: true, force: true });

  const stats = fs.statSync(OUT_PATH);
  const meta = await sharp(OUT_PATH).metadata();
  console.log(
    `Generated ${OUT_PATH}: ${meta.width}x${meta.height} (${meta.format}), ${(stats.size / 1024).toFixed(1)} KB`
  );

  if (meta.width !== 1200 || meta.height !== 630 || meta.format !== "jpeg") {
    throw new Error("OG image dimensions or format verification failed.");
  }
  if (stats.size >= 250 * 1024) {
    throw new Error(`OG image exceeds 250 KB limit: ${stats.size} bytes`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
