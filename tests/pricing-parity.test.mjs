import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const js = readFileSync(new URL('../public/final-site.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../src/lib/final-site-html.ts', import.meta.url), 'utf8');
const api = readFileSync(new URL('../src/app/api/pricing/route.ts', import.meta.url), 'utf8');

function parseObject(source, startText, endText) {
  const start = source.indexOf(startText);
  const end = source.indexOf(endText, start);
  assert.ok(start >= 0 && end > start, `could not find ${startText}`);
  const block = source.slice(start, end);
  const open = block.indexOf('{');
  const close = block.lastIndexOf('};');
  return vm.runInNewContext(`(${block.slice(open, close + 1)})`);
}

test('public front-glass list matches the approved GLASS_PRICE_ROWS catalogue', async () => {
  const { GLASS_PRICE_ROWS } = await import('../src/lib/glass-pricing.ts');
  const match = js.match(/const fullPrices\s*=\s*(\[[\s\S]*?\]);/);
  assert.ok(match, 'frontend glass price list exists');
  const frontend = vm.runInNewContext(match[1]);
  assert.equal(frontend.length, GLASS_PRICE_ROWS.length);
  const normalise = (value) => String(value).trim().toLowerCase();
  const a = new Map(frontend.map(([model, price]) => [normalise(model), Number(price)]));
  for (const row of GLASS_PRICE_ROWS) assert.equal(a.get(normalise(row.model)), Number(row.price), row.model);
});

test('estimate UI uses the shared public pricing endpoint and model-specific price mapping', () => {
  assert.match(js, /fetch\('\/api\/pricing'/);
  assert.match(js, /priceMatrix\?\.\[selectedModel\]/);
  assert.match(js, /glassPriceRows\.find/);
  assert.match(api, /PRICES/);
  assert.match(api, /TURNAROUND/);
  assert.match(api, /GLASS_PRICE_ROWS/);
});

test('generic estimate fallbacks match the approved matrix minima', () => {
  const source = readFileSync(new URL('../src/lib/pricing.ts', import.meta.url), 'utf8');
  const prices = parseObject(source, 'export const PRICES', '/** Turnaround per repair type');
  const min = (key) => Math.min(...Object.values(prices).map((row) => row[key]).filter(Boolean).flat());
  assert.equal(min('Front Display Replacement'), 1200);
  assert.equal(min('Back Glass Replacement'), 999);
  assert.equal(min('Battery Replacement'), 1200);
  assert.equal(min('Camera Repair'), 999);
  assert.equal(min('Charging Port / Flex'), 1450);
  assert.equal(min('Speaker / Mic / Haptics'), 1200);
  assert.match(html, /Front Display Replacement — From ₹1,200/);
  assert.match(html, /Back Glass Replacement \(TBK-958 Laser\) — From ₹999/);
  assert.match(html, /Battery Replacement — From ₹1,200/);
  assert.match(html, /Camera Repair — From ₹999/);
  assert.match(html, /Charging Port \/ Flex — From ₹1,450/);
  assert.match(html, /Speaker \/ Mic \/ Haptics — From ₹1,200/);
});
