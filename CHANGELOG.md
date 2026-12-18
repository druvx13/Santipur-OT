# Changelog

## v2.0.0 — Interface Redesign & Web Worker Compiler (2026-12-17)

### Added
- **Multi-file GitHub Pages architecture**: Separated semantic `index.html`, hand-written `assets/css/styles.css`, modular `assets/js/transliterate.js`, `assets/js/compiler.worker.js`, and `assets/js/app.js`, plus direct relative `fonts/` binaries.
- **Dedicated Web Worker ZIP compiler**: Moved pure-JS CRC32 + Store-ZIP generation off the main thread (`assets/js/compiler.worker.js`) with a live `<progress>` bar, `aria-live="polite"` status announcements, and graceful main-thread fallback.
- **WOFF1 bundle options**: Added `unicode/SantipurOT-Unicode.woff` (69.3 KB) and `legacy/SantipurOT.woff` (69.7 KB) to both direct downloads and the custom ZIP compiler.
- **Real-time bundle size estimate**: Dynamically updates total kilobytes and file count as checkboxes change.
- **Theme toggle & system dark mode**: Respects `prefers-color-scheme: dark` with a manual override persisted in `localStorage`.
- **Mobile navigation drawer**: Accessible hamburger toggle with `aria-expanded`, Escape-key close, and focus restoration.
- **Accessibility & SEO**: Skip link, landmark regions, `lang="sa-Deva"` on Devanagari text, `aria-pressed` on segmented controls and preset chips, `<table>` `<caption>` and `scope` attributes, `viewport-fit=cover`, safe-area insets, `prefers-reduced-motion`, and JSON-LD `SoftwareApplication` metadata.

### Changed
- **Information architecture**: Reordered sections to follow the user journey: Hero → Downloads → Compiler → Specimens → Playground → Documentation & Changelog.
- **Progressive enhancement**: Direct font download buttons are now semantic `<a href="fonts/..." download>` links that work even with JavaScript disabled.
- **Touch targets**: Enforced `min-height: 44px; min-width: 44px;` across buttons, checkboxes, sliders, presets, and quick-insert keys.
- **Typography & tokens**: Replaced hardcoded styles with CSS custom properties, logical properties (`padding-inline`, `margin-block`), and fluid `clamp()` sizing.

### Preserved
- Bidirectional **ITRANS (v5.30)** ↔ Unicode Devanagari conversion engine (`itransToDeva`, `devaToItrans`, `PRESETS`, `QUICK_KEYS`).
- Unmodified 2006 `SantipurOT` legacy binary and modernized v2.0 `SantipurOT-Unicode` binary.
- All v1 DOM IDs for backward compatibility.

## v1.0.0 — Initial Single-File Foundry
- Self-contained `index.html` with Base64-embedded fonts, main-thread CRC32 Store-ZIP compiler, bidirectional ITRANS v5.30 playground, specimens, and comparison table.
