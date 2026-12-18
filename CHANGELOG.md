# Changelog

All notable changes to the **Santipur OT** typeface modernization and web foundry are documented here.

## v2.0.0 — Modernized Dual-Script Font & Web Foundry

### Font Modernization (`fonts/unicode/SantipurOT-Unicode.*`)
- Added **`dev2`** (Indic2) script table alongside original **`deva`** (Indic1) with full 11-feature parity (`abvs`, `akhn`, `blwf`, `blws`, `haln`, `half`, `nukt`, `psts`, `pres`, `rphf`, `vatu`).
- Added a dedicated `dev2` `blwf` lookup (`uni094D + uni0930 → uniE13C`) while preserving Indic1 L3 (`uni0930 + uni094D → uniE13C`) on `deva`, resolving shaping errors in words such as `धृतराष्ट्र` and `श्री`.
- Extended `GPOS` scripts to cover `DFLT`, `dev2`, and `deva` (`abvm`, `blwm`).
- Replaced `uniE121` (`repha + anusvāra`) with Itranslator 2003 `Sanskrit2003.ttf` **`glyph86`** (`+35` y-shift, stem `x=-200`, hook `[-561, -1]`, bindu `[-280, -73]`).
- Updated all five vowel-mātrā `repha + bindu` ligatures (`uniE14E`, `uniE156`, `uniE15E`, `uniE166`, `uniE16E`) using `0.94×` scaled `glyph86` anchored to each glyph’s original hook bounds.
- Added Unicode mappings for **`U+1CDA`** (Vedic Tone Double Svarita, GID 739, advance width `0`), **`U+A8F3`** (Devanagari Sign Candrabindu Virama, GID 740, advance width `1012`), and **`U+2010`** (Hyphen, mapped to GID 16).
- Preserved **399 / 400** PUA glyph parity (`U+E000–U+E18F`) with `Sanskrit2003.ttf` and retained the unmodified 2006 `SantipurOT` binary in `fonts/legacy/`.

### Web Foundry & GitHub Pages Site
- Semantic HTML5 architecture with mobile-first CSS custom properties, logical properties, fluid `clamp()` type scale, `font-display: swap`, and `viewport-fit=cover` safe-area support.
- System `prefers-color-scheme: dark` theme with manual persisted light/dark toggle, `prefers-reduced-motion: reduce`, skip link, accessible mobile nav drawer, `lang="sa-Deva"` tags, `aria-pressed` states, and `aria-live="polite"` status announcements.
- Direct semantic `<a download>` links for `TTF`, `WOFF`, and `WOFF2` binaries in both builds.
- Dedicated Web Worker (`assets/js/compiler.worker.js`) for off-main-thread CRC32 Store-ZIP compilation with live progress bar, bundle-size estimate, optional generated `santipur-ot.css` and `README.md`, and graceful main-thread fallback.
- Bidirectional **ITRANS (v5.30)** ↔ Unicode Devanagari playground (`assets/js/transliterate.js`) with Legacy vs. Modernized comparison, typography sliders, presets, quick-insert keys (`44 × 44 px`), and clipboard actions.

### Documentation
- Added comprehensive `README.md`, `docs/SHAPING_AND_GLYPHS.md`, and `docs/ITRANS_REFERENCE.md`.
- Added OpenType-shaped visual specimen and comparison images rendered directly from `SantipurOT.ttf` and `SantipurOT-Unicode.ttf` under `docs/images/`.

## v1.1 — Original Release (2006)
- Original `SantipurOT.ttf` created by Tikhomirov L.S. (aka LP das), Russia.
- 739 glyphs, UPM 2000, `deva` (Indic1) `GSUB`/`GPOS` tables, 400 PUA slots (`U+E000–U+E18F`).
