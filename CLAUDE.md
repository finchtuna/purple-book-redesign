# Project Instructions

## Project Overview

A portfolio-piece redesign of the FDA's Purple Book database (purplebooksearch.fda.gov) — the authoritative source for FDA-licensed biological products including biosimilars and interchangeables. The current FDA site is functional but visually sterile and interaction-limited. This redesign preserves all critical data functionality while adding Duolingo-inspired personality: abstract animated purple blob shapes, playful micro-interactions, warm typography, and a modern single-smart-search interface that progressively reveals filters. Built with real FDA data (monthly CSV download parsed to static JSON). Target audience: specialty pharmacists, PBM reviewers, formulary analysts, and clinical researchers. **This is a demonstration/portfolio piece, not an official FDA product.**

## Tech Stack
- React 18 + Vite
- Tailwind CSS (utility-first, co-located styles — no separate CSS files)
- Fuse.js (client-side fuzzy search with type-ahead)
- Framer Motion (animations for purple blob mascots and micro-interactions)
- React Router v6 (client-side routing: search, detail, compare)
- Static JSON dataset derived from FDA Purple Book monthly CSV export
- ESLint + Prettier for linting/formatting

## Project Structure
```
purple-book-redesign/
├── CLAUDE.md              ← you are here
├── AGENTS.md              ← identical to CLAUDE.md (for Codex)
├── README.md
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── .prettierrc
├── .gitignore
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx           ← app entry point
│   ├── App.jsx             ← router + layout shell
│   ├── index.css           ← Tailwind base imports only
│   ├── data/
│   │   ├── products.json   ← parsed FDA CSV data (static asset)
│   │   └── parseCSV.js     ← one-time build script: CSV → JSON
│   ├── hooks/
│   │   ├── useSearch.js    ← Fuse.js search logic + state
│   │   └── useCompare.js   ← comparison basket state (max 4 products)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   ├── search/
│   │   │   ├── SearchBar.jsx        ← smart search with type-ahead dropdown
│   │   │   ├── SearchResults.jsx    ← grouped result cards
│   │   │   ├── FilterPanel.jsx      ← progressive filter chips/toggles
│   │   │   └── ResultCard.jsx       ← single product group card
│   │   ├── product/
│   │   │   ├── ProductDetail.jsx    ← full detail page for one product
│   │   │   ├── BiosimilarGroup.jsx  ← shows reference + all biosimilars
│   │   │   └── DosageIcons.jsx      ← visual dosage form indicators
│   │   ├── compare/
│   │   │   ├── CompareBar.jsx       ← sticky bottom bar showing selected items
│   │   │   └── CompareView.jsx      ← side-by-side comparison table
│   │   └── ui/
│   │       ├── PurpleBlob.jsx       ← animated abstract blob mascot
│   │       ├── Badge.jsx            ← reusable status badges (351a, 351k, interchangeable)
│   │       ├── Chip.jsx             ← filter chip component
│   │       ├── EmptyState.jsx       ← friendly empty/no-results with blob animation
│   │       ├── Tooltip.jsx          ← inline glossary tooltip (replaces separate page)
│   │       ├── ProductTypePipeline.jsx ← v1.1: 3-card educational explainer (Reference → Biosimilar → Interchangeable)
│   │       ├── InterchangeabilityIndicator.jsx ← v1.1: pharmacy substitution status indicator
│   │       └── GuideBanner.jsx      ← v1.1: dismissible search results guide (localStorage persisted)
│   └── utils/
│       ├── constants.js    ← license types, badge colors, filter options, educational content constants
│       └── formatters.js   ← date formatting, name normalization, getBadgeType() shared utility
├── docs/
│   ├── plan.md
│   ├── progress.md
│   ├── decisions.md
│   └── corrections.md
└── scripts/
    └── convert-csv.js      ← Node script to convert FDA CSV → products.json
```

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Lint: `npx eslint src/`
- Format: `npx prettier --write src/`
- Convert data: `node scripts/convert-csv.js`
- Always run lint + format after changes

## Code Style
- Functional components only (no class components)
- Named exports for components, default export for pages
- Props destructured in function signature
- Tailwind classes directly in JSX — no separate CSS files, no @apply
- Constants in src/utils/constants.js, never hardcoded in components
- Framer Motion animations: use `motion.div` with simple spring/tween, keep durations under 400ms
- 2-space indent, single quotes, trailing commas (Prettier defaults)

## Working Style
- Default to implementing changes rather than only suggesting
- If intent unclear, infer most useful action and proceed
- Investigate and read files BEFORE answering questions about code
- Only make changes directly requested or clearly necessary
- Don't add features, refactor, or "improve" beyond what was asked
- Don't add docstrings/comments to unchanged code
- Write general-purpose solutions, not test-passing hacks
- If task unreasonable or tests incorrect, say so rather than work around

## Design System

### Color Palette
- **Primary Purple:** #7C3AED (violet-600) — brand color, buttons, active states
- **Purple Light:** #EDE9FE (violet-100) — backgrounds, cards
- **Purple Dark:** #4C1D95 (violet-900) — text on light backgrounds
- **Accent Warm:** #F59E0B (amber-500) — highlights, interchangeable badges
- **Accent Green:** #10B981 (emerald-500) — biosimilar badges, success states
- **Background:** #FAFAF9 (warm gray) — not pure white
- **Text Primary:** #1C1917 (stone-900)
- **Text Secondary:** #78716C (stone-500)

### Typography
- Headings: Inter or system-ui, font-bold
- Body: Inter or system-ui, font-normal
- Monospace for BLA numbers: font-mono

### Personality Elements (Duolingo-inspired)
- **Purple blobs:** Abstract animated SVG shapes that appear on the homepage, empty states, loading states, and 404 page. They should feel alive — gentle floating/morphing animation with Framer Motion. NOT a character with eyes/face — abstract organic shapes in various purple tones.
- **Micro-interactions:** Search bar gently expands on focus. Result cards have subtle hover lift. Filter chips bounce slightly when toggled. Compare bar slides up with spring animation.
- **Tone of copy:** Friendly but not juvenile. "No results? Try a different search term." not "Oops! We couldn't find anything! 😢"
- **Empty states:** Feature a large purple blob with a subtle pulse animation and helpful guidance text.
- **Loading states:** Purple blob morphing animation instead of a spinner.

### Component Patterns
- **Badges:** Rounded-full pills with color coding:
  - Reference Product (351a): purple background
  - Biosimilar (351k): emerald/green background
  - Interchangeable: amber/gold background with subtle sparkle
- **Cards:** Rounded-xl, subtle shadow, white background, purple-100 left border accent
- **Tooltips:** Triggered on hover AND click (mobile-friendly), contain inline glossary definitions
- **Filters:** Horizontal chip bar that appears below search bar when results exist. Chips for: License Type, Dosage Form, Route, Marketing Status, Applicant

## Data Model

The static JSON (`src/data/products.json`) is an array of product objects derived from the FDA CSV. Each product object contains:

```json
{
  "bla_number": "761024",
  "proprietary_name": "MVASI",
  "proper_name": "bevacizumab-awwb",
  "core_name": "bevacizumab",
  "applicant": "Amgen Inc",
  "license_type": "351(k)",
  "is_reference_product": false,
  "is_biosimilar": true,
  "is_interchangeable": false,
  "reference_product_bla": "125085",
  "dosage_form": "injection, solution",
  "route": "intravenous",
  "strength": "25 mg/mL",
  "product_presentation": "Single-dose vial",
  "approval_date": "2017-09-14",
  "marketing_status": "Active",
  "exclusivity_expiration": null,
  "orphan_exclusivity": null,
  "pediatric_exclusivity": null,
  "center": "CDER",
  "supplement_number": null
}
```

### Key Data Relationships
- Products are grouped by `core_name` (e.g., all adalimumab products share core_name "adalimumab")
- Within a core_name group, exactly one product has `is_reference_product: true` — the 351(a) originator
- Biosimilars reference back via `reference_product_bla`
- `is_interchangeable` is the critical pharmacist distinction — only interchangeable biosimilars can be substituted at the pharmacy level without prescriber intervention (subject to state law)

## Scope Boundaries (v1)

### In scope
- Homepage with smart search bar and purple blob hero
- Type-ahead autocomplete search (fuzzy match on proprietary name, proper name, BLA number, core name)
- Search results page: grouped by core_name, with progressive filter chips
- Product detail page: full info card with biosimilar group listing
- Comparison view: side-by-side table for up to 4 products
- Mobile-responsive layout
- Inline glossary tooltips on regulatory terms
- Animated purple blobs on homepage, empty states, loading
- Disclaimer banner: "Portfolio demonstration — not an official FDA product"

### NOT in scope (v2+)
- Patent list section
- Monthly data downloads page
- Glossary as standalone page
- FAQ page
- User guide
- Search history / bookmarks
- Print-optimized views
- Backend / API / database
- User accounts / authentication
- Accessibility audit (do reasonable a11y but not WCAG AA certification)

## Key Specs
- Search must return results in < 100ms for the full dataset (Fuse.js handles this)
- Type-ahead dropdown shows top 8 matches
- Grouped results sort: reference product first, then biosimilars alphabetically, then interchangeables
- Comparison view limited to 4 products max
- All regulatory terms (351(a), 351(k), biosimilar, interchangeable, BLA, reference product) must have tooltip definitions
- Disclaimer banner persists on every page

## Session Start
When starting new session:
1. Read this file, docs/progress.md, and docs/corrections.md
2. Check git log for recent changes
3. Run `npm run dev` to verify state
4. Resume from where docs/progress.md indicates

## Current Focus
v1.1 educational features complete (Tasks 16–27). Pending Codex review pass.

## v1.1 Changes (Educational / Onboarding Features)

### What was added and why
The app assumed users already know what "reference product", "biosimilar", and "interchangeable" mean. For a portfolio piece viewed by hiring managers or non-clinical reviewers, this is a problem. v1.1 adds three educational features:

### 1. Homepage "What is the Purple Book?" section
- **Component:** `src/components/ui/ProductTypePipeline.jsx`
- 3 color-coded cards below the search bar explaining the product type pipeline:
  - Reference Product (violet) → Biosimilar (emerald) → Interchangeable (amber)
- Arrow connectors between cards (horizontal on desktop, vertical on mobile)
- Tooltips on subtitle text link to existing GLOSSARY definitions
- Staggered Framer Motion entrance animation
- **Integrated in:** `src/pages/Home.jsx`

### 2. Interchangeability indicator on product cards and detail pages
- **Component:** `src/components/ui/InterchangeabilityIndicator.jsx`
- For interchangeable products: green shield-check icon + "Pharmacy-level substitution eligible"
- For non-interchangeable biosimilars: muted info icon + "Prescriber decision required"
- For reference products: renders nothing
- Two sizes: `sm` (inline in search results) and `lg` (callout box on detail page)
- Tooltip on label text links to GLOSSARY
- **Integrated in:** `src/components/search/ResultCard.jsx` (ProductRow) and `src/pages/ProductDetail.jsx`

### 3. Dismissible guide banner on search results
- **Component:** `src/components/ui/GuideBanner.jsx`
- Explains badge colors and grouping logic to first-time users
- Dismissible with X button, persisted via `localStorage` key `pb-guide-dismissed`
- AnimatePresence for smooth collapse on dismiss
- **Integrated in:** `src/pages/SearchResults.jsx` (above FilterPanel)

### Code cleanup included
- Extracted `getBadgeType()` from 5 component files into `src/utils/formatters.js`
- Added `PRODUCT_TYPE_CARDS` and `INTERCHANGEABILITY_LABELS` constants to `src/utils/constants.js`

### Codex Review Checklist
```
1. Verify ProductTypePipeline renders 3 cards with arrow connectors, stacks
   vertically on 375px mobile, and all Tooltip terms resolve from GLOSSARY
2. Verify InterchangeabilityIndicator shows green shield + "Pharmacy-level
   substitution eligible" for is_interchangeable products, muted "Prescriber
   decision required" for non-interchangeable biosimilars, and returns null
   for reference products
3. Verify GuideBanner respects localStorage dismissal (set
   pb-guide-dismissed=true in devtools, reload, confirm banner stays hidden)
4. Confirm getBadgeType is imported from utils/formatters.js in all 5
   consuming files with no local duplicates remaining
5. Confirm all new constants (PRODUCT_TYPE_CARDS, INTERCHANGEABILITY_LABELS)
   are in constants.js with no hardcoded strings in components
6. Check mobile responsiveness at 375px for: Home pipeline, ResultCard
   indicator, ProductDetail callout, GuideBanner
7. Verify all animations use Framer Motion, none exceed 400ms
8. Run `npx eslint src/` and `npx prettier --check src/` — fix any issues
9. Spot-check 2 interchangeable + 2 non-interchangeable biosimilars for
   correct indicators
10. No unused imports, dead code, or console.logs in new/modified files
```
