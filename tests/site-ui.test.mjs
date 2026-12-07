import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../src/lib/final-site-html.ts', import.meta.url), 'utf8');
const js = readFileSync(new URL('../public/final-site.js', import.meta.url), 'utf8');
const schema = readFileSync(new URL('../src/lib/seo/localSchema.ts', import.meta.url), 'utf8');
const sitemap = readFileSync(new URL('../src/app/sitemap.ts', import.meta.url), 'utf8');
const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
const pickupRoute = readFileSync(new URL('../src/app/api/pickup-booking/route.ts', import.meta.url), 'utf8');

test('hero iPhone canvas is removed while voice controls are present', () => {
  assert.doesNotMatch(html, /canvas-hero|btn-hero-reset/);
  assert.match(html, /ai-voice-button/);
  assert.match(js, /SpeechRecognition|webkitSpeechRecognition/);
  assert.match(js, /speechSynthesis/);
  assert.doesNotMatch(html, /Preview 10s AI Toast|Bing Places|Loading models…|Rider dispatch ETA|#PremiumMobileRepair/);
  assert.match(html, /id="pick-name"/);
  assert.match(html, /id="pick-phone"/);
  assert.match(js, /fetch\('\/api\/pickup-booking'/);
  assert.match(pickupRoute, /captureWebsiteLead/);
  assert.match(pickupRoute, /eventId: reference/);
  assert.match(pickupRoute, /crmPersisted/);
});

test('SEO schema and sitemap avoid self-serving ratings and fake build timestamps', () => {
  assert.doesNotMatch(schema, /MobilePhoneRepair|aggregateRating/i);
  assert.doesNotMatch(sitemap, /lastModified|new Date\(\)/);
});

test('AI-facing knowledge uses confirmed service facts without volatile review counts', () => {
  assert.match(llms, /motherboard repairs are excluded/i);
  assert.match(llms, /Vignesh Dresses/i);
  assert.match(llms, /free for eligible repairs above.*₹2,999/i);
  assert.doesNotMatch(llms, /1,107|1,103|reviews? from [0-9,]+/i);
  assert.doesNotMatch(html, /#PremiumMobileRepair/);
});