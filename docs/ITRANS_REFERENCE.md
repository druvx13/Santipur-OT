# ITRANS (v5.30) Transliteration Reference

The interactive playground in this repository implements a pure-JavaScript bidirectional **ITRANS v5.30 ↔ Unicode Devanagari** engine (`assets/js/transliterate.js`). It can be used both inside the web interface and imported as a standalone CommonJS or browser global module (`window.SantipurTranslit`).

---

## Independent Vowels & Mātrās

| ITRANS | Independent | Mātrā | Name |
|---|---|---|---|
| `a` | अ | *(inherent)* | Short a |
| `A`, `aa` | आ | ा | Long ā |
| `i` | इ | ि | Short i |
| `I`, `ii` | ई | ी | Long ī |
| `u` | उ | ु | Short u |
| `U`, `uu` | ऊ | ू | Long ū |
| `R^i`, `RRi` | ऋ | ृ | Vocalic ṛ |
| `R^I`, `RRI` | ॠ | ॄ | Long vocalic ṝ |
| `L^i`, `LLi` | ऌ | ॢ | Vocalic ḷ |
| `L^I`, `LLI` | ॡ | ॣ | Long vocalic ḹ |
| `e` | ए | े | e |
| `ai` | ऐ | ै | ai |
| `o` | ओ | ो | o |
| `au` | औ | ौ | au |

---

## Consonants

| Place | Unvoiced | Aspirated | Voiced | Voiced Asp. | Nasal |
|---|---|---|---|---|---|
| **Velar** | `k` क | `kh` ख | `g` ग | `gh` घ | `~N`, `N^` ङ |
| **Palatal** | `ch`, `c` च | `Ch`, `chh` छ | `j` ज | `jh` झ | `~n`, `JN` ञ |
| **Retroflex** | `T` ट | `Th` ठ | `D` ड | `Dh` ढ | `N` ण |
| **Dental** | `t` त | `th` थ | `d` द | `dh` ध | `n` न |
| **Labial** | `p` प | `ph` फ | `b` ब | `bh` भ | `m` म |

| Semivowels & Sibilants | ITRANS → Devanagari |
|---|---|
| **Semivowels** | `y` य · `r` र · `l` ल · `L` ळ · `v`, `w` व |
| **Sibilants & Aspirate** | `sh` श · `Sh` ष · `s` स · `h` ह |
| **Pre-mapped Conjuncts** | `kSh`, `x` क्ष · `j~n`, `dny`, `GY` ज्ञ |

---

## Diacritics, Punctuation & Vedic Symbols

| ITRANS / Input | Output | Codepoint | Description |
|---|---|---|---|
| `M`, `.m`, `.n` | ं | `U+0902` | Anusvāra |
| `.N` | ँ | `U+0901` | Candrabindu |
| `H` | ः | `U+0903` | Visarga |
| `.a` | ऽ | `U+093D` | Avagraha |
| `OM`, `AUM` | ॐ | `U+0950` | Om (word-boundary guarded) |
| `|` | । | `U+0964` | Daṇḍa |
| `||` | ॥ | `U+0965` | Double Daṇḍa |
| *(direct input)* | ॑ | `U+0951` | Vedic Udātta (svarita) |
| *(direct input)* | ॒ | `U+0952` | Vedic Anudātta |
| *(direct input)* | ᳚ | `U+1CDA` | Vedic Double Svarita |
| *(direct input)* | ꣳ | `U+A8F3` | Candrabindu Virama |

---

## Sample Round-Trip Conversions

| ITRANS v5.30 Input | Unicode Devanagari Output |
|---|---|
| `vyarthaM vIryaM kAryaM dharmaM sarvaM pUrNaM` | व्यर्थं वीर्यं कार्यं धर्मं सर्वं पूर्णं |
| `arthIM artheM arthaiM arthoM arthauM` | अर्थीं अर्थें अर्थैं अर्थों अर्थौं |
| `pa~ncha ki~nchit vA~nChA pa~njaram rAj~nI` | पञ्च किञ्चित् वाञ्छा पञ्जरम् राज्ञी |
| `dvyakShara baddhya dhR^itarAShTra saMskR^itam shrI` | द्व्यक्षर बद्ध्य धृतराष्ट्र संस्कृतम् श्री |
| `karmaNyevAdhikAraste mA phaleShu kadAchana |` | कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । |

---

## Programmatic Usage

```js
// Browser global
const deva = window.SantipurTranslit.itransToDeva('vyarthaM vIryaM');
// -> 'व्यर्थं वीर्यं'

const itrans = window.SantipurTranslit.devaToItrans('पञ्च');
// -> 'pa~ncha'

// CommonJS (Node.js)
const { itransToDeva, devaToItrans, PRESETS, QUICK_KEYS } = require('./assets/js/transliterate.js');
```
