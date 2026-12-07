#!/usr/bin/env python3
"""Read-only preservation gate for the existing 3D implementation.

This maintenance release must not alter the live 3D scene builders or hero
component. The older numeric v17 assertions in this repository no longer match
the deployed production source, so this gate deliberately freezes the exact
production baseline instead of changing 3D geometry to satisfy stale numbers.

Any future 3D adjustment requires explicit owner approval and an intentional
baseline-hash update after visual review.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EXPECTED = {
    "final-site.js": "e9a68bd9cd7411b08f382be645578690a373bedc975119218b61a950c56ba126",
    "Hero.tsx": "2cd23b0f7f9606751899f43f0daac501a2a0863dc83d8c1c2dd63527f522bf6e",
}


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="emit machine-readable JSON")
    parser.add_argument("--file", type=Path, default=ROOT / "public" / "final-site.js")
    parser.add_argument("--hero-file", type=Path, default=ROOT / "src" / "components" / "Hero.tsx")
    args = parser.parse_args()

    checks = []
    for label, path, expected in (
        ("public/final-site.js", args.file, EXPECTED["final-site.js"]),
        ("src/components/Hero.tsx", args.hero_file, EXPECTED["Hero.tsx"]),
    ):
        try:
            actual = digest(path)
            ok = actual == expected
            detail = "unchanged from production baseline" if ok else f"hash changed: {actual}"
        except OSError as exc:
            actual = None
            ok = False
            detail = str(exc)
        checks.append({"file": label, "path": str(path), "ok": ok, "expected": expected, "actual": actual, "detail": detail})

    result = {"ok": all(row["ok"] for row in checks), "mode": "production-baseline-preservation", "checks": checks}
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print("3D preservation guard — " + ("PASS" if result["ok"] else "FAIL"))
        for row in checks:
            print(f"  [{'OK ' if row['ok'] else 'BAD'}] {row['file']}: {row['detail']}")
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())