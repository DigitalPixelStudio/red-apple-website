import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const site = readFileSync("src/lib/site.ts", "utf8");
const config = readFileSync("next.config.ts", "utf8");
const alias = readFileSync("src/app/repairs/page.tsx", "utf8");
const css = readFileSync("src/app/final-site.css", "utf8");
const html = readFileSync("src/lib/final-site-html.ts", "utf8");
const script = readFileSync("public/final-site.js", "utf8");

test("all directions CTAs use the owner-supplied Google Maps listing", () => {
  assert.match(site, /mapsUrl: "https:\/\/maps\.app\.goo\.gl\/KXwfV8PyMW12WT3X6\?g_st=ac"/);
  assert.match(site, /gmbUrl: "https:\/\/maps\.app\.goo\.gl\/KXwfV8PyMW12WT3X6\?g_st=ac"/);
  assert.match(site, /mapsReviewUrl: "https:\/\/share\.google\/12Pqrwl3lJq4mL75p"/);
  assert.match(site, /mapsEmbed: "https:\/\/www\.google\.com\/maps\?q=Red\+Apple\+Mobile\+Repair\+Store\+Halasuru\+Bengaluru/);
});

test("legacy /repairs stays crawlable and canonicalizes to the service index", () => {
  assert.match(alias, /export \{ metadata, default \} from "\.\.\/services\/page"/);
  assert.doesNotMatch(config, /source:\s*["']\/repairs["']/);
});

test("accessibility adjustments keep sufficient label contrast and footer hit areas", () => {
  assert.match(css, /\.kicker-shift \{ color: #9a3412 !important;/);
  assert.match(css, /#footer-contact a\[href\^="tel:"\]/);
  assert.match(css, /#footer-contact a\[href\*="youtube\.com"\]/);
});

test("responsive gallery and logo assets exist while original logo remains", () => {
  for (const file of [
    "public/images/optimized/responsive/lab-wide-three-techs-640.webp",
    "public/images/optimized/responsive/tech-under-red-apple-sign-640.webp",
    "public/images/optimized/responsive/store-glass-front-640.webp",
    "public/images/optimized/responsive/tech-at-microscope-640.webp",
    "public/images/optimized/responsive/logo-counter-620.webp",
    "public/images/optimized/responsive/bench-phone-store-640.webp",
    "public/images/optimized/brandmark-96.webp",
    "public/images/optimized/brandmark-320.webp",
    "public/icon-512.png",
  ]) assert.ok(existsSync(file), `missing ${file}`);
  assert.match(html, /srcset="\/images\/optimized\/responsive\/lab-wide-three-techs-480\.webp/);
});

test("premium motion is enabled by default while reduced-motion remains respected", () => {
  assert.match(script, /prefersReducedMotion \? 'off' : 'on'/);
  assert.match(script, /dataset\.motion = 'on'/);
  assert.match(css, /html\[data-motion="on"\] \.heading-breathe/);
  assert.match(css, /html\[data-motion="on"\] \.brand-icon-glow/);
  assert.match(css, /html\[data-motion="on"\] \.logo-laser::before/);
  assert.match(css, /animation: raLogoGlow 6s ease-in-out infinite/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});


test("3D setup waits until the first model stage approaches the viewport", () => {
  assert.match(script, /const webglStartObserver = new IntersectionObserver/);
  assert.match(script, /rootMargin: '320px 0px'/);
  assert.match(script, /requestIdleCallback\(startWebGL, \{ timeout: 3500 \}\)/);
  assert.match(script, /applyTitleCaseWhenIdle/);
});
