---
name: Michael Cornell
description: Premium editorial personal brand for a 1-on-1 business coach. Polished hustler — editorial discipline meets operator urgency.
colors:
  cream: "#F7F5F0"
  cream-dark: "#EDEBE5"
  white: "#FFFFFF"
  ink: "#0A0A0A"
  ink-mid: "#3A3835"
  ink-light: "#6B6762"
  rule: "#D6D2CC"
  rule-light: "#E8E5DF"
  gold: "#C4922A"
  gold-light: "#E0B86A"
  dark: "#0D0D0D"
  dark-mid: "#1A1A1A"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.8rem, 6vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  display-mega:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(4rem, 11vw, 11rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.6rem, 3vw, 2.8rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "normal"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: "normal"
  eyebrow:
    fontFamily: "Courier New, monospace"
    fontSize: "0.65rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.2em"
rounded:
  none: "0"
  xs: "2px"
  sm: "4px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
  xxl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.xs}"
    padding: "1.1rem 2.2rem"
  button-primary-hover:
    backgroundColor: "{colors.dark-mid}"
    textColor: "{colors.cream}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.none}"
    padding: "1.1rem 0"
  button-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.xs}"
    padding: "1.1rem 2.2rem"
  eyebrow:
    typography: "{typography.eyebrow}"
    textColor: "{colors.ink-mid}"
  divider:
    backgroundColor: "{colors.rule}"
    height: "1px"
  hr-thick:
    backgroundColor: "{colors.ink}"
    height: "1px"
---

## 1. Overview

Premium editorial personal brand. The system is built on **three primitives** repeated across every page:

1. **Warm cream canvas** (`#F7F5F0`) carrying near-black ink (`#0A0A0A`) — the workhorse pair, both passing WCAG AAA on body copy.
2. **Cormorant Garamond display + Plus Jakarta Sans body** — italic-heavy serif headlines layered over a quiet humanist sans body.
3. **Monospace micro-typography** (`Courier New` for eyebrows and labels) carrying the operator/operator-tools voice.

Gold (`#C4922A`) appears only as accent — star ratings, hover states, decorative rules. Never as background or body text. The dark section variant (`#0D0D0D`) appears in 2 specific places (stats strip, final CTA) to punctuate the rhythm.

**Spatial system:** `1320px` max container, `3rem` side padding (`2rem` on mobile), `8rem` vertical section padding. Generous, magazine-paced, never crammed.

**Layout principles:**
- Asymmetric two-column grids (e.g., hero, story sections)
- Editorial nameplate ("MICHAEL CORNELL" at `11vw`) as visual anchor below the hero
- Bordered grids for pain points and 404 link cards (1px `--rule` separators)
- Vertical storytelling flow on mobile — no hidden elements, photo above text

## 2. Colors: The Editorial Cream Palette

### Foundations

| Token | Hex | Usage |
|-------|-----|-------|
| `cream` | `#F7F5F0` | Default page background; warm, anti-clinical |
| `cream-dark` | `#EDEBE5` | Subtle section variant (e.g., the strip between sections) |
| `white` | `#FFFFFF` | Pain Points section; courses section background — provides contrast pop |
| `ink` | `#0A0A0A` | Primary text, headings, primary button background |
| `ink-mid` | `#3A3835` | Body copy, secondary text; passes 10:1 contrast on cream |
| `ink-light` | `#6B6762` | Subtle/tertiary text, captions, course descriptions; passes 4.5:1 on cream |
| `rule` | `#D6D2CC` | Borders, dividers, grid lines |
| `rule-light` | `#E8E5DF` | Softer dividers in dense sections |

### Accents

| Token | Hex | Usage |
|-------|-----|-------|
| `gold` | `#C4922A` | Star ratings, pain point numbers, hover accents on dark text, italic em flourishes in some headings |
| `gold-light` | `#E0B86A` | Reserved for future emphasis (not in heavy use today) |

### Dark variants (for inversion sections)

| Token | Hex | Usage |
|-------|-----|-------|
| `dark` | `#0D0D0D` | Stats strip background, final CTA background, photo break overlay |
| `dark-mid` | `#1A1A1A` | Hover state for dark elements |

On dark backgrounds: text uses `rgba(247, 245, 240, 0.78–0.96)` for primary and `rgba(247, 245, 240, 0.65)` for subtle. Pure white is avoided.

**Contrast contract:** every text/background pair passes WCAG AA. Body text passes AAA (7:1) on cream. No exceptions.

## 3. Typography

### Stack

- **Display:** Cormorant Garamond — chosen for its italic, the long-stemmed display weight, and the editorial associations (Bloomberg, Le Monde, Aesop). Loaded weights: 300, 400, 500, 600, 700; italic variants of 300, 400, 600.
- **Body:** Plus Jakarta Sans — chosen for its humanist warmth and excellent legibility at small sizes. Loaded weights: 300, 400, 500, 600, 700.
- **Mono:** Courier New — system mono, used at very small sizes for labels, eyebrows, copyright lines, and any "operator tool" voice cues.

### Scale

```
display-mega   clamp(4rem, 11vw, 11rem)    — hero nameplate ("MICHAEL CORNELL")
display        clamp(2.8rem, 6vw, 5.5rem)  — section h2s ("Stop trading time for money.")
title          clamp(1.6rem, 3vw, 2.8rem)  — h3
body-lg        1.05rem                      — lead paragraphs
body           1rem (line-height 1.85)      — default
small          0.85rem                      — captions
eyebrow        0.65rem letter-spacing 0.2em — section labels
```

### Style rules

- **Italic is decorative, not emphasis.** Most h1/h2 sentences split: the first half is roman, the second half is italic (e.g., "Stop trading **time for money.**" or "Where most entrepreneurs **get stuck.**"). The italic carries the emotional payload.
- **Body never uses italic.** Reserve italic strictly for display.
- **Letter-spacing tightens as size grows.** Display copy has `letter-spacing: -0.02em`. Body is neutral.
- **No font-stretch / no condensed faces.** Cormorant on default width only.
- **Eyebrows** always paired with a 2rem `--rule` line to the left. Implemented as a `::before` pseudo-element.

## 4. Elevation

**This system is functionally flat.** No drop shadows on cards. No glassmorphism. No layered backgrounds.

Hierarchy is achieved through:

- **Borders** — `1px solid var(--rule)` for cards, grids, dividers
- **Tonal contrast** — cream → white shifts mark elevated sections
- **Negative space** — the most important elements have the most breathing room

The only shadow-like effect is `backdrop-filter: blur(12px)` applied to the navbar when scrolled, paired with `background: rgba(247, 245, 240, 0.96)`. This is the single concession to depth in the entire system.

## 5. Components

### Navbar
- Fixed top, transparent until scrolled, then cream-frosted with bottom rule
- Logo: "Michael Cornell" in Cormorant + "Business Coach" in Courier mono below
- Links right-aligned with 1px gold underline on active
- "Book a Call ↗" CTA in dark button at far right
- Mobile: burger toggle with `aria-expanded` state

### Buttons
- **Primary (`btnDark`)** — black background, cream text, monospace eyebrow type, 2px radius. Used for the strongest CTA on the page.
- **Light (`btnLight`)** — cream background, black text. Used on dark sections.
- **Ghost (`btnGhost`)** — text-only with a thin underline. Used as secondary action next to primary.

### Eyebrow label
- Monospace, 0.65rem, 0.2em letter-spacing, uppercase
- Always preceded by a 2rem horizontal rule
- Color: `--ink-mid`

### Pain Point card (grid item)
- White background, 1px rule borders forming the grid
- 2.5rem 2rem padding
- Number (e.g., `01`) in gold, monospace, eyebrow-sized
- Title in Cormorant 1.4rem
- Body in Plus Jakarta 0.95rem

### Coaching tier row
- Full-width hover-able row with grid layout (number | title+subtitle | duration | price | arrow)
- 1px rule below each row
- Featured tier has a thin gold left border
- Number in monospace; title in Cormorant italic

### Testimonial card
- No background, no border — just typography
- Star row in gold above the quote
- Quote in Cormorant italic, large
- Attribution: name in Plus Jakarta semibold + location/result in monospace eyebrow style

### Hero nameplate
- "MICHAEL CORNELL" as two stacked spans at `clamp(4rem, 11vw, 11rem)`
- First name: roman weight 500
- Last name: italic weight 700
- Both in `--ink` (solid, not outlined)

### Final CTA section
- Dark background `#0D0D0D`
- Eyebrow gold, headline in Cormorant cream
- Italic emphasis colored at `rgba(247, 245, 240, 0.78)` to soften
- Cream button + ghost-cream secondary

### 404 page
- Massive "404" in Cormorant italic at `clamp(8rem, 18vw, 16rem)`
- Same grid pattern as pain points (2×2 link cards)

## 6. Do's and Don'ts

### Do

- ✅ **Lead with the italic emphasis.** Headlines feel flat without it.
- ✅ **Pair every eyebrow with its leading rule.** Never let an eyebrow float alone.
- ✅ **Use specific numbers.** "500+ students" beats "many students." "6 figures in 6 months" beats "great results."
- ✅ **Respect the vertical rhythm.** Section padding is `8rem 0` — don't squeeze it without a reason.
- ✅ **Use the strip color shifts** (cream → white → cream → dark) to mark conversion moments. Dark sections close. Light sections open.
- ✅ **Keep Michael's photo above-the-fold on mobile.** It's the brand.
- ✅ **Animate on scroll with IntersectionObserver, once, then disconnect.** No persistent observers, no reverse-on-scroll-up.
- ✅ **Use `<address>` for contact, `<nav aria-label>` for nav, `<main id="main">` for skip-link target.** Accessibility is part of the visual system.

### Don't

- ❌ **No drop shadows on cards.** Use borders.
- ❌ **No gradients, period.** Not on text, not on backgrounds, not on buttons. The cream-to-white shifts already provide depth.
- ❌ **No rounded corners larger than 4px.** This system reads softness through cream, not through shape.
- ❌ **No emojis in production copy.** Eyebrows, headlines, body — all clean. Emojis are okay only in admin/internal/comment contexts.
- ❌ **No font weight under 300 in body** (legibility). No font weight under 400 in any display headline (visual presence).
- ❌ **Don't italicize body copy.** Italic is exclusively a display tool here.
- ❌ **Don't use `Inter`, `Roboto`, `Arial`, or `Helvetica` anywhere.** Even as fallbacks for the body, prefer `system-ui`.
- ❌ **No countdown timers, no urgency popups, no "we noticed you're about to leave" overlays.** Anti-references are bright lines.
- ❌ **No purple, no blue, no green** as primary colors. The palette is cream/ink/gold, period.
- ❌ **No stock imagery.** Every photo must be Michael, real student outcomes, or a documented lifestyle shot.

---

*Document version: 1.0 · Generated via `/impeccable teach` from existing codebase tokens.*
