# 💜 Purple Book Redesign

A modern, playful redesign of the [FDA Purple Book](https://purplebooksearch.fda.gov) — the authoritative database of FDA-licensed biological products, biosimilars, and interchangeables.

> **Disclaimer:** This is a portfolio demonstration project. It is not affiliated with, endorsed by, or an official product of the U.S. Food and Drug Administration.

## What is the Purple Book?

The Purple Book is the biologics equivalent of the Orange Book. It answers a critical question for specialty pharmacists, PBM reviewers, and formulary committees: *"Does this reference biologic have any FDA-licensed biosimilar or interchangeable alternatives?"*

## What's Different About This Redesign?

- **Single smart search** with progressive filter reveal (replaces separate simple/advanced modes)
- **Side-by-side comparison** of up to 4 products (entirely missing from FDA version)
- **Inline glossary tooltips** on regulatory terms (replaces separate glossary page)
- **Duolingo-inspired personality** with abstract purple blob animations
- **Mobile-first responsive** design
- **Real FDA data** from the Purple Book monthly CSV export

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Fuse.js (fuzzy search)
- Framer Motion (animations)
- React Router v6

## Getting Started

```bash
# Install dependencies
npm install

# Convert FDA CSV data to JSON (one-time, or when updating data)
node scripts/convert-csv.js

# Start dev server
npm run dev

# Build for production
npm run build
```

## Data Source

Product data comes from the FDA's [Purple Book Data Downloads](https://purplebooksearch.fda.gov/downloads). The monthly CSV is converted to a static JSON file at build time. To update the data, download the latest CSV and re-run the convert script.

## License

MIT — for the code. The underlying FDA data is in the public domain.
