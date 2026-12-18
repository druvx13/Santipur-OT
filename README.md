# Santipur OT — Legacy & Modernized Unicode

GitHub Pages foundry for **Santipur OT**, a classical Devanagari calligraphic OpenType typeface originally created by Tikhomirov L.S. (aka LP das, 2006).

- **Live Repo:** https://github.com/druvx13/Santipur-OT
- **Modernized Build:** `fonts/unicode/SantipurOT-Unicode.{ttf,woff,woff2}` (741 glyphs, dual-script `dev2` + `deva` + `DFLT`, Vedic accents `U+1CDA`, `U+A8F3`, hyphen `U+2010`, and 6 unified `repha + bindu` ligatures matched to Itranslator 2003 `Sanskrit2003.ttf`).
- **Legacy Archive:** `fonts/legacy/SantipurOT.{ttf,woff,woff2}` (unmodified 2006 release, 739 glyphs, Indic1 `deva`).

## Site Architecture

```
.
├── index.html                  # Semantic HTML5, WCAG 2.1 AA, mobile-first
├── assets/
│   ├── css/styles.css          # Hand-written CSS design system (tokens, dark mode, reduced motion)
│   └── js/
│       ├── transliterate.js    # Bidirectional ITRANS (v5.30) <-> Devanagari engine
│       ├── compiler.worker.js  # Dedicated Web Worker for CRC32 Store-ZIP compilation
│       └── app.js              # Vanilla deferred UI wiring & progressive enhancement
├── fonts/
│   ├── unicode/                # SantipurOT-Unicode.{ttf,woff,woff2}
│   └── legacy/                 # SantipurOT.{ttf,woff,woff2}
├── CHANGELOG.md
└── MIGRATION.md
```

## Deploying to GitHub Pages

1. Commit the contents of this directory to the root of `github.com/druvx13/Santipur-OT`.
2. In **Settings → Pages**, set **Source** to `Deploy from a branch` (`main`, `/ (root)`).
3. All asset paths are relative, so the site works identically at `https://druvx13.github.io/Santipur-OT/` and on custom domains.
