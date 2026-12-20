#!/usr/bin/env python3
"""3-layer verification suite for FDA Purple Book biosimilar & interchangeability data."""

import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_PATH = os.path.join(ROOT, "data", "products.json")
BUNDLE_JS = os.path.join(ROOT, "data", "purple_book.js")
VALID_TYPES = {"reference", "biosimilar", "interchangeable"}


def check_raw_invariants(rows):
    errors = []
    if len(rows) < 1000:
        errors.append(f"Unexpectedly small dataset: {len(rows)} rows")
    for i, r in enumerate(rows):
        bla = str(r.get("bla_number") or "").strip()
        if not bla:
            errors.append(f"Row {i}: missing bla_number")
        is_ref = bool(r.get("is_reference_product"))
        is_bio = bool(r.get("is_biosimilar"))
        is_int = bool(r.get("is_interchangeable"))
        lic = r.get("license_type")

        if is_ref and is_bio:
            errors.append(f"BLA {bla}: cannot be both reference and biosimilar")
        if is_int and not is_bio:
            errors.append(f"BLA {bla}: interchangeable must also be biosimilar")
        if is_bio and lic != "351(k)":
            errors.append(f"BLA {bla}: biosimilar must have 351(k) license, got {lic}")
        if is_ref and lic != "351(a)":
            errors.append(f"BLA {bla}: reference must have 351(a) license, got {lic}")
    return errors


def check_grouped_integrity(grouped, raw_count):
    errors = []
    meta = grouped.get("meta", {})
    products = grouped.get("products", [])
    if meta.get("totalRawRecords") != raw_count:
        errors.append(f"Raw count mismatch: meta={meta.get('totalRawRecords')} actual={raw_count}")
    if meta.get("totalBlas") != len(products):
        errors.append("totalBlas mismatch")

    seen = set()
    for p in products:
        if p["bla"] in seen:
            errors.append(f"Duplicate BLA: {p['bla']}")
        seen.add(p["bla"])
        if p["type"] not in VALID_TYPES:
            errors.append(f"Invalid type on BLA {p['bla']}: {p['type']}")
        if not p["brand"] and not p["proper"]:
            errors.append(f"Missing name on BLA {p['bla']}")
        if not p["pres"]:
            errors.append(f"No presentations on BLA {p['bla']}")
        if p["type"] in ("biosimilar", "interchangeable") and p["lic"] != "351(k)":
            errors.append(f"BLA {p['bla']}: grouped biosimilar not 351(k)")
    return errors


def check_spot_and_syntax(grouped):
    errors = []
    products = grouped["products"]
    humira = [p for p in products if p["brand"].lower() == "humira"]
    if not humira or humira[0]["bioCount"] < 5:
        errors.append(f"Expected Humira reference with >=5 biosimilars, got {humira[:1]}")
    inter = [p for p in products if p["type"] == "interchangeable"]
    if len(inter) < 10:
        errors.append(f"Expected >=10 interchangeable BLAs, got {len(inter)}")

    for fname in ("data/purple_book.js", "app.js"):
        fpath = os.path.join(ROOT, fname)
        if os.path.exists(fpath):
            res = subprocess.run(["node", "--check", fpath], capture_output=True, text=True)
            if res.returncode != 0:
                errors.append(f"JS syntax error in {fname}: {res.stderr.strip()}")
    return errors


def main():
    raw = json.load(open(RAW_PATH, encoding="utf-8"))
    js_txt = open(BUNDLE_JS, encoding="utf-8").read().strip()
    grouped = json.loads(js_txt.removeprefix("window.PURPLE_BOOK = ").rstrip(";"))

    e1 = check_raw_invariants(raw)
    e2 = check_grouped_integrity(grouped, len(raw))
    e3 = check_spot_and_syntax(grouped)

    print("=== Verifying FDA Purple Book Dataset ===")
    print(f"  Layer 1 (FDA Regulatory Invariants):  {'PASS' if not e1 else f'FAIL ({len(e1)})'}")
    print(f"  Layer 2 (Grouped BLA Integrity):      {'PASS' if not e2 else f'FAIL ({len(e2)})'}")
    print(f"  Layer 3 (Clinical Spot-Checks & JS):  {'PASS' if not e3 else f'FAIL ({len(e3)})'}")
    for err in (e1 + e2 + e3)[:15]:
        print("   !", err)
    return 0 if not (e1 or e2 or e3) else 1


if __name__ == "__main__":
    sys.exit(main())
