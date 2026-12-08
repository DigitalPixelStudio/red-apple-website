import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const html = readFileSync("src/lib/final-site-html.ts", "utf8");
const site = readFileSync("src/lib/site.ts", "utf8");
const manifest = JSON.parse(readFileSync("public/images/optimized/manifest.json", "utf8"));

test("all optimized homepage and service-page image references resolve", () => {
  const refs = new Set();
  for (const source of [html, site]) {
    for (const [, ref] of source.matchAll(/["'](\/images\/optimized\/[\w./-]+\.webp)["']/g)) {
      refs.add(ref);
    }
  }
  assert.ok(refs.size >= 25, `expected optimized image variants, found ${refs.size}`);
  for (const ref of refs) assert.ok(existsSync(join("public", ref.slice(1))), `missing ${ref}`);
});

test("homepage image variants retain alt text, lazy loading, async decode and original fallback", () => {
  const tags = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => tag);
  const optimized = tags.filter((tag) => /\bsrc=["']\/images\/optimized\//i.test(tag));
  assert.ok(optimized.length >= 10, `expected optimized homepage photos, found ${optimized.length}`);
  for (const tag of optimized) {
    assert.match(tag, /\balt=["'][^"']+/, "each image keeps descriptive alt text");
    assert.match(tag, /\bloading=["']lazy["']/, "below-the-fold photos stay lazy-loaded");
    assert.match(tag, /\bdecoding=["']async["']/, "photos decode asynchronously");
    assert.match(tag, /onerror=["'][^"']*this\.src=['"]\/images\/(?!optimized\/)/i, "original source remains as fallback");
  }
});

test("optimized image manifest proves originals remain and derivatives are smaller", () => {
  assert.ok(manifest.images.length >= 25);
  for (const row of manifest.images) {
    assert.ok(existsSync(join("public", row.source.slice(1))), `original missing: ${row.source}`);
    assert.ok(existsSync(join("public", row.optimized.slice(1))), `optimized missing: ${row.optimized}`);
    assert.ok(row.optimizedBytes < row.sourceBytes, `no saving for ${row.source}`);
  }
});


test("large gallery photos offer responsive WebP candidates without removing originals", () => {
  const expected = ["lab-wide-three-techs", "tech-under-red-apple-sign", "store-glass-front", "tech-at-microscope", "logo-counter", "bench-phone-store"];
  for (const stem of expected) {
    const widths = stem === "logo-counter" ? [480, 620] : [480, 640, 960];
    const preferred = stem === "logo-counter" ? 620 : 640;
    assert.match(html, new RegExp(`/images/optimized/responsive/${stem}-${preferred}\\.webp ${preferred}w`), `missing srcset for ${stem}`);
    for (const width of widths) {
      assert.ok(existsSync(join("public", `images/optimized/responsive/${stem}-${width}.webp`)), `missing responsive image ${stem}-${width}`);
    }
  }
  assert.ok(existsSync("public/images/optimized/brandmark-96.webp"));
  assert.ok(existsSync("public/images/optimized/brandmark-320.webp"));
});