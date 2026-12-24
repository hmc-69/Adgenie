---
name: "AdGenie 2.0 — Editorial Creative Studio"
description: "A warm-paper, Swiss-grid design system pairing Instrument Serif editorial display typography with DM Sans UI precision and restrained terracotta accents."
---

## Overview

AdGenie 2.0 is a contemporary creative studio and AI-powered advertising workspace designed for marketing teams, brand directors, and agencies. The interface steps back into a composed, warm-paper editorial grid so actual advertisement previews, product photography, and brand assets command visual attention.

- **Brand personality:** Composed, editorial, tactile, and intelligent—combining the typographic authority of a modern design monograph with the precision of professional creative software.
- **Target audience:** Businesses, marketing professionals, content creators, and advertising agencies managing multi-brand campaigns.
- **Visual direction:** Warm alabaster paper surfaces, crisp hairline structural rules, restrained obsidian-pine primary actions, and a single terracotta accent used sparingly for editorial emphasis and high-priority calls to action.

## Colors

The palette anchors the workspace on warm alabaster paper (`#FAF9F7`) and pure studio white (`#FFFFFF`) so colorful campaign photography and generated ads remain the focal point. Deep obsidian pine (`#1C332B`) serves as the primary action ink, while a restrained terracotta vermilion (`#AA351D`) marks editorial italics, active indicators, and key creative highlights. Functional status colors (`success`, `warning`, `error`) are strictly reserved for campaign states, evaluation scores, and system feedback.

```yaml
colors:
  primary: "#1C332B"
  on-primary: "#FFFFFF"
  primary-container: "#CEE9DC"
  on-primary-container: "#061E17"
  secondary: "#AA351D"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFEDE9"
  on-secondary-container: "#640E00"
  tertiary: "#422824"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFEDEA"
  on-tertiary-container: "#2C1512"
  background: "#FAF9F7"
  on-background: "#1A1C1B"
  surface: "#FAF9F7"
  surface-dim: "#E9E8E6"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F4F3F1"
  surface-container: "#EFEEEC"
  surface-container-high: "#E9E8E6"
  surface-container-highest: "#E3E2E0"
  on-surface: "#1A1C1B"
  on-surface-variant: "#424845"
  surface-variant: "#DEE4DF"
  outline: "#727975"
  outline-variant: "#C2C8C4"
  inverse-surface: "#1A1C1B"
  inverse-on-surface: "#FAF9F7"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
```

## Typography

Typography is the primary architectural element of AdGenie. **Instrument Serif** carries expressive editorial statements, landing headlines, and selective italic emphasis. **Geist** handles all interface text, navigation, toolbars, forms, tables, and body content with crisp Swiss legibility. **Geist Mono** is reserved sparingly for technical metadata, hex values, dimensions, timestamps, and keyboard shortcuts.

Icons: Lucide

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Serif"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Instrument Serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 52px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Instrument Serif"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Geist"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-sm:
    fontFamily: "Geist"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The system uses a strict **8-point spacing scale** (with a 4px half-step for compact toolbar controls). Marketing pages use a 12-column Swiss editorial grid (`max-w-[1360px]`) with crisp 1px horizontal rules dividing bands. The application workspace uses a collapsible 240px left sidebar paired with a 56px top utility bar, optimized for `1366×768` laptop viewports as well as wide studio displays, collapsing cleanly to a drawer on tablet and mobile.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-lg: 72px
  page-margin: 32px
```

## Elevation & Depth

AdGenie follows a **flat, rule-divided editorial surface** model. Hierarchy is established through tonal surface steps (`surface` `#FAF9F7` → `surface-container-low` `#F4F3F1` → `surface-container-lowest` `#FFFFFF`) and crisp 1px `outline-variant` (`#C2C8C4`) hairline borders rather than drop shadows or floating cards. Lightweight ambient shadows are reserved exclusively for transient overlays such as dropdown menus, tooltips, and command palettes. Glassmorphism and backdrop blurs are strictly avoided.

## Shapes

Corner radii are restrained and moderately rounded, keeping creative canvases and advertisement plates crisp while giving interactive controls tactile refinement.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and studio-calibrated. UI state transitions (hover, focus, tab switches, sidebar collapse) complete within 150ms–200ms using `transform`, `opacity`, and `color` only. Panel entrances decelerate smoothly over 220ms. Looping decorative animations are prohibited, and `prefers-reduced-motion` is respected across all views.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, knowledgeable, and studio-calm. Write like a senior creative director—clear, concise, and free of AI hype ("Seamlessly", "Revolutionize", "Magic").
- **Capitalisation:** Sentence case for all UI headings, navigation items, and form labels; Title Case only for proper brand/campaign names (`StrideX`, `Run Beyond Limits`).
- **Button and action labels:** Action-oriented verb phrases naming the outcome (`Create Campaign`, `Generate Image Ad`, `Review Creative`, `Export CSV`).
- **Numbers, dates, and units:** Use `tabular-nums` for all metrics, budgets, and timestamps. Format campaign budgets and revenue in Indian Rupees (`₹1,25,000`). Clearly distinguish simulated AI predictions from observed historical metrics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts

- **Do** let advertisement previews, product photography, and brand assets carry the visual color and energy.
- **Do** use `Instrument Serif` selectively for editorial statements, landing headlines, and greetings, with italic emphasis on key words.
- **Do** use crisp 1px hairline borders and generous whitespace to organize information instead of wrapping every metric in a heavy card.
- **Don't** use glassmorphism (`backdrop-blur`), neon glows, purple-blue AI gradients, or sparkle icons on every AI feature.
- **Don't** use emojis as navigation icons; use `Lucide` outline icons consistently.
- **Don't** use oversized bold headings in functional workspace screens.
