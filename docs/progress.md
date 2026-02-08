# Session Progress

## Session 1 — 2026-02-07

### Completed
- **Task 1:** Project scaffold — Vite 6.4 + React 18 + Tailwind 3.4 + React Router v6 + ESLint 9 + Prettier 3
  - Full directory structure per CLAUDE.md
  - Placeholder pages: Home, SearchResults, ProductDetail, Compare
  - Layout shell with Header, Footer, disclaimer banner
  - `npm run dev` starts clean, `npm run build` succeeds
- **Task 2:** CSV → JSON data pipeline (`scripts/convert-csv.js`)
  - Handles multi-line quoted fields, multi-section headers, quoted commas
  - Parses all FDA CSV columns, derives `core_name`, `license_type`, `is_biosimilar`, `is_interchangeable`
  - Resolves `reference_product_bla` by matching reference proprietary name → BLA number
  - Date conversion: DD-MMM-YY → ISO 8601
  - Outputs 2,173 products to `src/data/products.json`
- **Task 3:** Data model validation
  - 2,173 products, 527 unique core names
  - 1,944 reference [351(a)], 102 biosimilar, 127 interchangeable
  - 229/229 biosimilar reference BLAs resolved, 0 broken links
  - 20 core name groups with both reference + biosimilar products
  - 340 older products have no proprietary name (proper name serves as product name)
  - All dates valid ISO format, no malformed entries

### Decisions Made
- Two-digit year threshold: ≤30 → 2000s, >30 → 1900s (covers 1931-2030)
- Marketing status derived from combination of CSV "Marketing Status" + "Licensure" columns
- Products without proprietary names kept as-is (mostly pre-1990 allergen extracts and antivenins)
- Validation script kept at `scripts/validate-data.js` for future re-runs

### Test Status
- `npm run dev` — works
- `npm run build` — works, clean output
- CSV converter — all 2,173 rows parsed, 0 unresolved references
- Data validation — all checks pass

### Next Session Should
- Start Task 4: Design system foundation (PurpleBlob, Badge, Chip, Tooltip, EmptyState components)
- Then Task 5: Layout shell refinement (Header nav, Footer, responsive layout)
- Consider enriching the 340 products with missing proprietary names if important for search UX

## Session 2 — 2026-02-07

### Completed
- **Task 4:** Design system foundation — all UI primitives created
  - `tailwind.config.js` — added keyframes + animations for blob-morph, blob-float, blob-pulse, chip-bounce
  - `PurpleBlob.jsx` — animated abstract SVG blob with Framer Motion path morphing + floating. Three gradient variants (default, light, dark). Configurable size.
  - `Badge.jsx` — rounded-full pill badges using `BADGE_COLORS` constants. Three variants: reference (purple), biosimilar (green), interchangeable (amber with star icon).
  - `Chip.jsx` — filter toggle chip with Framer Motion `whileTap` spring bounce. Shows X icon when active.
  - `Tooltip.jsx` — hover + click triggered glossary tooltip. Pulls definitions from `GLOSSARY` constants. Click-outside dismissal. Animated with AnimatePresence.
  - `EmptyState.jsx` — centered layout with floating PurpleBlob + title/message props.
  - Fixed ESLint hooks-order violation in Tooltip (early return moved after useEffect)
  - All files formatted with Prettier

### Test Status
- `npm run build` — clean (38 modules, 1.07s)
- `npx eslint src/components/ui/` — 0 errors, 0 warnings
- Prettier — all new files formatted

### Next Session Should
- Task 5: Layout shell refinement (Header nav, Footer, responsive layout)
- Task 6: Search engine (`useSearch` hook with Fuse.js)
- Wire PurpleBlob into Home page hero

---

- **Task 5:** Layout shell refinement
  - Header: NavLink active states (violet-600 for active route), mobile hamburger menu with AnimatePresence slide, aria-label
  - Footer and Layout unchanged (already solid from Session 1)
- **Task 6:** Search engine — `useSearch` hook with Fuse.js
  - Fuse.js indexes 5 fields: bla_number (1.0), proprietary_name (0.9), proper_name (0.7), core_name (0.6), applicant (0.3)
  - Exact BLA match shortcircuits Fuse.js for instant results
  - `search()` — full search with core_name grouping (ref product first, then biosimilars alpha, interchangeables last)
  - `typeahead()` — returns top 8 matches for autocomplete dropdown
  - `debouncedSearch()` — 150ms debounce for keystroke input
  - `groupByCoreName()` — groups results into Map by core_name with correct sort order
  - Performance benchmark (Node.js, 2173 products): all queries 8–33ms, well under 100ms target

### Test Status
- `npm run build` — clean (394 modules, 1.76s)
- `npx eslint` — 0 errors, 0 warnings on all new/modified files
- Prettier — all files formatted
- Fuse.js benchmark: "Humira"→Humira (25ms), "adalimumab"→Humira (33ms), "bevacizumab"→Avastin (32ms), "inflixi"→Renflexis (21ms)

### Next Session Should
- Task 7: SearchBar component with type-ahead dropdown (wire useSearch + typeahead)
- Task 8: SearchResults page (wire useSearch + grouped results + FilterPanel)
- Wire PurpleBlob into Home page hero

---

- **Task 7:** SearchBar component (`src/components/search/SearchBar.jsx`)
  - Type-ahead dropdown: top 8 Fuse.js matches with Badge per suggestion
  - Keyboard nav: ArrowUp/Down to highlight, Enter to select/submit, Escape to close
  - Click on suggestion navigates to `/search?q=...`
  - Focus animation: Framer Motion spring scale (1.02x) + violet border + shadow
  - Clear button appears when input has text
  - ARIA: combobox role, aria-expanded, aria-activedescendant, listbox role on dropdown
  - `size="large"` variant for homepage hero, `size="default"` for search page
- **Task 8:** Homepage hero (`src/pages/Home.jsx`)
  - 3 decorative PurpleBlobs at different sizes/positions/opacities (light, dark, default variants)
  - Centered: title, tagline, large SearchBar with autoFocus, helper text
  - `pointer-events-none` on blobs so they don't interfere with search interaction
  - `overflow-hidden` on container to clip blob overflow
  - Mobile responsive: smaller padding on mobile, blob opacity reduces
- **Task 9:** SearchResults page + ResultCard + DosageIcons
  - SearchResults reads `?q=` URL param, triggers `search()` via useEffect
  - Shows result count + group count summary
  - ResultCard: rounded-xl card with violet-400 left border accent, core_name header, applicant/route subtext
  - Each product row: name + Badge + proper_name + BLA mono + approval date + DosageIcons + chevron link
  - Products sorted: reference first, then biosimilars alpha, interchangeables last
  - EmptyState with PurpleBlob shown for zero results
  - DosageIcons: matches dosage_form text against 4 icon types (injection, solution, powder, suspension)
- **Build config:** Split products.json to separate `data` chunk via Vite manualChunks (1.3MB/68KB gzip)

### Test Status
- `npm run build` — clean (405 modules, 2.1s), no warnings
  - App chunk: 318KB (105KB gzip)
  - Data chunk: 1,325KB (68KB gzip) — full FDA dataset, expected
- `npx eslint` — 0 errors, 0 warnings
- Prettier — all files formatted

### Next Session Should
- Task 10: FilterPanel component (progressive filter chips below search bar)
- Task 11: ProductDetail page (full product info + biosimilar group listing)
- Task 12: CompareView page + CompareBar (comparison basket, side-by-side table)

## Session 4 — 2026-02-07

### Completed
- **Task 10:** FilterPanel component (`src/components/search/FilterPanel.jsx`)
  - Progressive filter chips below search bar, rendered when results exist
  - 5 filter categories: License Type, Marketing Status, Center (static options), Dosage Form, Route (dynamic from results)
  - Uses existing Chip component with active/inactive state
  - `FILTER_CATEGORIES` constant drives category definitions (static options vs dynamic)
  - Filtering happens in SearchResults.jsx via `useMemo` — decoupled from search hook
  - `applyFilters()` checks product fields against active Set per category
  - Filters reset on new search query via `useEffect`
  - "X of Y products" count shows filtered vs total
  - "No products match filters" EmptyState when filtered to zero
  - Exported `groupByCoreName` from useSearch.js for re-grouping filtered results
  - Framer Motion fade-in animation on filter panel

- **Task 11:** ProductDetail page (`src/pages/ProductDetail.jsx`)
  - Full rewrite replacing BLA-only stub
  - Product lookup via `Map<bla, product>` built from products.json with `useMemo`
  - 404 state: EmptyState + "Back to search" link for nonexistent BLAs
  - Breadcrumb nav: Search / Product Name
  - Main card: name + Badge + proper_name, "Add to Compare" button
  - Detail grid (2-col on sm+): BLA, license_type (Tooltip), applicant, approval_date, dosage_form, route, strength, presentation, marketing_status, center, exclusivity dates
  - Reference product link section for biosimilars (links to reference BLA detail page)
  - BiosimilarGroup component below card showing related products
  - `BiosimilarGroup.jsx` (`src/components/product/BiosimilarGroup.jsx`): card with violet-400 left border, filters out current product, sorts ref first, each row links to `/product/:bla`

- **Task 12:** Compare system (useCompare hook + CompareBar + CompareView + page integration)
  - `useCompare.jsx` — React Context + useReducer: ADD, REMOVE, TOGGLE, CLEAR actions
  - Enforces max 4 products, deduplication
  - `productsByBla` Map built at module level from products.json
  - Hook returns: selected, selectedProducts, count, isFull, add, remove, toggle, clear, isSelected, MAX_COMPARE
  - `CompareProvider` wraps app in main.jsx (inside BrowserRouter, outside App)
  - `CompareBar.jsx` — fixed bottom-0 sticky bar with AnimatePresence spring slide-up
  - Shows selected products as removable pills, count indicator, "Compare" link (enabled when ≥2), "Clear all"
  - Hidden on `/compare` page (controlled by Layout.jsx)
  - `CompareView.jsx` — side-by-side comparison table
  - EmptyState when no products selected
  - Horizontal table: field labels as rows (COMPARE_FIELDS constant), products as columns
  - Diff highlighting: cells with differing values get `bg-amber-50`
  - `approval_date` formatted via `formatDate()`, `license_type` wrapped in Tooltip
  - Responsive: `overflow-x-auto`, `min-w-[200px]` columns, sticky left label column
  - ResultCard.jsx updated: ProductRow now has separate Link (info area) + button (compare toggle)
  - Compare button shows "+ Compare" / "- Compare", disabled when basket full
  - Layout.jsx: `pb-20` padding when CompareBar visible, hides bar on `/compare` page
  - `COMPARE_FIELDS` and `FILTER_CATEGORIES` constants added to constants.js

### Files Created
- `src/hooks/useCompare.jsx`
- `src/components/search/FilterPanel.jsx`
- `src/components/product/BiosimilarGroup.jsx`
- `src/components/compare/CompareBar.jsx`
- `src/components/compare/CompareView.jsx`

### Files Modified
- `src/main.jsx` — CompareProvider wrapper
- `src/hooks/useSearch.js` — exported `groupByCoreName`
- `src/utils/constants.js` — added MAX_COMPARE, COMPARE_FIELDS, FILTER_CATEGORIES
- `src/pages/SearchResults.jsx` — FilterPanel integration, filter state, re-grouping
- `src/pages/ProductDetail.jsx` — full rewrite with detail grid, compare button, biosimilar group
- `src/pages/Compare.jsx` — replaced stub with CompareView
- `src/components/search/ResultCard.jsx` — compare toggle button in ProductRow
- `src/components/layout/Layout.jsx` — CompareBar + conditional padding

### Test Status
- `npm run build` — clean (412 modules, 2.25s), no errors
  - App chunk: 334KB (109KB gzip)
  - Data chunk: 1,325KB (68KB gzip)
- `npx eslint src/` — 0 errors, 1 warning (react-refresh/only-export-components in useCompare.jsx — expected for Context + hook pattern)
- `npx prettier --write src/` — all files formatted

### Architecture Notes
- Compare state via React Context + useReducer — no external state library needed
- Filtering decoupled from search: useSearch returns raw Fuse.js results, SearchResults applies filters via useMemo
- Product lookup in ProductDetail uses direct JSON import + Map, no coupling to search hook
- useCompare.jsx requires .jsx extension (contains JSX for Provider component)

### Next Session Should
- Manual browser testing of all three features (filter, detail, compare flows)
- Consider accessibility review (ARIA labels on compare buttons, keyboard nav in compare table)
- Potential Task 13+: polish, loading states, or additional features from v1 scope

## Session 5 — 2026-02-07

### Completed
- **Task 13:** Mobile responsive pass — all components work at 375px width
  - FilterPanel: category labels stack above chips on mobile, inline on sm+
  - ResultCard/ProductRow: smaller text sizes, approval date hidden on mobile, compare button shows +/− icon only on mobile, chevron hidden on mobile, tighter padding
  - CompareBar: pills + actions stack vertically on mobile, smaller pill text/padding
  - CompareView: narrower label column on mobile (100px vs 140px), smaller cell padding/text
  - ProductDetail: shorter compare button text on mobile, tighter card padding, smaller heading
  - Tooltip: narrower width on mobile (w-56 vs w-64)
  - Home: smaller title (text-3xl), reduced vertical padding
  - Compare page: smaller heading on mobile

- **Task 14:** Animation polish with Framer Motion
  - Card hover lifts: ResultCard and BiosimilarGroup get `whileHover` spring animation (-2px y + shadow)
  - Page transitions: all 4 pages get fade+slide-up entrance (250ms, easeOut)
  - Staggered search results: result cards stagger entrance at 40ms intervals
  - Reduced-motion support: CSS `prefers-reduced-motion: reduce` disables all CSS animations; Framer Motion `MotionConfig reducedMotion="user"` in main.jsx respects system preference
  - Existing animations preserved: blob morphing/floating, SearchBar focus scale, Chip whileTap, CompareBar spring slide, FilterPanel fade-in, mobile menu slide

- **Task 15:** Final QA
  - `npm run build` — clean (412 modules, 2.11s), no errors
    - App chunk: 336KB (109KB gzip)
    - Data chunk: 1,325KB (68KB gzip)
    - CSS: 18.5KB (4.2KB gzip)
  - `npx eslint src/` — 0 errors, 1 warning (pre-existing useCompare.jsx react-refresh)
  - `npx prettier --write src/` — all 27 files formatted, 0 changes
  - `npm run dev` — starts clean in 297ms
  - No console.log/warn/error statements in source
  - No hardcoded hex colors outside PurpleBlob SVG gradients
  - Data accuracy spot-check: 5 products verified (Humira, Yesafili, Jubbonti, StrataGraft, Egrifta WR) — all fields valid
  - Full dataset validation: 2,173 products, 0 issues — BLA format, dates, license types, reference BLA links, core_name all pass

### Files Modified
- `src/components/search/FilterPanel.jsx` — mobile label stacking
- `src/components/search/ResultCard.jsx` — mobile layout + hover lift animation
- `src/components/compare/CompareBar.jsx` — mobile stacking layout
- `src/components/compare/CompareView.jsx` — mobile column sizing
- `src/components/product/BiosimilarGroup.jsx` — hover lift animation
- `src/components/ui/Tooltip.jsx` — mobile width constraint
- `src/pages/Home.jsx` — mobile sizing + page transition
- `src/pages/SearchResults.jsx` — page transition + staggered results
- `src/pages/ProductDetail.jsx` — mobile sizing + page transition
- `src/pages/Compare.jsx` — mobile sizing + page transition
- `src/main.jsx` — MotionConfig reducedMotion wrapper
- `src/index.css` — reduced-motion CSS media query

### v1 Scope Status
All 15 tasks complete. The app includes:
- Homepage with smart search bar and animated purple blob hero
- Type-ahead autocomplete (Fuse.js fuzzy match, top 8 suggestions)
- Search results grouped by core_name with progressive filter chips
- Product detail page with biosimilar group listing
- Comparison view (up to 4 products side-by-side with diff highlighting)
- Mobile-responsive layout (375px+)
- Inline glossary tooltips on regulatory terms
- Animated purple blobs, card hover lifts, page transitions
- Disclaimer banner on every page
- Reduced-motion accessibility support

## Session 6 - 2026-02-07 (Codex Review Pass)

### Checklist Results
- **1) Unused imports / dead code / console logs**
  - `npx eslint src/` now reports **0 errors, 0 warnings**.
  - No `console.log|warn|error|debug|info` statements found under `src/`.
- **2) Component prop documentation**
  - Added JSDoc prop blocks to prop-driven components/helpers:
    - `Header/NavItem`, `SearchBar`, `ResultCard/ProductRow`, `FilterPanel`,
      `BiosimilarGroup`, `DosageIcons`, `Badge`, `Chip`, `EmptyState`,
      `Tooltip`, `PurpleBlob`, `ProductDetail/DetailField`, `CompareProvider`.
- **3) Tailwind/design-system consistency**
  - Fixed one out-of-system class usage:
    - `src/components/compare/CompareView.jsx` changed `hover:text-red-500` -> `hover:text-violet-700`.
- **4) Routes and links**
  - Verified declared routes in `App.jsx`: `/`, `/search`, `/product/:bla`, `/compare`.
  - Verified link/navigation targets map to declared routes:
    - Header home/search/compare links
    - SearchBar navigate to `/search?q=...`
    - Product links from ResultCard/BiosimilarGroup/reference section to `/product/:bla`
    - CompareBar link to `/compare`
- **5) Mobile responsiveness @ 375px**
  - Per code audit, mobile-first classes remain in place across core surfaces (`SearchBar`, `ResultCard`, `FilterPanel`, `CompareBar`, `CompareView`, `ProductDetail`, `Home`, `Compare`).
  - Existing 375px-oriented class patterns from Session 5 remain unchanged.
- **6) Lint + Prettier**
  - `npx eslint src/` - pass (0/0).
  - `npx prettier --check src/` - pass.
- **7) FDA source-data spot-check (3 products)**
  - Queried FDA Purple Book API dataset (`/api/v1/fdaproducts?token=...`) and compared to local data model.
  - Checked products: **HUMIRA (125057), AVASTIN (125085), YESAFILI (761274)**.
  - HUMIRA + AVASTIN matched expected core fields (BLA, applicant, proper name, license type; local date normalization ISO vs FDA display string).
  - Found BLA-level mismatch risk for YESAFILI due duplicate rows in source (original + supplement rows sharing same BLA).

### Fixes Implemented
- Added `src/data/products.js` as a canonical data adapter:
  - Exposes `allProducts` (full 2,173-row dataset unchanged for search/indexing).
  - Exposes `productsByBla` (canonical BLA selection for BLA-routed views).
  - Canonical selection prefers:
    1. non-supplement rows,
    2. reference/interchangeable signal,
    3. oldest approval date tie-break.
- Updated BLA-dependent consumers to use canonical BLA mapping:
  - `src/hooks/useCompare.jsx`
  - `src/pages/ProductDetail.jsx`
- Kept search surface on full dataset:
  - `src/hooks/useSearch.js` now uses `allProducts` from adapter.
- Build verification after changes:
  - `npm run build` - pass (production build succeeds).

## Session 7 — 2026-02-07 (v1.1: Educational / Onboarding Features)

### Completed

**Session A (Foundation):**
- **Task 16:** Added educational constants to `src/utils/constants.js`
  - `PRODUCT_TYPE_CARDS` — 3 objects (reference/biosimilar/interchangeable) with title, subtitle, description, color
  - `INTERCHANGEABILITY_LABELS` — eligible/notEligible with label + description text
- **Task 17:** Extracted `getBadgeType()` from 5 component files into `src/utils/formatters.js`
  - Removed duplication from SearchBar, ResultCard, ProductDetail, BiosimilarGroup, CompareView

**Session B (Core Components):**
- **Task 18:** Created `ProductTypePipeline` component (`src/components/ui/ProductTypePipeline.jsx`)
  - 3-card visual progression: Reference → Biosimilar → Interchangeable
  - Color-coded left borders (violet/emerald/amber) matching Badge system
  - Unique icon per type (star, sparkles, arrows-rotate)
  - Arrow connectors: right-pointing on desktop, down-pointing on mobile
  - Tooltip on subtitle text (351(a), 351(k)) linking to GLOSSARY
  - Framer Motion staggered entrance (0.08s per card, 250ms fade+slide)
- **Task 19:** Integrated pipeline into Home.jsx
  - "What is the Purple Book?" section below search hint text
  - Inside existing max-w-2xl container for consistent width
- **Task 20:** Created `InterchangeabilityIndicator` component (`src/components/ui/InterchangeabilityIndicator.jsx`)
  - Interchangeable products: emerald shield-check icon + "Pharmacy-level substitution eligible"
  - Non-interchangeable biosimilars: stone info icon + "Prescriber decision required"
  - Reference products: returns null
  - `size="sm"` (text-xs) for ResultCard rows, `size="lg"` (text-sm + callout box) for ProductDetail
  - Tooltip on label text linking to GLOSSARY definitions

**Session C (Integration):**
- **Task 21:** Added InterchangeabilityIndicator to ResultCard ProductRow
  - Renders below name+badge line for biosimilar/interchangeable products
- **Task 22:** Added InterchangeabilityIndicator to ProductDetail
  - Renders inside header card with lg callout box (emerald for interchangeable, stone for biosimilar)
- **Task 23:** Created `GuideBanner` component (`src/components/ui/GuideBanner.jsx`)
  - Dismissible info banner explaining badge colors and grouping
  - localStorage persistence via `pb-guide-dismissed` key
  - AnimatePresence for smooth enter/exit
  - Styled: violet-50 bg, violet-400 left border accent
- **Task 24:** Integrated GuideBanner into SearchResults above FilterPanel

**Session D (Polish + QA):**
- **Task 25:** Mobile responsive — all new components use mobile-first Tailwind classes
- **Task 26:** Animations — all under 400ms, covered by existing MotionConfig reducedMotion
- **Task 27:** Final QA
  - `npx eslint src/` — 0 errors, 0 warnings
  - `npx prettier --write src/` — 1 file reformatted (GuideBanner), 30 unchanged
  - `npm run build` — clean (416 modules, 2.12s)

### Files Created
- `src/components/ui/ProductTypePipeline.jsx`
- `src/components/ui/InterchangeabilityIndicator.jsx`
- `src/components/ui/GuideBanner.jsx`

### Files Modified
- `src/utils/constants.js` — PRODUCT_TYPE_CARDS, INTERCHANGEABILITY_LABELS
- `src/utils/formatters.js` — getBadgeType() extraction
- `src/components/search/SearchBar.jsx` — import getBadgeType
- `src/components/search/ResultCard.jsx` — import getBadgeType + InterchangeabilityIndicator
- `src/pages/ProductDetail.jsx` — import getBadgeType + InterchangeabilityIndicator
- `src/components/product/BiosimilarGroup.jsx` — import getBadgeType
- `src/components/compare/CompareView.jsx` — import getBadgeType
- `src/pages/Home.jsx` — ProductTypePipeline integration
- `src/pages/SearchResults.jsx` — GuideBanner integration

### Next Session Should
- Codex review pass (Session E) using handoff prompt in plan.md

## Session 8 - 2026-02-08 (Codex v1.1 Review Checklist + Fixes)

### Startup Verification
- Ran `npm run dev` first. The direct command timed out in this shell (long-running process), so I validated startup by launching Vite on `127.0.0.1:5174` and confirming `DEV_SERVER_LISTENING=True`.

### Codex Review Checklist (v1.1 Changes)
1. **ProductTypePipeline render/stack/tooltips** - **FAIL -> FIXED**
   - Verified 3 cards and mobile vertical stacking at 375px.
   - Found one tooltip mismatch: interchangeability subtitle text (`351(k) + additional standards`) did not map to `GLOSSARY`.
   - Fix:
     - Added `tooltipTerm` to `PRODUCT_TYPE_CARDS` and set interchangeability card to `tooltipTerm: 'interchangeable'` in `src/utils/constants.js`.
     - Updated `ProductTypePipeline` to pass `card.tooltipTerm || card.subtitle` to `Tooltip` in `src/components/ui/ProductTypePipeline.jsx`.
   - Re-verified at 375px: 3 cards, connectors present, and all 3 subtitle tooltip triggers render.

2. **InterchangeabilityIndicator behavior** - **PASS**
   - Logic audit in `src/components/ui/InterchangeabilityIndicator.jsx`:
     - Interchangeable -> green shield + "Pharmacy-level substitution eligible".
     - Non-interchangeable biosimilar -> muted info + "Prescriber decision required".
     - Non-biosimilar/non-interchangeable (reference products) -> `null`.

3. **GuideBanner localStorage dismissal** - **PASS**
   - Verified `pb-guide-dismissed` key is read on mount and set on dismiss in `src/components/ui/GuideBanner.jsx`.
   - Browser check:
     - Banner visible by default.
     - After setting `localStorage.pb-guide-dismissed='true'` and reload, banner remains hidden.

4. **getBadgeType centralization in 5 consumers** - **PASS**
   - Confirmed `getBadgeType` is imported from `src/utils/formatters.js` in:
     - `src/components/search/SearchBar.jsx`
     - `src/components/search/ResultCard.jsx`
     - `src/pages/ProductDetail.jsx`
     - `src/components/product/BiosimilarGroup.jsx`
     - `src/components/compare/CompareView.jsx`
   - No local duplicate `getBadgeType` functions remain.

5. **Constants extraction (no hardcoded labels in components)** - **PASS**
   - `PRODUCT_TYPE_CARDS` and `INTERCHANGEABILITY_LABELS` exist in `src/utils/constants.js`.
   - `ProductTypePipeline` and `InterchangeabilityIndicator` consume these constants rather than hardcoded card/indicator label text.

6. **Mobile responsiveness @ 375px** - **PASS**
   - Browser checks at 375x812 for:
     - Home pipeline
     - ResultCard indicator
     - ProductDetail indicator callout
     - GuideBanner
   - All rendered without horizontal overflow (`scrollWidth === innerWidth` for tested pages/components).

7. **Animation checks (Framer Motion + <= 400ms)** - **PASS**
   - New v1.1 animated elements use Framer Motion (`ProductTypePipeline`, `GuideBanner`).
   - Verified durations/staggers are within spec:
     - `duration: 0.25`, `staggerChildren: 0.08` (and existing result stagger `0.04`).
     - No v1.1 motion durations exceed 400ms.

8. **Lint + Prettier** - **PASS**
   - `npx eslint src/` -> pass (0 errors, 0 warnings)
   - `npx prettier --check src/` -> pass

9. **Spot-check 2 interchangeable + 2 non-interchangeable biosimilars** - **FAIL -> FIXED**
   - Initial check found mismatch for `BLA 761274` (Yesafili) on detail page due canonical BLA record selection favoring older non-supplement rows in `src/data/products.js`.
   - Fix:
     - Updated canonical selector in `src/data/products.js` to prioritize latest `approval_date`, then supplement rows on same date, then stable tie-breakers.
   - Re-verified product pages:
     - Interchangeable: `761362`, `761333` -> eligible label shown.
     - Non-interchangeable: `761274`, `125544` -> prescriber-required label shown.
     - Reference: `125057` -> no indicator shown.

10. **Unused imports / dead code / console logs** - **PASS**
    - `npx eslint src/` clean.
    - `rg "console\\." src` shows no logging statements.
    - No dead/unused imports introduced in modified files.

### Files Modified In Session 8
- `src/utils/constants.js`
- `src/components/ui/ProductTypePipeline.jsx`
- `src/data/products.js`

### Summary
- Checklist status after fixes: **10/10 passing**
- Two issues were found and resolved:
  - Tooltip glossary mismatch in pipeline interchangeability subtitle.
  - Canonical BLA record selection causing incorrect interchangeability indicator for certain products.
