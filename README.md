# Santipur OT

[![License: Unlicense](https://img.shields.io/github/license/druvx13/Santipur-OT)](LICENSE)

![Santipur OT — Legacy & Modernized Unicode Devanagari Foundry](docs/images/banner-specimen.png)

Santipur OT is a Sanskrit Devanagari OpenType typeface with a 2006 legacy font, a modern Unicode build, and an in-browser ITRANS transliteration playground.

The legacy Santipur OT font metadata credits **Tikhomirov L.S. (aka LP das, 2006)**. This repository's Unicode build modernizes the pre-existing modified Santipur OT; it is not a direct modernization of Santipur 99. The [Itranslator archive](https://sanskritweb.net/itrans/) describes Santipur 99 and the later SantipurOT OpenType font as separate font downloads. The intermediate Santipur OT modification is not included in this repository.

The Unicode build adds dual-script `dev2` + `deva` shaping, Vedic accent coverage, and updated `repha + bindu` ligatures. The repository includes `TTF`, `WOFF`, and `WOFF2` font binaries, technical OpenType references, and a static foundry with direct downloads, a browser-side ZIP compiler, and live **ITRANS v5.30** ↔ Unicode Devanagari conversion.

**Try it online:** [Santipur OT GitHub Pages foundry](https://druvx13.github.io/Santipur-OT/) · **Source:** [GitHub repository](https://github.com/druvx13/Santipur-OT)

---

## Font Builds & Specifications

| Attribute | Legacy (`SantipurOT`) | Modernized Unicode (`SantipurOT-Unicode`) |
|---|---|---|
| **Version** | `1.1` (2006 original, unmodified) | `2.0` (Modernized dual-script) |
| **Glyph Count** | 739 | 741 |
| **Mapped Codepoints** | 736 (`ASCII`: 95, `Devanagari`: 110, `Vedic`: 0) | 739 (adds `U+1CDA`, `U+2010`, `U+A8F3`) |
| **Units Per Em (UPM)** | 2000 (`ascender`: 1390, `descender`: -610) | 2000 (`ascender`: 1390, `descender`: -610) |
| **GSUB Scripts** | `deva` only (43 lookups) | `dev2` + `deva` (dual-script parity) |
| **GPOS Scripts** | `deva` (3 lookups: `abvm`, `blwm`) | `DFLT` + `dev2` + `deva` (3 lookups: `abvm`, `blwm`) |
| **Indic2 `blwf` Lookup** | Absent | `uni094D + uni0930 → uniE13C` |
| **Repha + Bindu Ligatures** | Original 2006 geometry | 6 glyphs matched to `Sanskrit2003 glyph86` |
| **PUA Parity (`U+E000–E18F`)** | 399 / 400 with `Sanskrit2003.ttf` | 399 / 400 with `Sanskrit2003.ttf` |
| **Desktop / Web Sizes** | 136.6 KB TTF · 69.7 KB WOFF · 51.2 KB WOFF2 | 126.7 KB TTF · 69.3 KB WOFF · 51.1 KB WOFF2 |

### Direct Binary Paths

| Format | Modernized Unicode (`v2.0`) | Legacy (`2006`) |
|---|---|---|
| **TrueType (`.ttf`)** | `fonts/unicode/SantipurOT-Unicode.ttf` | `fonts/legacy/SantipurOT.ttf` |
| **WOFF2 (`.woff2`)** | `fonts/unicode/SantipurOT-Unicode.woff2` | `fonts/legacy/SantipurOT.woff2` |
| **WOFF1 (`.woff`)** | `fonts/unicode/SantipurOT-Unicode.woff` | `fonts/legacy/SantipurOT.woff` |

---

## Visual Comparisons & Specimens

### Repha + Bindu Ligatures (`uniE121`, `uniE14E–uniE16E`)

![Legacy vs Modernized Repha + Bindu comparison](docs/images/compare-repha-bindu.png)

In the modernized build, the diamond bindu sits cleanly nested inside the repha arch across all six combinations (`व्यर्थं`, `वीर्यं`, `कार्यं`, `धर्मं`, `सर्वं`, `पूर्णं`, plus `अर्थीं`, `अर्थें`, `अर्थैं`, `अर्थों`, `अर्थौं`), aligned to the geometry of Itranslator 2003’s `Sanskrit2003.ttf` (`glyph86`).

### Dual-Script Shaping & Newly Added Codepoints

![Dual-script dev2+deva shaping and newly added Unicode slots](docs/images/compare-vedic-shaping.png)

![Key modernized glyph cards: uniE121, U+1CDA, U+A8F3, U+2010](docs/images/added-glyphs.png)

### Classical Sanskrit Specimens

![Classical Sanskrit specimens rendered in SantipurOT-Unicode.ttf](docs/images/classical-specimens.png)

For the complete visual rendering and index of **all 741 glyphs** (`GID 000`–`740`), see [**`docs/GLYPH_CATALOG.md`**](docs/GLYPH_CATALOG.md). For OpenType table details and ligature contour offsets, see [**`docs/SHAPING_AND_GLYPHS.md`**](docs/SHAPING_AND_GLYPHS.md).

---

## Webfont Usage (`@font-face`)

```css
@font-face {
  font-family: 'Santipur OT Unicode';
  src: url('fonts/unicode/SantipurOT-Unicode.woff2') format('woff2'),
       url('fonts/unicode/SantipurOT-Unicode.woff') format('woff'),
       url('fonts/unicode/SantipurOT-Unicode.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Santipur OT Legacy';
  src: url('fonts/legacy/SantipurOT.woff2') format('woff2'),
       url('fonts/legacy/SantipurOT.woff') format('woff'),
       url('fonts/legacy/SantipurOT.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

.sanskrit {
  font-family: 'Santipur OT Unicode', 'Santipur OT Legacy', serif;
  line-height: 1.55;
}
```

---

## Interactive Web Foundry Features

The static site hosted from the repository root requires **zero server-side code, zero build steps, and zero external tracking**:

- **Direct Downloads:** Semantic `<a download>` links for both Modernized Unicode (`v2.0`) and Legacy (`2006`) builds in `.ttf`, `.woff`, and `.woff2`.
- **In-Browser Custom ZIP Compiler:** Pure-JavaScript Store-ZIP generator with CRC32 verification executed off the main thread in a dedicated Web Worker (`assets/js/compiler.worker.js`), complete with live `<progress>` updates, dynamic bundle-size estimation, optional generated `santipur-ot.css` and `README.md`, and an automatic main-thread fallback if workers are restricted.
- **Bidirectional ITRANS (v5.30) Playground:** Live conversion between **ITRANS v5.30** and Unicode Devanagari with side-by-side Legacy vs. Modernized comparison, adjustable font size / line height / tracking / alignment, preset classical verses, quick-insert character keys, and copy-to-clipboard controls. See [**`docs/ITRANS_REFERENCE.md`**](docs/ITRANS_REFERENCE.md) for the complete mapping table.
- **Accessibility & Responsive Design:** Mobile-first layout (`360 px` and up), `44 × 44 px` minimum touch targets, WCAG 2.1 AA landmarks and ARIA states (`skip-link`, `lang="sa-Deva"`, `aria-live`, `aria-pressed`), system dark mode with a persisted manual toggle, `prefers-reduced-motion` support, and `viewport-fit=cover` safe-area handling.

---

## Repository Structure

```text
.
├── index.html                           # Semantic HTML5 entry point (GitHub Pages root)
├── assets/
│   ├── css/
│   │   └── styles.css                   # Hand-written CSS design system (tokens, light/dark, fluid type)
│   └── js/
│       ├── transliterate.js             # Bidirectional ITRANS (v5.30) <-> Devanagari engine
│       ├── compiler.worker.js           # Dedicated Web Worker for CRC32 Store-ZIP compilation
│       └── app.js                       # UI wiring, theme toggle, mobile nav, progressive enhancement
├── fonts/
│   ├── unicode/
│   │   ├── SantipurOT-Unicode.ttf       # Modernized v2.0 TrueType (126.7 KB)
│   │   ├── SantipurOT-Unicode.woff      # Modernized v2.0 WOFF1 (69.3 KB)
│   │   └── SantipurOT-Unicode.woff2     # Modernized v2.0 WOFF2 (51.1 KB)
│   └── legacy/
│       ├── SantipurOT.ttf               # Original 2006 TrueType (136.6 KB)
│       ├── SantipurOT.woff              # Original 2006 WOFF1 (69.7 KB)
│       └── SantipurOT.woff2             # Original 2006 WOFF2 (51.2 KB)
├── docs/
│   ├── GLYPH_CATALOG.md                 # Complete 741-glyph atlas (10 sheets + index table)
│   ├── SHAPING_AND_GLYPHS.md            # OpenType tables, ligature geometry, and PUA parity notes
│   ├── ITRANS_REFERENCE.md              # Complete ITRANS v5.30 <-> Unicode Devanagari scheme tables
│   └── images/
│       ├── glyphs/                      # Vector contact sheets glyphs-page-01..10.png
│       ├── banner-specimen.png          # Hero banner and Bhagavad Gītā 2.47 specimen
│       ├── compare-repha-bindu.png      # Legacy vs. Modernized repha + bindu comparison
│       ├── compare-vedic-shaping.png    # Dual-script conjuncts and added Unicode slots
│       ├── added-glyphs.png             # Magnified cards for uniE121, U+1CDA, U+A8F3, U+2010
│       └── classical-specimens.png      # 2×2 classical Sanskrit specimen sheet
├── .github/
│   └── PULL_REQUEST_TEMPLATE.md         # Pull-request checklist
├── CHANGELOG.md                         # Release history
├── CHANGES.md                           # Documentation and SEO changes
├── CONTRIBUTING.md                      # Development and contribution guidance
├── LICENSE                              # SPDX Unlicense
├── MIGRATION.md                         # Historical site migration notes
├── SECURITY.md                          # Private vulnerability reporting guidance
├── SEO.md                               # GitHub Pages and search-engine configuration
├── robots.txt                           # Crawler access and sitemap location
├── sitemap.xml                          # Published HTML page sitemap
└── README.md                            # Project documentation
```

---

## Local Development

Because `fetch()` and `new Worker()` require an HTTP origin in modern browsers, serve the repository root locally with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. All paths in HTML, CSS, and JavaScript are strictly relative, so the site works identically from a root domain or a GitHub Pages project subpath (`/Santipur-OT/`).

There is no package manifest, dependency installation, build step, or automated test suite. For a basic transliteration smoke check in Node.js:

```bash
node -e "const t=require('./assets/js/transliterate.js'); console.log(t.itransToDeva('pa~ncha')); console.log(t.devaToItrans('पञ्च'))"
```

Both outputs should be `पञ्च` and `pa~ncha`, respectively.

For JavaScript syntax checks, use Node.js:

```bash
node --check assets/js/app.js
node --check assets/js/compiler.worker.js
node --check assets/js/transliterate.js
```

The live-page [W3C HTML Checker](https://validator.w3.org/nu/?doc=https%3A%2F%2Fdruvx13.github.io%2FSantipur-OT%2F) and [W3C CSS Validator](https://jigsaw.w3.org/css-validator/validator?uri=https%3A%2F%2Fdruvx13.github.io%2FSantipur-OT%2Fassets%2Fcss%2Fstyles.css) can be run after publishing. These are checker links, not claims that validation has passed. The page is HTML5, not XHTML, and no XHTML badge applies. W3C does not provide a JavaScript validator badge; Node's syntax check is local and is not a complete JavaScript correctness test.

---

## Documentation Index

- [**Complete Glyph Atlas (All 741 Glyphs)**](docs/GLYPH_CATALOG.md) — 10 Cairo-rendered vector contact sheets (`GID 000`–`740`) plus full GID/Unicode/width index table.
- [**OpenType Shaping & Glyph Notes**](docs/SHAPING_AND_GLYPHS.md) — `dev2`/`deva`/`DFLT` parity, `blwf` fix, `repha + bindu` geometry, added Vedic/punctuation slots, and PUA compatibility.
- [**ITRANS v5.30 Transliteration Reference**](docs/ITRANS_REFERENCE.md) — Independent vowels, mātrās, consonants, special conjuncts, Vedic/punctuation marks, and round-trip examples.
- [**Migration Guide**](MIGRATION.md) — Notes on the historical transition from a single-file site to the current multi-file static site.
- [**Changelog**](CHANGELOG.md) — Versioned history of font modernization and web foundry releases.
- [**Contributing**](CONTRIBUTING.md) — Development and pull-request guidance.
- [**Security**](SECURITY.md) — Private vulnerability reporting guidance.
- [**SEO and GitHub Pages operations**](SEO.md) — Crawl configuration, metadata, and manual search-engine setup.

---

## Credits & License

- **Original Typeface (`SantipurOT.ttf`, Version 1.1, 2006):** © Tikhomirov L.S. (aka LP das), Russia.
- **PUA & `repha + bindu` Reference Geometry:** Compared against Itranslator 2003 `Sanskrit2003.ttf` (`glyph86`).
- **Unicode Modernization & Web Foundry:** Maintained at [`github.com/druvx13/Santipur-OT`](https://github.com/druvx13/Santipur-OT).

This repository is released under the [SPDX Unlicense](LICENSE). The legacy font metadata credits Tikhomirov L.S. (aka LP das), 2006.
