# TechPulse Design System (`DESIGN.md`)

Inspired by [pbakaus/impeccable](https://github.com/pbakaus/impeccable) principles to eliminate generic AI SaaS patterns and establish an authentic editorial technology publication aesthetic.

## 1. Typography
- **Display / Headlines**: `Newsreader` (serif, optical sizing, `text-wrap: balance` to prevent orphan last lines)
- **UI / Body**: `Plus Jakarta Sans` (clean humanist sans-serif for navigation, controls, and summaries)
- **Metadata / Kickers / Timestamps**: `JetBrains Mono` (tabular numerals, uppercase tracking for source, category, and timestamps)

## 2. Color System (OKLCH Tinted Neutrals)
### Dark Editorial (Default)
- `--tp-bg`: `oklch(0.135 0.012 252)` (deep ink-navy canvas)
- `--tp-surface`: `oklch(0.17 0.014 252)` (elevated editorial surface)
- `--tp-surface-hover`: `oklch(0.20 0.015 252)`
- `--tp-border`: `oklch(0.26 0.014 252)` (hairline rule)
- `--tp-text`: `oklch(0.95 0.006 85)` (warm off-white ink)
- `--tp-text-muted`: `oklch(0.68 0.012 252)` (high-contrast secondary ink)
- `--tp-accent`: `oklch(0.66 0.19 252)` (electric cobalt)

### Light Editorial (Newsprint)
- `--tp-bg`: `oklch(0.98 0.006 85)` (warm newsprint paper)
- `--tp-surface`: `oklch(0.995 0.003 85)`
- `--tp-surface-hover`: `oklch(0.955 0.008 85)`
- `--tp-border`: `oklch(0.87 0.009 85)`
- `--tp-text`: `oklch(0.17 0.015 252)`
- `--tp-text-muted`: `oklch(0.45 0.015 252)`
- `--tp-accent`: `oklch(0.49 0.20 255)`

## 3. Structural Rules & Anti-Patterns Avoided
- **No generic rounded-2xl SaaS cards everywhere**: Use hairline rules, sharp/subtle radii (`2px`–`6px`), and editorial dividers.
- **No purple-to-blue gradients or glowing shadows**: Color is strictly functional (canvas, ink, hairline, cobalt action).
- **No floating badges over photography**: Keep article images clean; place source and category metadata in a typographic kicker line above the headline.
- **Asymmetric editorial hierarchy**: Lead story + numbered wire/briefs rail on Home, rather than a uniform 3-column grid.
