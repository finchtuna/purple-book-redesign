# FDA Purple Book Quick-Check (Biosimilars & Interchangeability)

> **Live Interactive Demo:** [https://finchtuna.github.io/purple-book-redesign/](https://finchtuna.github.io/purple-book-redesign/) *(zero install — opens on desktop or mobile)*  
> **2-Minute Walkthrough (Cap):** `[Add Cap recording link here]`

## Problem & Clinical Context
When a pharmacist or prescriber needs to know whether a biologic has an FDA-approved **biosimilar**—and specifically whether it carries **Interchangeable** designation for pharmacy-level substitution—the official FDA Purple Book spreads presentations across thousands of flat rows. This tool consolidates 2,173 raw FDA biologic licensing rows into 832 canonical BLAs with instant search, Reference → Biosimilar/Interchangeable family linking, and side-by-side BLA comparison in a zero-build static web app.

## Guardrails & Flow
Every biologic designation and Reference ↔ Biosimilar link is derived deterministically from FDA BLA records and gated by a 3-layer regulatory verification script (`tests/verify_data.py`):

```text
FDA Purple Book Records (2,173 rows in data/products.json)
        │
        ▼
  scripts/build_data.py      ← Groups rows into 832 canonical BLAs & links reference families
        │
        ▼
  tests/verify_data.py       ← 3-layer FDA regulatory invariant & clinical spot-check gate
        │
        ▼
  index.html / app.js        ← Zero-dependency static UI (search, family view, 3-way compare)
```

- **Layer 1 — FDA Regulatory Invariants:** Rejects impossible states across all 2,173 records (no product can be both Reference and Biosimilar; every Interchangeable product must be a `351(k)` Biosimilar; every Reference product must be `351(a)`).
- **Layer 2 — Grouped BLA Integrity:** Verifies zero duplicate BLAs, complete presentation grouping, exact raw-record count reconciliation, and consistent license types.
- **Layer 3 — Clinical Spot-Checks & Bundle Lint:** Confirms canonical reference families (e.g., *Humira* / `adalimumab` with linked biosimilars and ≥10 interchangeable BLAs overall) and checks JS syntax via `node --check`.

## Inspect Before & After (`/sample_data`)
- **Raw FDA Input Excerpt:** [`sample_data/01_input_fda_humira_excerpt.json`](sample_data/01_input_fda_humira_excerpt.json) — Raw FDA Purple Book rows for *Humira* (BLA `125057`) plus sample *adalimumab* biosimilars & interchangeables.
- **Grouped Output:** [`sample_data/02_output_grouped_family.json`](sample_data/02_output_grouped_family.json) — Exact canonical BLA family output produced by `scripts/build_data.py`.
- **Verification & Guardrail Log:** [`sample_data/03_output_guardrail_verification.txt`](sample_data/03_output_guardrail_verification.txt) — Passing 3-layer regulatory audit plus a negative test catching an injected illegal `351(a)` interchangeable mutation.

## Run Locally or Refresh Data
- **Open directly:** Double-click `index.html` (no build or server needed) or run `python3 -m http.server 8765`.
- **Rebuild & verify:**
  ```bash
  python3 scripts/build_data.py && python3 tests/verify_data.py
  ```

*Disclaimer: Built from public FDA Purple Book biologic licensing data for educational and clinical reference purposes. Always confirm state substitution laws and the official [FDA Purple Book](https://purplebooksearch.fda.gov/).*
