# OpenType Shaping & Glyph Documentation

Technical reference for **Santipur OT Unicode (v2.0)** compared against the original **Santipur OT Legacy (2006, v1.1)** release and **Itranslator 2003 `Sanskrit2003.ttf`**.

## Provenance and Scope

The legacy font's embedded metadata credits Tikhomirov L.S. (aka LP das), 2006. This repository's Unicode build is a modernization of the pre-existing modified **Santipur OT**, not a direct modernization of **Santipur 99**. The Itranslator archive lists Santipur 99 and the later SantipurOT OpenType font separately: [Fonts and technical manuals for Itranslator](https://sanskritweb.net/itrans/). The intermediate Santipur OT modification is not included in this repository.

The repository is released under the [SPDX Unlicense](../LICENSE). The embedded legacy font copyright metadata is retained as provenance.

---

## 1. Dual-Script Shaping (`dev2` + `deva` + `DFLT`)

The original 2006 release defined `GSUB` and `GPOS` script tags only for **`deva`** (Indic1). Modern shaping engines—including HarfBuzz, DirectWrite, CoreText, and modern browsers—prefer **`dev2`** (Indic2) when available and expect Indic2-ordered sequences for below-base forms (`blwf`).

| Table | Legacy (2006) | Modernized Unicode (v2.0) |
|---|---|---|
| **`GSUB` Scripts** | `deva` only (43 lookups) | `dev2` and `deva` |
| **`GSUB` Features** | `abvs`, `akhn`, `blwf`, `blws`, `haln`, `half`, `nukt`, `psts`, `pres`, `rphf`, `vatu` | Identical 11-feature parity on both `dev2` and `deva` |
| **`blwf` Order** | Indic1 L3 (`uni0930 + uni094D → uniE13C`) | Preserves Indic1 L3 on `deva` and adds dedicated Indic2 `blwf` lookup (`uni094D + uni0930 → uniE13C`) on `dev2` |
| **`GPOS` Scripts** | `deva` (3 lookups: `abvm`, `blwm`) | `DFLT`, `dev2`, and `deva` (3 lookups: `abvm`, `blwm`) |

### Why a Dedicated `dev2` `blwf` Lookup Matters

Cloning the `deva` script record verbatim onto `dev2` causes Indic2 shapers to misorder `rakāra` sequences in words such as **धृतराष्ट्र** (`dhR^itarAShTra`) and **श्री** (`shrI`). Adding a dedicated `dev2` `blwf` lookup matching `virama + ra` (`uni094D + uni0930 → uniE13C`) resolves Indic2 shaping while keeping `deva` backward compatibility untouched.

![Dual-script dev2+deva conjuncts and newly added Unicode codepoints](images/compare-vedic-shaping.png)

---

## 2. Repha + Bindu Ligature Geometry

![Side-by-side comparison of Legacy 2006 vs Modernized v2.0 repha + bindu ligatures](images/compare-repha-bindu.png)

All six `repha + bindu` ligatures in `SantipurOT-Unicode` were unified against `Sanskrit2003.ttf` **`glyph86`**, keeping the stem anchored cleanly over the consonant while nesting the diamond bindu inside the hook arch:

| Glyph Name | Composition | Test Words | Geometry Update |
|---|---|---|---|
| `uniE121` | `repha + anusvāra` | व्यर्थं, वीर्यं, कार्यं, धर्मं, सर्वं, पूर्णं | Replaced with `Sanskrit2003 glyph86` (`+35` y-shift; stem `x=-200`, hook `[-561, -1]`, bindu `[-280, -73]`) |
| `uniE14E` | `ī + repha + bindu` | अर्थीं | `0.94×` scaled `glyph86` anchored to the original hook `xMax`/`yMin` |
| `uniE156` | `e + repha + bindu` | अर्थें | `0.94×` scaled `glyph86` anchored to the original hook `xMax`/`yMin` |
| `uniE15E` | `ai + repha + bindu` | अर्थैं | `0.94×` scaled `glyph86` anchored to the original hook `xMax`/`yMin` |
| `uniE166` | `o + repha + bindu` | अर्थों | `0.94×` scaled `glyph86` anchored to the original hook `xMax`/`yMin` |
| `uniE16E` | `au + repha + bindu` | अर्थौं | `0.94×` scaled `glyph86` anchored to the original hook `xMax`/`yMin` |

---

## 3. Newly Added Unicode Codepoints

![Magnified key modernized glyph cards](images/added-glyphs.png)

| Codepoint | Unicode Name | GID | Advance Width | Notes |
|---|---|---|---|---|
| `U+1CDA` | VEDIC TONE DOUBLE SVARITA | `739` | `0` | Non-spacing combining accent for Vedic texts (`उ᳚`) |
| `U+A8F3` | DEVANAGARI SIGN CANDRABINDU VIRAMA | `740` | `1012` | Spacing Vedic candrabindu virama sign (`ꣳ`) |
| `U+2010` | HYPHEN | `16` | Inherited | Mapped to existing `hyphen` outline glyph (`अ‐ब`) |

All three codepoints are absent from the original 2006 `cmap` table.

---

## 4. Private Use Area (PUA) Compatibility

Both builds retain the complete 400-slot PUA block (`U+E000–U+E18F`), sharing **399 of 400 glyphs** directly with Itranslator 2003’s `Sanskrit2003.ttf`. This allows consistent rendering across legacy PUA-encoded corpora and modern Unicode documents.

---

## 5. Complete 741-Glyph Atlas

See [**`GLYPH_CATALOG.md`**](GLYPH_CATALOG.md) for vector contact sheets and the full GID/Unicode/advance-width index covering every glyph (`GID 000`–`GID 740`).

---

## 6. Classical Rendering Specimen

![Classical Sanskrit specimens rendered in SantipurOT-Unicode.ttf](images/classical-specimens.png)

---

## 7. Binary Inventory

| File | Bytes | Size (KB) | Format |
|---|---|---|---|
| `fonts/unicode/SantipurOT-Unicode.ttf` | 129,700 | 126.7 KB | TrueType / OpenType |
| `fonts/unicode/SantipurOT-Unicode.woff` | 71,012 | 69.3 KB | WOFF1 |
| `fonts/unicode/SantipurOT-Unicode.woff2` | 52,376 | 51.1 KB | WOFF2 |
| `fonts/legacy/SantipurOT.ttf` | 139,860 | 136.6 KB | TrueType / OpenType |
| `fonts/legacy/SantipurOT.woff` | 71,324 | 69.7 KB | WOFF1 |
| `fonts/legacy/SantipurOT.woff2` | 52,424 | 51.2 KB | WOFF2 |
