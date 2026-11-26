# Design Tokens

Reference tokens for the React / Next.js / TypeScript / Tailwind implementation phase. Values are CSS-ready suggestions; validate contrast and typography in the rendered design before locking them.

## Color

| Token | Value | Intent |
|---|---|---|
| `--color-accent` | `#FAAE2F` | Amber brand accent and primary CTA |
| `--color-ink` | `#171717` | Main foreground and dark surfaces |
| `--color-canvas` | `#F5F3EF` | Warm default canvas |
| `--color-white` | `#FFFFFF` | White surface/inverse foreground |
| `--color-text-muted` | `#777777` | Secondary text; review contrast on each surface |
| `--color-line` | `#D9D6D0` | Proposed warm divider/border |
| `--color-surface-soft` | `#ECE9E3` | Proposed subtle surface distinction |
| `--color-success` | `#246B4A` | Proposed form success state |
| `--color-error` | `#B42318` | Proposed error state |

Status colors are functional additions, not core brand colors. Use text and icon labels with color so states are not communicated by color alone.

## Typography families and weights

| Token | Stack | Weights |
|---|---|---|
| `--font-display` | `Manrope, Arial, sans-serif` | 500, 600, 700 |
| `--font-body` | `Inter, Arial, sans-serif` | 400, 500, 600, 700 |
| `--font-editorial` | `Instrument Serif, Georgia, serif` | 400 (optional) |

## Type scale

Fluid values use `clamp(min, preferred, max)`; adjust final values after content is placed.

| Style | Desktop / fluid size | Mobile target | Weight | Line height | Tracking |
|---|---:|---:|---:|---:|---:|
| Display XL | `clamp(3.5rem, 7.5vw, 7.5rem)` | 3.25–4rem | 600 | 0.98–1.04 | -0.055em |
| Display L | `clamp(3rem, 5.5vw, 6rem)` | 2.75–3.25rem | 600 | 1.0–1.06 | -0.045em |
| H1 | `clamp(2.75rem, 4.5vw, 4.75rem)` | 2.5–3rem | 600 | 1.02–1.08 | -0.04em |
| H2 | `clamp(2.25rem, 3.4vw, 3.5rem)` | 2–2.5rem | 600 | 1.08–1.14 | -0.035em |
| H3 | `clamp(1.625rem, 2vw, 2.25rem)` | 1.5–1.75rem | 600 | 1.15–1.22 | -0.025em |
| H4 | `clamp(1.25rem, 1.4vw, 1.5rem)` | 1.25rem | 600 | 1.2–1.3 | -0.015em |
| Lead | `clamp(1.125rem, 1.35vw, 1.375rem)` | 1.125rem | 400 | 1.5–1.65 | -0.01em |
| Body L | 1.125rem | 1.0625–1.125rem | 400 | 1.6 | 0 |
| Body | 1rem | 1rem | 400 | 1.6 | 0 |
| Body S | 0.875rem | 0.875rem | 400 | 1.5 | 0 |
| Label | 0.75–0.875rem | 0.75–0.875rem | 600 | 1.3 | 0.04–0.08em |

Use uppercase sparingly for short metadata labels only. Avoid body copy below 14 px.

## Spacing scale

4 px base unit, expressed in rem at a 16 px root size.

| Token | Value |
|---|---:|
| `space-1` | 4 px / 0.25rem |
| `space-2` | 8 px / 0.5rem |
| `space-3` | 12 px / 0.75rem |
| `space-4` | 16 px / 1rem |
| `space-5` | 20 px / 1.25rem |
| `space-6` | 24 px / 1.5rem |
| `space-8` | 32 px / 2rem |
| `space-10` | 40 px / 2.5rem |
| `space-12` | 48 px / 3rem |
| `space-16` | 64 px / 4rem |
| `space-20` | 80 px / 5rem |
| `space-24` | 96 px / 6rem |
| `space-32` | 128 px / 8rem |

## Grid and container

| Token | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Breakpoint | `≥ 1200 px` | `768–1199 px` | `< 768 px` |
| Columns | 12 | 8 | 4 |
| Gutter | 24–32 px | 20–24 px | 16 px |
| Outer margin | `clamp(32px, 5vw, 88px)` | 32–48 px | 20 px (16 px below 360 px) |
| Max container | 1440 px | 100% minus margins | 100% minus margins |
| Text measure | 68–74ch | 68ch max | 100% minus margins |

Optional fine breakpoints for implementation: 480 px (small/large phone), 768 px (tablet), 1024 px (small desktop), 1200 px (wide layout), 1440 px (max-width behavior). Use content-driven media queries as needed.

## Shape, border and image

| Token | Suggested value | Use |
|---|---:|---|
| `radius-small` | 2 px | Inputs, minimal controls |
| `radius-medium` | 6 px | Buttons/media where a corner is needed |
| `radius-large` | 10 px max | Occasional surface, not default card style |
| `border-width` | 1 px | Dividers and controls |
| `shadow` | none by default | Add only when real elevation is needed |
| Image ratios | 4:3, 16:10, 3:2 | Portfolio, case studies, editorial media |

## Motion values

| Token | Value |
|---|---:|
| `duration-fast` | 160 ms |
| `duration-standard` | 220 ms |
| `duration-reveal` | 600 ms |
| `ease-standard` | `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| `ease-emphasis` | `cubic-bezier(0.16, 1, 0.3, 1)` |

Use `prefers-reduced-motion` to disable or reduce non-essential movement. Details and limits are in `ANIMATION_GUIDELINES.md`.
