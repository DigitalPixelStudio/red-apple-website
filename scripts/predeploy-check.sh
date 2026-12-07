#!/usr/bin/env bash
# DevOps-1 gift: pre-deploy gate. Exits non-zero if anything looks unhealthy.
set -euo pipefail
cd "$(dirname "$0")/.."
TMP_DIR="${TMPDIR:-$PWD/.predeploy-tmp}"
mkdir -p "$TMP_DIR"
LIVE_URL="${PREDEPLOY_BASE_URL:-https://www.redmobilerepair.in}"
echo "== predeploy $(date -u +%FT%TZ) =="
git describe --tags --always 2>/dev/null || true

echo "--- node syntax"; node --check public/final-site.js && echo PASS
echo "--- typescript"; npx tsc --noEmit && echo PASS
echo "--- build"; NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=4096 npm run build >"$TMP_DIR/predeploy-build.log" 2>&1 || true
grep -q "Compiled successfully" "$TMP_DIR/predeploy-build.log" && echo PASS || { tail -20 "$TMP_DIR/predeploy-build.log"; exit 1; }
test -f .next/BUILD_ID && echo "PASS: BUILD_ID present" || { echo "FAIL: BUILD_ID"; exit 1; }
echo "--- nap/seo audit [target: $LIVE_URL]"; node scripts/audit-nap-seo.mjs "$LIVE_URL" >"$TMP_DIR/nap.txt" 2>&1 || { cat "$TMP_DIR/nap.txt"; exit 1; }; echo PASS

# --- EMERGENCY NOINDEX MAINTENANCE OVERRIDE (noindex ONLY) -------------------
# ALLOW_NOINDEX_MAINTENANCE=1 is an emergency escape hatch for PLANNED maintenance.
# It bypasses ONLY the live noindex assertions:
#   - seo_strike_scanner.py check (i)  -> --skip-noindex
#   - verify_v8_live.py      X-Robots check -> --skip-noindex
#   - verify_v13_ssr.py      check (4) -> --skip-noindex
# and skips the redundant legacy verify_v8_live.py (its HTTP-200 coverage is
# retained by the ALWAYS-BLOCKING verify_v13_ssr.py gate below).
# NEVER skipped: every SEO strike check, every SSR check (200 / rating parity /
# banned strings / title pipes), the next.config.ts shield, and the v13 3D
# device-lock source gate. Do NOT use this to mask an accidental deindex; remove
# the env var before the next normal ship.
NOINDEX_SKIP_FLAGS=""
if [[ "${ALLOW_NOINDEX_MAINTENANCE:-0}" == "1" ]]; then
  echo ""
  echo "########################################################################"
  echo "# !!! EMERGENCY OVERRIDE: ALLOW_NOINDEX_MAINTENANCE=1                    #"
  echo "# !!! ONLY the live noindex assertion is bypassed.                        #"
  echo "# !!! ALL strike / SSR / 200 / source gates remain BLOCKING.              #"
  echo "# !!! Planned maintenance only — unset this var before the next ship.     #"
  echo "########################################################################"
  echo ""
  NOINDEX_SKIP_FLAGS="--skip-noindex"
fi

# --- noindex/strike gate (blocking) -----------------------------------------
# Runs against PREDEPLOY_BASE_URL when supplied (normally the Vercel preview);
# defaults to production for post-deploy verification. The same strict route,
# NAP, noindex and source gates apply before and after promotion.
echo "--- noindex/strike gate (blocking) [target: $LIVE_URL]"
python3 scripts/audit/seo_strike_scanner.py --base-url "$LIVE_URL" $NOINDEX_SKIP_FLAGS >"$TMP_DIR/seo-strike.txt" 2>&1 || {
  echo "FAIL: seo_strike_scanner.py (target noindex/strike regression)"
  tail -30 "$TMP_DIR/seo-strike.txt"
  exit 1
}
if [[ "${ALLOW_NOINDEX_MAINTENANCE:-0}" == "1" ]]; then
  echo "PASS (override): verify_v8_live.py skipped — noindex-only bypass; HTTP-200 enforced by v13 SSR gate"
else
  python3 scripts/audit/verify_v8_live.py --base-url "$LIVE_URL" $NOINDEX_SKIP_FLAGS >"$TMP_DIR/verify-v8-live.txt" 2>&1 || {
    echo "FAIL: verify_v8_live.py (target 200/noindex regression)"
    tail -20 "$TMP_DIR/verify-v8-live.txt"
    exit 1
  }
fi
echo "--- noindex/strike gate (blocking) --- PASS"

# --- v13 LIVE SSR/strike gate (blocking — NEVER skippable) -------------------
# Ten public routes, Googlebot UA: 200, rating parity, no banned legacy strings,
# no noindex (unless the noindex-only emergency override above is active), one
# <title> pipe. Strike/SSR assertions here are ALWAYS enforced.
echo "--- v13 SSR/strike gate (blocking) [live: $LIVE_URL]"
python3 scripts/audit/verify_v13_ssr.py --base-url "$LIVE_URL" $NOINDEX_SKIP_FLAGS >"$TMP_DIR/verify-v13-ssr.txt" 2>&1 || {
  echo "FAIL: verify_v13_ssr.py (target SSR/strike regression)"
  tail -30 "$TMP_DIR/verify-v13-ssr.txt"
  exit 1
}
echo "--- v13 SSR/strike gate --- PASS"

# --- v16 SMOOTHNESS / ZLE source gate (blocking — NEVER skippable) -----------
# Static, read-only guard for Faisu's zero-jitter baseline: no active
# transform/opacity keyframes on large full-width ambient elements, no
# filter/blur keyframes, no infinite animation on heading/ticker/cap/glass-band/
# tag, >=10 ZLE-V16 markers, and no orange-glass residue. Mobile motion untouched.
echo "--- v16 smoothness/ZLE source gate (blocking)"
python3 scripts/audit/smoothness_guard.py >"$TMP_DIR/smoothness.txt" 2>&1 || {
  echo "FAIL: smoothness_guard.py (ZLE-V16 smoothness regression)"
  tail -40 "$TMP_DIR/smoothness.txt"
  exit 1
}
echo "--- v16 smoothness/ZLE source gate --- PASS"

# --- 3D production-baseline preservation gate (blocking) ---------------------
# This maintenance release must not change the existing 3D scene builders or
# hero component. The legacy numeric v17 audit no longer matches deployed code;
# this read-only hash gate proves both protected source files remain unchanged.
echo "--- 3D production-baseline preservation gate (blocking)"
python3 scripts/audit/v13_lock_guard.py >"$TMP_DIR/v13-lock.txt" 2>&1 || {
  echo "FAIL: v13_lock_guard.py (protected 3D source changed from production baseline)"
  tail -40 "$TMP_DIR/v13-lock.txt"
  exit 1
}
echo "--- 3D production-baseline preservation gate --- PASS"

echo "ALL CHECKS PASSED — safe to deploy"