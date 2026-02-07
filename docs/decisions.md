# Architectural Decisions

## Decision: React + Vite over Next.js
- **Date:** 2026-02-07
- **Choice:** Pure client-side SPA with Vite
- **Alternatives:** Next.js, Astro, plain HTML/JS
- **Reasoning:** No server-side rendering needed (static dataset). Vite scaffold is ~5 files vs Next.js ~15. Fewer files = fewer tokens for AI agents to parse. No routing framework overhead. Codex handles pure React better than framework-specific patterns.

## Decision: Fuse.js for client-side fuzzy search
- **Date:** 2026-02-07
- **Choice:** Fuse.js loaded with full product dataset at app init
- **Alternatives:** Lunr.js, FlexSearch, server-side search
- **Reasoning:** 10KB library, well-documented, Codex knows it. Dataset is small enough (hundreds of products) to index in-memory. No backend needed. Sub-100ms search on full dataset.

## Decision: Static JSON from CSV instead of runtime fetch
- **Date:** 2026-02-07
- **Choice:** Pre-parse FDA CSV to JSON at build time via Node script
- **Alternatives:** Fetch CSV at runtime and parse with PapaParse, SQLite via sql.js
- **Reasoning:** Eliminates loading states for data, no CORS issues, works offline. Updating is just running the convert script when FDA publishes a new monthly CSV. JSON imports are tree-shakeable.

## Decision: Single smart search instead of simple + advanced
- **Date:** 2026-02-07
- **Choice:** One search bar with progressive filter reveal
- **Alternatives:** Keeping FDA's two-mode search (simple + advanced)
- **Reasoning:** Modern e-commerce pattern. Users start typing → get results → filters appear contextually. Eliminates the discovery problem with hidden advanced search. Power users get the same filtering capability, just surfaced differently.

## Decision: Framer Motion for animations
- **Date:** 2026-02-07
- **Choice:** Framer Motion over CSS animations or GSAP
- **Alternatives:** Pure CSS @keyframes, GSAP, React Spring
- **Reasoning:** Best React integration (motion.div API). Declarative animations that Codex can read/modify easily. Built-in AnimatePresence for mount/unmount animations. Reduced-motion support via useReducedMotion hook.

## Decision: Abstract purple blobs instead of character mascot
- **Date:** 2026-02-07
- **Choice:** Organic animated SVG shapes, no face/eyes
- **Alternatives:** Antibody character with expressions, lab-coat scientist mascot
- **Reasoning:** Professional enough for a clinical tool while adding warmth. No risk of feeling juvenile for pharmacist audience. Simpler to implement (SVG path morphing) than character illustration states. Aligns with modern design trends (Stripe, Linear, Arc).
