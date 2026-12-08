import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("src/lib/final-site-html.ts", "utf8");
const layout = readFileSync("src/app/layout.tsx", "utf8");
const robots = readFileSync("src/app/robots.ts", "utf8");
const config = readFileSync("next.config.ts", "utf8");
const llms = readFileSync("public/llms.txt", "utf8");
const seoScanner = readFileSync("scripts/audit/seo_strike_scanner.py", "utf8");
const napAudit = readFileSync("scripts/audit-nap-seo.mjs", "utf8");
const predeploy = readFileSync("scripts/predeploy-check.sh", "utf8");
const verifyV8 = readFileSync("scripts/audit/verify_v8_live.py", "utf8");
const site = readFileSync("src/lib/site.ts", "utf8");
const repairsAlias = readFileSync("src/app/repairs/page.tsx", "utf8");
const finalCss = readFileSync("src/app/final-site.css", "utf8");

test("every homepage select has an explicit associated label", () => {
  const selects = [...html.matchAll(/<select\b[^>]*\bid=["']([^"']+)["'][^>]*>/gi)];
  assert.ok(selects.length >= 10, `expected the homepage select controls, found ${selects.length}`);
  for (const [, id] of selects) {
    const label = new RegExp(`<label\\b[^>]*\\bfor=["']${id}["']`, "i");
    assert.match(html, label, `select #${id} needs an associated label`);
  }
});

test("desktop section rail links have accessible names", () => {
  const railLinks = [...html.matchAll(/<a\b[^>]*class=["'][^"']*page-rail-dot[^"']*["'][^>]*>/gi)];
  assert.ok(railLinks.length >= 8);
  for (const [tag] of railLinks) assert.match(tag, /aria-label=/i);
});

test("llms.txt follows the concise Markdown guide structure", () => {
  const lines = llms.trim().split(/\r?\n/);
  assert.match(lines[0], /^#\s+\S/);
  assert.match(lines[2], /^>\s+\S/);
  assert.match(llms, /^## Main pages$/m);
  assert.match(llms, /^## Repair services$/m);
  assert.match(llms, /^## Optional$/m);
  for (const line of lines.filter((line) => line.startsWith("- "))) {
    assert.match(line, /^- \[[^\]]+\]\(https:\/\//, `expected a full Markdown link: ${line}`);
  }
  assert.match(llms, /not affiliated with or authorised by Apple Inc\./i);
  assert.match(llms, /free for eligible repairs above \*\*₹2,999\*\*/);
});

test("HTML head advertises the Markdown guide to agents", () => {
  assert.match(layout, /rel="describedby"\s+type="text\/markdown"\s+href="\/llms\.txt"/);
});

test("robots policy keeps APIs disallowed and AI crawlers explicitly listed", () => {
  assert.match(robots, /disallow:\s*\["\/api\/"\]/);
  assert.match(robots, /GPTBot/);
  assert.match(robots, /OAI-SearchBot/);
  assert.match(robots, /ClaudeBot/);
  assert.doesNotMatch(robots, /\bhost:/i);
});

test("stable public images and brand assets receive a longer browser cache", () => {
  assert.match(config, /max-age=604800, stale-while-revalidate=2592000/);
  assert.match(config, /source:\s*"\/images\/:path\*"/);
  assert.match(config, /source:\s*"\/logo\.png"/);
});

test("obsolete meta-keyword list is not emitted", () => {
  assert.doesNotMatch(layout, /keywords:\s*SEO_KEYWORDS/);
});


test("SEO review-count guard accepts a changing verified count instead of a stale literal", () => {
  assert.match(seoScanner, /REVIEW_COUNT_RE/);
  assert.doesNotMatch(seoScanner, /1,103/);
});


test("NAP and predeploy gates support the corrected address and preview-first release", () => {
  assert.ok(napAudit.includes("Metro Pillar No\\.? 125"));
  assert.match(napAudit, /if \(failed\) process\.exitCode = 1/);
  assert.match(predeploy, /PREDEPLOY_BASE_URL/);
  assert.match(predeploy, /TMP_DIR=/);
  assert.match(verifyV8, /--skip-noindex/);
  assert.match(predeploy, /verify_v8_live\.py --base-url \"\$LIVE_URL\" \$NOINDEX_SKIP_FLAGS/);
});

test("verified Google Maps destination is used consistently and historical /repairs avoids a redirect chain", () => {
  assert.match(site, /https:\/\/maps\.app\.goo\.gl\/KXwfV8PyMW12WT3X6\?g_st=ac/);
  assert.match(site, /mapsEmbed: "https:\/\/www\.google\.com\/maps\?q=Red\+Apple\+Mobile\+Repair\+Store\+Halasuru\+Bengaluru/);
  assert.match(repairsAlias, /export \{ metadata, default \} from "\.\.\/services\/page"/);
  assert.doesNotMatch(config, /source:\s*["']\/repairs["']/);
});

test("Lighthouse contrast and footer touch-target fixes remain scoped", () => {
  assert.match(finalCss, /\.kicker-shift \{ color: #9a3412 !important;/);
  assert.match(finalCss, /#footer-contact a\[href\^="tel:"\]/);
  assert.match(finalCss, /#footer-contact a\[href\*="youtube\.com"\]/);
});


test("Lighthouse contrast failures are corrected only on the three reported elements", () => {
  assert.match(finalCss, /#pickup-standard a\.mt-6 \{[\s\S]*background-color: #c2410c !important/);
  assert.match(finalCss, /\.marquee-track > \.reveal-up > \.text-xs\.font-extrabold\.text-orange-600 \{[\s\S]*color: #c2410c !important/);
  assert.match(finalCss, /main > section\.border-t > div\.mx-auto > div\.font-mono-num\.text-orange-600 \{[\s\S]*color: #c2410c !important/);
});

test("anchor scroll inline script parses before it is shipped", () => {
  const inlineScript = layout.match(/<Script id="anchor-smooth-scroll"[\s\S]*?>\s*\{`([\s\S]*?)`\}\s*<\/Script>/);
  assert.ok(inlineScript, "anchor scroll script must remain present");
  assert.doesNotThrow(() => new Function(inlineScript[1]));
});

[executed on device: localhost (c61180b9-7516-4c35-9dcc-b06d77564d1b)]