#!/usr/bin/env python3
"""Group 2,173 FDA Purple Book product rows into canonical BLA entries for fast browser lookup."""

import json
import os
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_JSON = os.path.join(ROOT, "data", "products.json")
OUT_JS = os.path.join(ROOT, "data", "purple_book.js")


def build():
    rows = json.load(open(RAW_JSON, encoding="utf-8"))
    by_bla = defaultdict(list)
    for r in rows:
        bla = str(r.get("bla_number") or "").strip()
        if bla:
            by_bla[bla].append(r)

    # Track biosimilars & interchangeables per reference BLA
    biosim_by_ref = defaultdict(set)
    inter_by_ref = defaultdict(set)
    for bla, items in by_bla.items():
        if any(x.get("is_biosimilar") for x in items):
            ref = next((str(x.get("reference_product_bla") or "").strip() for x in items if x.get("reference_product_bla")), "")
            if ref:
                biosim_by_ref[ref].add(bla)
                if any(x.get("is_interchangeable") for x in items):
                    inter_by_ref[ref].add(bla)

    entries = []
    for bla, items in sorted(by_bla.items()):
        # Prefer an Active record as canonical summary when available
        canon = next((x for x in items if x.get("marketing_status") == "Active"), items[0])
        is_bio = any(x.get("is_biosimilar") for x in items)
        is_int = any(x.get("is_interchangeable") for x in items)
        is_ref = any(x.get("is_reference_product") for x in items)
        ref_bla = next((str(x.get("reference_product_bla") or "").strip() for x in items if x.get("reference_product_bla")), "")
        active_cnt = sum(1 for x in items if x.get("marketing_status") == "Active")

        # Unique presentations/strengths
        presentations = []
        seen = set()
        for x in items:
            key = (x.get("strength") or "", x.get("dosage_form") or "", x.get("product_presentation") or "", x.get("marketing_status") or "")
            if key not in seen:
                seen.add(key)
                presentations.append({
                    "s": key[0],
                    "f": key[1],
                    "p": key[2],
                    "st": key[3],
                    "int": bool(x.get("is_interchangeable")),
                })

        entries.append({
            "bla": bla,
            "brand": (canon.get("proprietary_name") or canon.get("proper_name") or "").strip(),
            "proper": (canon.get("proper_name") or "").strip(),
            "core": (canon.get("core_name") or "").strip(),
            "applicant": (canon.get("applicant") or "").strip(),
            "lic": (canon.get("license_type") or "").strip(),
            "type": "interchangeable" if is_int else ("biosimilar" if is_bio else "reference"),
            "refBla": ref_bla,
            "route": (canon.get("route") or "").strip(),
            "approval": (canon.get("approval_date") or "").strip(),
            "excl": (canon.get("exclusivity_expiration") or "").strip(),
            "status": "Active" if active_cnt > 0 else (canon.get("marketing_status") or ""),
            "bioCount": len(biosim_by_ref.get(bla, set())),
            "intCount": len(inter_by_ref.get(bla, set())),
            "pres": presentations,
        })

    # Sort: products with biosimilars/interchangeables first, then Active alphabetically
    entries.sort(key=lambda e: (0 if e["status"] == "Active" else 1, -e["intCount"], -e["bioCount"], e["brand"].lower()))

    payload = {
        "meta": {
            "totalRawRecords": len(rows),
            "totalBlas": len(entries),
            "activeBlas": sum(1 for e in entries if e["status"] == "Active"),
            "biosimilarBlas": sum(1 for e in entries if e["type"] in ("biosimilar", "interchangeable")),
            "interchangeableBlas": sum(1 for e in entries if e["type"] == "interchangeable"),
        },
        "products": entries,
    }

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("window.PURPLE_BOOK = ")
        json.dump(payload, f, separators=(",", ":"))
        f.write(";\n")

    print("Built Purple Book bundle:", payload["meta"])


if __name__ == "__main__":
    build()
