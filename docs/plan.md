# Purple Book Redesign — v1 Task Plan

## Task List (v1)

| # | Task | Depends On | Tests / Acceptance | Status |
|---|------|-----------|-------------------|--------|
| 1 | Project scaffold: Vite + React + Tailwind + Router + ESLint/Prettier | — | `npm run dev` starts, Tailwind classes render, routes navigate | ⬜ |
| 2 | CSV → JSON data pipeline: write `scripts/convert-csv.js` | — | Script reads FDA CSV, outputs valid `products.json` with all fields from data model | ⬜ |
| 3 | Data model validation: verify JSON structure, core_name grouping, reference-biosimilar relationships | 2 | Console script that counts: total products, unique core_names, reference products, biosimilars, interchangeables. Numbers should be plausible (hundreds of products, dozens of core names). | ⬜ |
| 4 | Design system foundation: Tailwind config (colors, fonts), PurpleBlob component, Badge, Chip, Tooltip, EmptyState | 1 | Each component renders in isolation. PurpleBlob animates. Badge shows 3 variants. Tooltip opens on click. | ⬜ |
| 5 | Layout shell: Header, Footer, Layout wrapper with disclaimer banner | 1, 4 | All routes render inside Layout. Disclaimer visible on every page. Header has navigation. | ⬜ |
| 6 | Search engine: `useSearch` hook with Fuse.js indexing `products.json` | 1, 2, 3 | Hook returns results for: exact BLA match, partial proprietary name, fuzzy proper name, core_name match. Results return in < 100ms. | ⬜ |
| 7 | SearchBar component with type-ahead dropdown | 4, 5, 6 | Typing shows top 8 autocomplete matches. Clicking match navigates to results. Enter key triggers full search. Dropdown closes on blur. Focus expands bar (animation). | ⬜ |
| 8 | Homepage: hero section with search bar, animated purple blobs, tagline | 5, 7 | Homepage renders with centered search, floating blobs, brand messaging. Mobile responsive. | ⬜ |
| 9 | SearchResults page: grouped by core_name, ResultCard component | 6, 7 | Searching "adalimumab" shows one group card with reference + all biosimilars. Cards show license type badges, dosage icons. Results sorted: reference first. | ⬜ |
| 10 | FilterPanel: progressive filter chips below search bar | 9 | Chips appear after search. Toggling "Biosimilar" filter shows only 351(k) products. Multiple filters combine with AND. Chip count badges show active filters. | ⬜ |
| 11 | ProductDetail page: full info for one product + BiosimilarGroup listing | 3, 5, 9 | Navigating to `/product/:bla` shows all product fields. If reference product, shows list of biosimilars below. If biosimilar, links back to reference. Tooltip on regulatory terms. | ⬜ |
| 12 | Comparison system: `useCompare` hook + CompareBar + CompareView | 4, 5, 9 | Can add up to 4 products from results. Sticky bottom bar shows count. Compare page shows side-by-side table with all key fields. Remove button per product. Empty state if no products selected. | ⬜ |
| 13 | Mobile responsive pass: all components work on 375px width | 8-12 | SearchBar full-width on mobile. ResultCards stack vertically. CompareView scrolls horizontally. FilterPanel wraps chips. Header collapses to hamburger. | ⬜ |
| 14 | Animation polish: blob morphing, card hover lifts, filter chip bounce, page transitions | 8-12 | All animations use Framer Motion. No animation exceeds 400ms. Reduced-motion media query disables animations. | ⬜ |
| 15 | Final QA: cross-browser check, data accuracy spot-check, build optimization | 1-14 | `npm run build` succeeds. No console errors. Lighthouse performance > 90. 5 random product lookups match FDA source data. | ⬜ |

## Session Guidance

### Recommended session grouping
- **Session 1:** Tasks 1-3 (scaffold + data pipeline — the foundation everything depends on)
- **Session 2:** Tasks 4-5 (design system + layout — visual foundation)
- **Session 3:** Tasks 6-8 (search engine + homepage — core interaction)
- **Session 4:** Tasks 9-10 (results + filters — the main workflow)
- **Session 5:** Tasks 11-12 (detail + comparison — complete the feature set)
- **Session 6:** Tasks 13-15 (polish + QA — ship quality)

### First prompt to Claude Code
```
Read CLAUDE.md, docs/plan.md, and docs/corrections.md. This is a new project.
Start with Task 1: set up the Vite + React + Tailwind + React Router + ESLint/Prettier scaffold.
Follow the project structure in CLAUDE.md exactly. Initialize with placeholder pages for
Home, Search Results, Product Detail, and Compare routes. Verify `npm run dev` works
and Tailwind renders. Then move to Task 2: create scripts/convert-csv.js.
I'll provide the FDA CSV file.
```

### Handing off to Codex for review
After Claude Code completes all tasks, hand the repo to Codex with this prompt:
```
Read AGENTS.md, docs/progress.md, and docs/corrections.md. This project was built by
Claude Code and needs review. For each file in src/:
1. Check for unused imports, dead code, and console.logs
2. Verify component props are documented with JSDoc or PropTypes
3. Confirm Tailwind classes are consistent with the design system in AGENTS.md
4. Check that all routes work and link correctly
5. Verify mobile responsiveness at 375px
6. Run `npx eslint src/` and `npx prettier --check src/` — fix any issues
7. Spot-check 3 products against the FDA CSV source data for accuracy
Report findings in docs/progress.md and fix anything broken.
```

## v2 Backlog (not for now)
- Patent list section
- Monthly data downloads page
- Standalone glossary page
- FAQ page
- User guide
- Search history / recent searches
- Print-optimized views
- Advanced export (filtered CSV/Excel)
- Accessibility audit to WCAG AA
