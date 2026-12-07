# Implementation plan — Red Apple production completion

Baseline: Vercel production commit `41580077bbf013e5c721a50cb351f016c224eb36`.
Working branch: `work/red-apple-preservation-20261208`.
Backup branch: `backup/device-checkpoint-20261208`.

## 1. Regression tests first
- [ ] Add tests for phone digit normalisation and last-10 matching (punctuation, +91 prefix, malformed input).
- [ ] Add tests for pickup lead handoff/idempotency using a mocked fetch; never create test customer rows in production CRM.
- [ ] Add source invariants for owner-approved address/hours/warranty and voice controls.
- [ ] Run tests to confirm the new regression cases fail against current behaviour.

## 2. Canonical business facts and SEO
- [ ] Update `SITE` address, map embed, review count, hours and warranty wording.
- [ ] Update active homepage, contact/service/legal content, AI knowledge and `llms.txt` from the canonical facts.
- [ ] Fix LocalBusiness schema type/address/hours; remove self-serving `AggregateRating`.
- [ ] Remove build-time-generated sitemap `lastModified` values.
- [ ] Preserve legacy `/repairs`, `/warranty` and `/privacy-policy` routes through a service directory or safe redirects.

## 3. Customer UI and AI voice
- [ ] Remove only the hero iPhone 17 3D canvas, reset control and hero-exclusive model allocation.
- [ ] Keep estimate, pickup, repair-lab and device teardown 3D visuals unchanged.
- [ ] Add optional speech-to-text input with language selection and manual review before send.
- [ ] Add click-to-read controls to AI responses; do not auto-play.
- [ ] Allow same-origin microphone permission only; keep reduced-motion and unsupported-browser fallbacks.

## 4. CRM and operational accuracy
- [ ] Fix the CRM tracker phone-normalisation regex and use a shared tested helper.
- [ ] Wire the dedicated pickup form to the existing CRM lead path with an idempotency reference and WhatsApp confirmation; preserve current quote lead capture.
- [ ] Remove static rider ETA and unverified live bench/technician availability claims; keep confirmed service times from the pricing source.
- [ ] Remove raw hashtags, preview-only toast control, Bing Places placeholder and `Loading models…` developer text.
- [ ] Correct privacy disclosures for active-session chat, Gemini image consent, CRM lead storage and browser speech recognition.

## 5. Quality gates
- [ ] Fix existing ESLint errors without broad unrelated cleanup.
- [ ] Run regression tests, `node --check public/final-site.js`, lint and local webpack build.
- [ ] Review the complete diff for accidental image/theme/route/data changes.
- [ ] Push a feature branch and create a Vercel preview from the verified production baseline.
- [ ] Smoke-test homepage, contact, service pages, estimate lead validation, pickup lead validation, CRM tracker validation, AI text chat, AI voice UI, robots, sitemap, JSON-LD and legacy redirects.
- [ ] Promote only the tested commit to production; verify health endpoint and domain aliases.

## 6. Owner-dependent external setup
- [ ] Connect Google account; inspect existing Search Console properties and Business Profile.
- [ ] Generate a Domain-property TXT token for `redmobilerepair.in`; add only that TXT record in Hostinger; verify and submit `/sitemap.xml`.
- [ ] Update Business Profile hours from 24 hours to 10 AM–12 AM after confirming the correct listing/account.
- [ ] Enable GA4, Meta Pixel and Bing UET only after the owner supplies/connects the exact account IDs and consent settings.

## Preservation checklist
- [ ] No customer, repair, invoice, warranty or CRM records deleted or migrated.
- [ ] No existing DNS nameserver or routing records changed.
- [ ] No photos, image paths, brand colours, fonts, sections or page order changed.
- [ ] No payment gateway or new paid AI provider added.
