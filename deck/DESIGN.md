# Design — AIML Portfolio Presentation Deck (Material Design 3 Expressive)

<!-- figcraft:design-system 1 -->

Design system specification extracted from the original deck. The current editable
[FigCraft source](portfolio/Portfolio_Akbar%20Lucky%20Basuki.figcraft) and
[16-page PDF](portfolio/AkbarLuckyBasuki_Portfolio_AIML2027.pdf) are in `deck/portfolio/`.

The editable CV lives in [Word](cv/CV_Akbar_Lucky_Basuki_no_photo.docx) and
[LaTeX](cv/CV_Akbar_Lucky_Basuki_no_photo.tex) formats. The [application guidance](references/AIML_and_Games_Portfolio_Guidance.pdf)
and [IndoBERT paper](references/J-PTIIK_Article_14709.pdf) are in `deck/references/`.

> **Scope note:** This file governs the **16:9 presentation deck** in `deck/`. The Astro web portfolio
> uses a separate specification in root [DESIGN.md](file:///C:/Users/User/Documents/code/portfolioWebsite/DESIGN.md). Both share the
> Material Design 3 Expressive tonal-surface foundation (no card outlines, sans + mono
> typography, filled tonal elevation), while the deck adopts a dedicated fresh daylight palette
> (**Morning Butter × Maritime Navy × Berry Pulse**) and pure-vector ASCII halftone textures.

---

## World Statement

An editorial engineering portfolio built for **AI/ML & Data Engineering** review (AIML Cohort 2027 ·
UC Surabaya). The visual system follows a three-color emotional hierarchy:

1. **Morning Butter (`#FDFBF0` → `#DDD4AA`)** — sets a fresh, sunlit editorial paper mood instead of
   clinical cold white or heavy dark slides.
2. **Maritime Navy (`#1D3557` / `#111E33`)** — establishes technical rigor, crisp ink legibility,
   and structural authority across typography, timelines, and diagrams.
3. **Berry Pulse (`#B51D4F`)** — shifts how the deck *feels*: a sharp magenta-crimson spark reserved
   strictly for focus signals (inline metric proof points, `"Lucky"` identity highlights, active
   progress segments, terminal punctuation, callout pins, and sparse ASCII sparks).

Tonal surface steps and asymmetric editorial geometry frame the work — no drop shadows on content
cards, no glass blur, no decorative borders, and no stock clutter.

---

## Source & Delivery

| Property | Value |
| --- | --- |
| Master source | `deck/portfolio/Portfolio_Akbar Lucky Basuki.figcraft` (2 pages: `Slides` id `1`, `Components (M3 Expressive)` id `468`) |
| Deliverable PDF | `deck/portfolio/AkbarLuckyBasuki_Portfolio_AIML2027.pdf` (16 pages, **1.97 MB**, target `< 5 MB`) |
| Canvas format | 16:9 widescreen — `1920 × 1080 px` per slide, **8 px** baseline grid |
| Safe margins | `96 px` left/right horizontal margin (`1728 px` active content width); top bar at `y = 64`; footer at `y = 1020` |
| Interactive links | **21 clickable PDF URI annotations** (GitHub repos, email, LinkedIn, demo and publication links) |
| Audit baseline | `design.audit {scope: "page"}` score **95.0** (`0` high, `0` medium, `10` intentional low exceptions: expressive `64–78 px` leaf/crop masks) |
| Token architecture | Single variable collection `M3E Color` (`VariableCollectionId:1`) with 2 modes: **Light** (`mode2`, index `0` default) and **Dark** (`mode1`, index `1` preserved) |

---

## Slide Architecture & Narrative Order (16 Pages)

The deck opens with an unnumbered minimal bookend cover (`00`), steps through identity and toolkit
(`01`–`03`), presents three deep-dive AI/ML case studies (`04`–`13`, including a 2×2 Soundwave visual
analytics & ML chart showcase on `05`), states the applicant's transition goal from Data Analyst to
AI/ML Engineer (`14`), and closes on an ultra-clean bookend (`15`).

> **Exact PDF export ID order:**
> `[1772, 3, 38, 64, 87, 1854, 138, 116, 237, 290, 267, 389, 448, 426, 1805, 1320]`
> *(Note: on canvas, `06`/`07`, `09`/`10`, and `12`/`13` have non-monotonic node IDs; always export
> with the explicit ID array above.)*

| Page | Frame ID | Slide Name | Composition Archetype | ASCII Texture Component | Chrome (Top / Footer) |
| --- | --- | --- | --- | --- | --- |
| 01 | `1772` | `00 Title Cover` | Diagonal minimal title cover (`Project Portfolio.` + `Akbar Lucky Basuki` only) + bookend micro-accents | `M3E/ASCII Bg Diagonal` (`1708`) | None / None |
| 02 | `3` | `01 Cover` | Diagonal editorial hero: `DATA ANALYST → AI/ML ENGINEER`, connected 3-stat strip, 3 link pills, organic cookie portrait | `M3E/ASCII Bg Diagonal` (`1708`) | Top bar `01 / 15` / None |
| 03 | `38` | `02 About` | Split Right (`1080` copy / `840` tonal panel): narrative + vertical dotted career/education timeline | `M3E/ASCII Bg Split Right` (`1716`) | Top bar `02 / 15` / Footer |
| 04 | `64` | `03 Toolkit` | Centered Showcase: 3 capability-grouped tool rows tied to project/role evidence (`Cloudflare (Workers, D1, R2)`) | `M3E/ASCII Bg Showcase` (`1712`) | Top bar `03 / 15` / Footer |
| 05 | `87` | `04 Soundwave Overview` | Split Right: Spotify Wrapped motivation + Lifetime Audio Vault summary | `M3E/ASCII Bg Split Right` (`1716`) | Top bar `04 / 15` / Footer |
| 06 | `1854` | `05 Soundwave Visual Analytics` | 2×2 Tonal Chart Showcase: Velocity Barometer, 24h Polar Clock + Donuts, Beta-Binomial Skip Curve, OLS Half-Life Decay | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `05 / 15` / Footer |
| 07 | `138` | `06 Soundwave Results and Learning` | 2-Column Editorial: Taste Drift (base-2 JSD, heuristic Z ≥ 0.75) & edge takeaways | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `06 / 15` / Footer |
| 08 | `116` | `07 Soundwave Dashboard and Analysis` | Spotify-to-dashboard workflow, five listening analyses and artist similarity graph | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `07 / 15` / Footer |
| 09 | `237` | `08 IndoBERT Overview` | Thesis cover, research question and published metrics | `M3E/ASCII Bg Split Left` (`1720`) | Top bar `08 / 15` / Footer |
| 10 | `290` | `09 IndoBERT Results and Learning` | Validation metrics, label-quality caveat and complaint themes with a paper example | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `09 / 15` / Footer |
| 11 | `267` | `10 IndoBERT Technical Process` | Three-step workflow beside the class-balance chart and S5/S6 comparison | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `10 / 15` / Footer |
| 12 | `389` | `11 Semar Vision Overview` | Android screenshot, recognition, encyclopedia and upcoming events | `M3E/ASCII Bg Split Right` (`1716`) | Top bar `11 / 15` / Footer |
| 13 | `448` | `12 Semar Vision Results and Learning` | Pre-deduplication metrics, dataset audit and labeled prediction examples | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `12 / 15` / Footer |
| 14 | `426` | `13 Semar Vision Technical Process` | Dataset audit, model training and Android handoff above the class samples and historical results | `M3E/ASCII Bg Gutter` (`1724`) | Top bar `13 / 15` / Footer |
| 15 | `1805` | `14 Motivation` | Industry practice, practical research and emerging AI tools | `M3E/ASCII Bg Showcase` (`1712`) | Top bar `14 / 15` / Footer |
| 16 | `1320` | `15 Contact and Thank You` | Diagonal minimal bookend closing + floating micro-accents | `M3E/ASCII Bg Diagonal` (`1708`) | Top bar `15 / 15` / None |

### Hard Chrome Constraints
- **`00 Title Cover` (`1772`)**: Strictly displays only `"Project\nPortfolio."` and `"Akbar Lucky Basuki"` (with `Lucky` highlighted in Berry Pulse). No top bar, no eyebrow chip, no progress indicator, no footer chrome, no cards or pills.
- **`01 Cover` (`3`)**: Top bar (`01 / 15`) only; no footer chrome.
- **`02`–`14`**: Top bar (`02 / 15`–`14 / 15`) + `M3E/Footer Chrome` (`1672`) at bottom (`Akbar Lucky Basuki · AIML Portfolio` left, `github.com/bhazheng` right).
- **`15 Contact and Thank You` (`1320`)**: Strict **6-text-layer whitelist** — `15 · CONTACT AND THANK YOU`, `15 / 15`, `Thank you`, `akbarlucky@protonmail.com`, `github.com/bhazheng`, `linkedin.com/in/akbarlucky`. No footer chrome, no extra paragraphs.

---

## Color System (`M3E Color`, `VariableCollectionId:1`)

All node fills and strokes bind to `M3E Color` variables (`{"$var": "color/..."}`). Never apply raw
hex fills directly to shapes or frames. **Light** (`mode2`) is Mode 0 (active default); **Dark**
(`mode1`) is retained as Mode 1 so the entire deck can flip themes cleanly.

### Token Reference

| Variable ID | Token Name | Light (`mode2`, Default) | Dark (`mode1`) | Role |
| --- | --- | --- | --- | --- |
| `VariableID:1` | `color/surface` | `#FDFBF0` | `#090E1B` | Primary slide canvas (Morning Butter) |
| `VariableID:2` | `color/surfaceContainerLowest` | `#FFFFFF` | `#000000` | Recessed/brightest crisp frame (screenshots, charts) |
| `VariableID:3` | `color/surfaceContainerLow` | `#F6F1D8` | `#0D1323` | Large architectural zones (diagonal wedges, 840px split panels) |
| `VariableID:4` | `color/surfaceContainer` | `#EFE9CA` | `#12192D` | Default tonal cards (`M3E/Feature Card`, `M3E/Stat Tile`) |
| `VariableID:5` | `color/surfaceContainerHigh` | `#E6DFBA` | `#171F36` | Elevated interactive pills (`M3E/Link Pill`), subtle dividers |
| `VariableID:6` | `color/surfaceContainerHighest` | `#DDD4AA` | `#1C253F` | Strongest neutral container emphasis / nested chips |
| `VariableID:7` | `color/onSurface` | `#111E33` | `#DFE4FF` | Primary ink — display titles, headlines, body copy |
| `VariableID:8` | `color/onSurfaceVariant` | `#43556F` | `#A2AACB` | Secondary slate ink — captions, metadata, footer, inactive dots |
| `VariableID:9` | `color/outline` | `#687890` | `#6C7493` | Functional dividers, timeline rails, diagram arrows |
| `VariableID:10` | `color/outlineVariant` | `#9EA8B8` | `#3F4763` | Quiet structural lines and ASCII Base texture layer |
| `VariableID:11` | `color/primary` | `#1D3557` | `#B4C5FF` | Maritime Navy — author name, stat figures, diagram anchors, ASCII Mid |
| `VariableID:12` | `color/onPrimary` | `#FDFBF0` | `#022978` | Ink on `color/primary` fills |
| `VariableID:13` | `color/primaryContainer` | `#DCE6F2` | `#244290` | Hero callouts (`M3E/Featured Card`), portrait cookie backdrop, tonal pills |
| `VariableID:14` | `color/onPrimaryContainer` | `#0E203B` | `#DBE1FF` | Ink on `color/primaryContainer` |
| `VariableID:15` | `color/secondaryContainer` | `#E2E9F2` | `#363B4D` | `M3E/Eyebrow Chip`, role pills, quiet category chips |
| `VariableID:16` | `color/onSecondaryContainer` | `#162B47` | `#DEE1F9` | Ink on `color/secondaryContainer` |
| `VariableID:17` | `color/tertiary` | `#B51D4F` | `#FFB4A7` | **Berry Pulse** — focal highlight, callout pins, active progress pill, ASCII Sparks |
| `VariableID:18` | `color/onTertiary` | `#FFFFFF` | `#611108` | Ink on `color/tertiary` (`M3E/Callout Pin` numbers) |
| `VariableID:19` | `color/tertiaryContainer` | `#FFDCE8` | `#80281C` | Soft rose-berry badge container |
| `VariableID:20` | `color/onTertiaryContainer` | `#660A29` | `#FFDAD4` | Ink on `color/tertiaryContainer` |

### Accent Usage & Inline Highlight Rule
- **Primary (`#1D3557`)**: structural authority — primary stat figures, cover author name (`Akbar` & `Basuki`), active diagram nodes, and ASCII Mid layer.
- **Tertiary (`#B51D4F`, Berry Pulse)**: high-signal focus only — never flood whole cards with it. Used for:
  - Identity highlight: **`Lucky`** in `"Akbar Lucky Basuki"` on `00 Title Cover` (`1783`, range `6..11`) and `01 Cover` (`591`, range `6..11`).
  - Editorial punctuation: terminal periods on display/slide titles (e.g., `Portfolio.`, `Thank you.`) and `56 × 4 px` accent micro-dashes above major titles.
  - Inline metric highlights inside body copy (key percentages, latencies, accuracies, dataset sizes).
  - Tertiary stat tile (`Accent=Tertiary`), `M3E/Callout Pin` badges, active progress pill segment, and sparse ASCII Berry Sparks.
- **FigCraft technical note:** `text.style` range overrides (`textFills`) do not accept `{"$var": ...}` references; inline accent ranges use the resolved hex `["#B51D4F"]` in Light mode while keeping the parent text node's `boundVariables.fill` intact. If switching the deck to Dark mode (`mode1`), batch-update inline `#B51D4F` text runs to `#FFB4A7`.

---

## Typography

The deck uses static Google Sans Bold for headings and Google Sans Text for body copy and labels. JetBrains Mono Medium covers URLs, code, and technical annotations. [Google Sans desktop release](https://github.com/googlefonts/googlesans/releases/tag/v14.000)

### Shared Text Styles (`S:1`–`S:11`)

| Style ID | Style Name | Family & Weight | Size / Line-Height | Letter-Spacing | Typical Usage |
| --- | --- | --- | --- | --- | --- |
| `S:1` | `M3E/Display Large` | Google Sans Bold (700) | `120 px / 128 px` | `-0.25%` | Profile name and closing title |
| `S:2` | `M3E/Display Medium` | Google Sans Bold (700) | `88 px / 96 px` | `-0.25%` | Large hero statements and section titles |
| `S:3` | `M3E/Headline Large` | Google Sans Bold (700) | `56 px / 64 px` | `0 px` | Primary slide titles |
| `S:4` | `M3E/Headline Medium` | Google Sans Bold (700) | `44 px / 52 px` | `0 px` | Key figures and secondary headings |
| `S:5` | `M3E/Title Large` | Google Sans Bold (700) | `36 px / 44 px` | `0 px` | `M3E/Featured Card` titles and section subheadings |
| `S:6` | `M3E/Title Medium` | Google Sans Bold (700) | `28 px / 36 px` | `0 px` | `M3E/Feature Card` titles and diagram headers |
| `S:7` | `M3E/Body Large` | Google Sans Text Regular (400) | `28 px / 40 px` | `0 px` | Profile intro and lead paragraphs |
| `S:8` | `M3E/Body Medium` | Google Sans Text Regular (400) | `24 px / 34 px` | `0 px` | Card copy and timeline entries |
| `S:9` | `M3E/Label Large` | Google Sans Text Medium (500) | `22 px / 28 px` | `+1.76 px` | Section tags and card labels |
| `S:10` | `M3E/Label Small` | Google Sans Text Regular (400) | `20 px / 28 px` | `0 px` | Stat captions and pill labels |
| `S:11` | `M3E/Mono Small` | JetBrains Mono Medium (500) | `20 px / 28 px` | `0 px` | URLs, code, and technical annotations |

### Cover-Specific Scale (`00 Title Cover`)

- **Cover title (`1781`)** uses Google Sans Bold at `120 px / 130 px` with `-2 px` tracking and `color/onSurface`.
- **Cover author (`1783`)** uses Google Sans Bold at `52 px / 64 px` with `color/primary` and the Berry Pulse accent on “Lucky.”

---

## Material Language & Shape Vocabulary

- **Zero outlines on cards:** Hierarchy comes exclusively from tonal elevation (`surface` → `surfaceContainerLow` → `surfaceContainer` → `surfaceContainerHigh`), never from stroked card borders or drop shadows.
- **Corner Radius Scale (M3 Expressive):**
  - `8 px` — Inner/connected tile corners (`M3E/Stat Tile` inside a connected 3-stat strip).
  - `28 px` — Standard editorial cards (`M3E/Feature Card`), pills (`M3E/Eyebrow Chip`, `M3E/Link Pill`), and circular badges (`M3E/Callout Pin` `36×36`).
  - `48 px` — High-emphasis anchor cards (`M3E/Featured Card`).
  - **Expressive organic shapes** — Used sparingly as visual anchors: `01 Cover` scalloped cookie portrait mask (`621`/`622`) and `64–78 px` asymmetric leaf/petal radii on selected showcase imagery (Slides `04`, `05`, `08`, `11`, `12` — documented as intentional low audit findings).
- **Micro-accents (bookend motif on Slides `00` and `13`):**
  - `56 × 4 px` Berry Pulse micro-dash above display title.
  - Floating corner geometry: Berry Pulse dot, Maritime Navy dot, 4-point Berry Pulse sparkle, and a tonal `primaryContainer` mini-pill.

---

## ASCII Halftone Dither Texture System

To give the flat Morning Butter surfaces tactile depth without raster grain or heavy PDF size, the
deck uses **5 pure-vector reusable ASCII halftone dither components** on Page 2. Each component maps
glyph density (`.` `:` `-` `=` `/` `+` `x` `#`) onto a spatial gradient tailored to its slide layout.

| Component ID | Component Name | Dimensions | Layer Opacity Calibration (Base / Mid / Berry Sparks) | Assigned Slides |
| --- | --- | --- | --- | --- |
| `1708` | `M3E/ASCII Bg Diagonal` | `1920 × 1080` | `0.30` / `0.16` / `0.34` | `00`, `01`, `14` |
| `1712` | `M3E/ASCII Bg Showcase` | `1920 × 1080` | `0.28` / `0.15` / `0.30` | `03`, `13` |
| `1716` | `M3E/ASCII Bg Split Right` | `840 × 1080` | `0.24` / `0.13` / `0.26` | `02`, `04`, `10` |
| `1720` | `M3E/ASCII Bg Split Left` | `840 × 1080` | `0.24` / `0.13` / `0.26` | `07` |
| `1724` | `M3E/ASCII Bg Gutter` | `1920 × 1080` | `0.28` (Base only) | `05`, `06`, `08`, `09`, `11`, `12` |

### Layer Token Bindings
- **`ASCII Base`** → bound to `color/outlineVariant` (`#9EA8B8` Light / `#3F4763` Dark)
- **`ASCII Mid`** → bound to `color/primary` (`#1D3557` Light / `#B4C5FF` Dark)
- **`ASCII Berry Sparks`** → bound to `color/tertiary` (`#B51D4F` Light / `#FFB4A7` Dark)

**Placement rule:** Always position the ASCII instance immediately above the slide background/panel
surface (`index: 1` on full-bleed slides, or inside the `840 px` split zone) and strictly **below**
all cards, text, and interactive elements so glyphs never interfere with copy legibility.

---

## Reusable Component Library (`Components (M3 Expressive)`, Page 2)

| ID | Component Name | Size | Padding / Gap | Radius | Fill Token | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `531` | `M3E/Eyebrow Chip` | `270 × 44` (hug) | `8 24` / `0` | `28 px` | `secondaryContainer` | Uppercase `S:9` kicker at top-left of slides `01`–`13` |
| `533` | `M3E/Link Pill` | `412 × 56` | `0 24` / `16` | `28 px` | `surfaceContainerHigh` | Arrow vector + label (`S:10`) + live-linked mono URL (`S:11`) |
| `543` | `M3E/Stat Tile` (Set) | `240 × 136` / variant | `24` / `8` | `8 px` | `surfaceContainer` | 2 variants: `Accent=Primary` (`#1D3557` figure) & `Accent=Tertiary` (`#B51D4F` figure) |
| `544` | `M3E/Feature Card` | `680 × 184` | `32` / `16` | `28 px` | `surfaceContainer` | Standard tonal content block (`Title Medium` + `Body Medium`) |
| `547` | `M3E/Featured Card` | `680 × 236` | `32 40` / `16` | `48 px` | `primaryContainer` | High-priority highlight card (Berry kicker + `onPrimaryContainer` title & body) |
| `551` | `M3E/Callout Pin` | `36 × 36` | `0` / `0` | `28 px` | `tertiary` | Circular numbered diagram marker (`onTertiary` `#FFFFFF`) |
| `553` | `M3E/Progress Indicator` | `348 × 28` | `0` / `16` | — | Transparent | 14 segmented dots (active segment elongated in `tertiary`) + `S:10` counter (`01 / 14`–`14 / 14`) |
| `1672` | `M3E/Footer Chrome` | `1728 × 24` | `0` / `spaceBetween` | — | Transparent | Subtle `onSurfaceVariant` `S:11` metadata; used on Slides `02`–`13` only |

---

## Editorial & Technical Diagram Patterns

- **Vertical Dotted Timeline (`02 About`):** Dashed vertical `outline` rail connecting chronological
  career and academic milestones with solid node markers (`primary` for milestones, `tertiary` for
  current/highlight node).
- **Stage-Left Visual Alternation (`07 IndoBERT Overview`):** Mirrors the standard Split Right
  composition (`840 px` tonal panel + `M3E/ASCII Bg Split Left` on the left, narrative on the right)
  so consecutive project openers (`04`, `07`, `10`) do not feel templated.
- **Iterative ML Feedback Loops (`06`, `09`, `12`):** Technical architecture slides explicitly draw
  return feedback arcs (evaluation → error analysis → retraining / feature refinement) rather than
  strictly linear arrows, reflecting real ML iteration.

---

## Contrast & Accessibility Verification

All 19 primary foreground/background pairs computed directly from the live `M3E Color` variables in
`Portfolio_Akbar Lucky Basuki.figcraft` pass **WCAG AA (≥ 4.5:1)** in both modes:

| Foreground / Background Pair | Light Ratio | Light Level | Dark Ratio | Dark Level |
| --- | --- | --- | --- | --- |
| `onSurface` / `surface` | **16.09 : 1** | AAA | **15.30 : 1** | AAA |
| `onSurface` / `surfaceContainerLow` | **14.71 : 1** | AAA | **14.70 : 1** | AAA |
| `onSurface` / `surfaceContainer` | **13.66 : 1** | AAA | **13.87 : 1** | AAA |
| `onSurface` / `surfaceContainerHigh` | **12.43 : 1** | AAA | **12.97 : 1** | AAA |
| `onSurfaceVariant` / `surface` | **7.31 : 1** | AAA | **8.39 : 1** | AAA |
| `onSurfaceVariant` / `surfaceContainerLow` | **6.68 : 1** | AA | **8.06 : 1** | AAA |
| `onSurfaceVariant` / `surfaceContainer` | **6.21 : 1** | AA | **7.61 : 1** | AAA |
| `primary` / `surface` | **11.91 : 1** | AAA | **11.35 : 1** | AAA |
| `primary` / `surfaceContainerLow` | **10.88 : 1** | AAA | **10.90 : 1** | AAA |
| `primary` / `surfaceContainer` | **10.11 : 1** | AAA | **10.29 : 1** | AAA |
| `onPrimary` / `primary` | **11.91 : 1** | AAA | **7.78 : 1** | AAA |
| `onPrimaryContainer` / `primaryContainer` | **12.92 : 1** | AAA | **7.19 : 1** | AAA |
| `onSecondaryContainer` / `secondaryContainer` | **11.68 : 1** | AAA | **8.60 : 1** | AAA |
| `tertiary` / `surface` | **6.22 : 1** | AA | **11.32 : 1** | AAA |
| `tertiary` / `surfaceContainerLow` | **5.68 : 1** | AA | **10.88 : 1** | AAA |
| `tertiary` / `surfaceContainer` | **5.28 : 1** | AA | **10.26 : 1** | AAA |
| `tertiary` / `surfaceContainerHigh` | **4.80 : 1** | AA | **9.60 : 1** | AAA |
| `onTertiary` / `tertiary` | **6.45 : 1** | AA | **7.75 : 1** | AAA |
| `onTertiaryContainer` / `tertiaryContainer` | **10.15 : 1** | AAA | **7.25 : 1** | AAA |

**Floor rules:**
- Minimum readable body/mono size on 1920×1080 slides is **20 px** (`S:10` / `S:11`).
- Never dim `color/tertiary` (`#B51D4F`) via opacity on text — at full opacity it clears `4.80 : 1`
  even on `surfaceContainerHigh` (`#E6DFBA`).

---

## Export, Audit & Maintenance Checklist

After any edit in FigCraft:
1. Run `design.audit` with `params: {scope: "page"}` (default scope is `selection`) — confirm score
   stays **≥ 95.0** with `0` high and `0` medium findings.
2. Save master source to `deck/portfolio/Portfolio_Akbar Lucky Basuki.figcraft`.
3. Export 16-page PDF to `deck/portfolio/AkbarLuckyBasuki_Portfolio_AIML2027.pdf` using the explicit ordered
   frame IDs: `[1772, 3, 38, 64, 87, 1854, 138, 116, 237, 290, 267, 389, 448, 426, 1805, 1320]`.
4. Verify the exported PDF (`Pages == 16`, `SizeMB < 5.0`, `URIs >= 21`):
   ```powershell
   python -c "import re, pathlib; p=pathlib.Path('deck/portfolio/AkbarLuckyBasuki_Portfolio_AIML2027.pdf'); b=p.read_bytes(); print('SizeMB:', round(len(b)/1000000, 2), 'Pages:', len(re.findall(rb'/Type\s*/Page\b', b)), 'URIs:', len(re.findall(rb'/URI\s*\(([^)]+)\)', b)))"
   ```
