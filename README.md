# FDA Purple Book Quick-Check (Biosimilars & Interchangeability)

> **Try It Now (1 Click — No Install, No Login):** **[Open Live Web App](https://finchtuna.github.io/purple-book-redesign/)**

[![Preview of FDA Purple Book Quick-Check](preview.svg)](https://finchtuna.github.io/purple-book-redesign/)

## Problem & Clinical Context
Biologic medications (like *Humira*, *Lantus*, and *Prolia*) often have multiple FDA-approved **biosimilars**, and a subset carry the special **Interchangeable** designation—meaning a pharmacy can substitute them without waiting for a new doctor's order (subject to state law). Because the official FDA Purple Book spreads every dose and syringe across thousands of flat rows, this tool consolidates 2,173 FDA records into 832 clean products with instant family linking and side-by-side comparison.

## Try It in 30 Seconds (No Coding Needed)
1. Click **[Open Live Web App](https://finchtuna.github.io/purple-book-redesign/)**.
2. Notice the top products (like **Humira**) immediately show how many biosimilars and interchangeable options exist—or click the green **Interchangeable** pill to filter directly to pharmacy-substitutable biologics.
3. Click any product to see its entire biosimilar family and approved strengths, or click **+ Compare** on up to 3 products to compare them side by side.

## Guardrails & Flow
Every biosimilar and interchangeability badge is computed deterministically from official FDA Biologic License Application (BLA) data and verified by `tests/verify_data.py`:

```text
Official FDA Purple Book Data (2,173 rows in data/products.json)
        │
        ▼
  scripts/build_data.py      ← Consolidates rows into 832 canonical products & links families
        │
        ▼
  tests/verify_data.py       ← 3-layer FDA regulatory invariant & clinical spot-check gate
        │
        ▼
  index.html / app.js        ← Zero-install static web app (search, family view, 3-way compare)
```

- **Layer 1 — FDA Regulatory Rules:** Blocks impossible states across all 2,173 rows (a product cannot be both a Reference drug and a Biosimilar; every Interchangeable drug must be a `351(k)` Biosimilar; every Reference drug must be `351(a)`).
- **Layer 2 — Clean Grouping Check:** Ensures zero duplicate BLA numbers and verifies all 2,173 product presentations are accounted for.
- **Layer 3 — Clinical Spot Checks:** Confirms real reference families (like *Humira* / `adalimumab`) and validates JavaScript bundle integrity.

## Inspect Before & After (`/sample_data`)
- **Raw FDA Input Excerpt:** [`sample_data/01_input_fda_humira_excerpt.json`](sample_data/01_input_fda_humira_excerpt.json)
- **Grouped Family Output:** [`sample_data/02_output_grouped_family.json`](sample_data/02_output_grouped_family.json)
- **Automated Safety Check Log:** [`sample_data/03_output_guardrail_verification.txt`](sample_data/03_output_guardrail_verification.txt)

## Run Locally
- **Open directly:** Double-click `index.html` (no install or server required).
- **Rebuild & verify:** `python3 scripts/build_data.py && python3 tests/verify_data.py`

*Disclaimer: Built from public FDA Purple Book data for educational and clinical reference. Always confirm state substitution laws and the official [FDA Purple Book](https://purplebooksearch.fda.gov/).*
