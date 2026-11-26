# Webcrafting Digital Agency — Visual Design System

**Status:** Phase 2 design specification; no website implementation included.
**Brand character:** established, confident, editorial, precise, technically capable and approachable.

## 1. Creative concept

Build a warm editorial canvas around near-black typography, disciplined Swiss-style alignment and one unmistakable amber accent. The composition should feel like a considered creative technology studio: strong headlines, asymmetric but intentional grids, large real project imagery and generous quiet space. Avoid decorative complexity that competes with the work.

Use the identity colors supplied by the client: amber `#FAAE2F`, dark `#171717`, warm background `#F5F3EF`, white `#FFFFFF`, and secondary text `#777777`. Use dark ink as the main text color, warm background for long-form and editorial sections, white for contrast and amber for selected emphasis and key actions. Amber is an accent, not a page-wide wash.

## 2. Design principles

1. **Lead with clarity.** A visitor should understand the agency's work, its relevance to their business and the next step quickly.
2. **Let work carry the visual weight.** Use approved client photography, real interfaces and carefully built product mockups. Never imply a mockup is a shipped client project.
3. **Create rhythm through composition.** Alternate calm text-led sections with image-led, split-grid and full-bleed moments; do not repeat the same card grid on every section.
4. **Use a precise typographic hierarchy.** Manrope provides clear, contemporary display hierarchy; Inter keeps long text readable. Use an editorial serif sparingly for a quote or short phrase, only if a licensed, available font is selected.
5. **Keep motion subordinate.** Motion may reveal relationships and guide attention, but content and navigation must work without it.

## 3. Color roles

| Role | Token | Value | Use |
|---|---|---|---|
| Primary accent | `color.accent` | `#FAAE2F` | Primary CTA surface, small highlights, active indicators |
| Primary dark | `color.ink` | `#171717` | Main text, dark backgrounds, high-contrast controls |
| Main canvas | `color.canvas` | `#F5F3EF` | Default editorial page and section surface |
| White | `color.white` | `#FFFFFF` | Image framing, cards and clean contrast sections |
| Secondary text | `color.text-muted` | `#777777` | Supporting copy when contrast remains accessible |

Define functional neutrals from the supplied palette rather than introducing competing brand hues: `color.line` as a subtle warm gray border; `color.surface-muted` as a restrained variation of the canvas; `color.ink-inverse` as white. Validate every text/background pairing against WCAG contrast targets before release; the supplied secondary text may need to be darkened for small text on warm canvas.

## 4. Typography

- **Display and headings:** Manrope, weights 500–700. Use crisp, compact leading and modest negative tracking at display sizes.
- **Body and interface:** Inter, weights 400–600. Favor comfortable line length and open leading.
- **Optional editorial voice:** a licensed serif such as Instrument Serif or a comparable editorial family, used for one short pull quote or a selective accent only. The design must remain complete if it is omitted.
- Load variable font files locally where licensing allows; otherwise use a vetted font provider with `font-display: swap`, sensible fallbacks and minimal font weights.

See `DESIGN_TOKENS.md` for responsive scale, line heights and weights.

## 5. Layout, grid and spacing

- Desktop uses a 12-column grid with a consistent outer margin and a 20–32 px gutter depending on viewport. Let selected editorial elements span 5/7 or 4/8 column pairings.
- Tablet uses 8 columns; mobile uses 4 columns with a 20 px minimum side gutter at narrow widths.
- Content container maximum: 1440 px. Reading text maximum: about 68–74 characters per line. Wide portfolio media can exceed reading width while staying aligned to the grid.
- Use a 4 px base spacing scale. Section padding should be generous but responsive; not every section needs identical vertical height.
- Use asymmetry through column spans, image crops and whitespace, not arbitrary offsets that weaken alignment.

## 6. Components and application

- **Navigation:** restrained wordmark, short top-level links, clear selected/focus state and a persistent project enquiry CTA. Desktop service menu should be grouped by offering; mobile menu should be a simple disclosure with large tap areas.
- **Buttons:** primary dark-on-amber, secondary dark outline or text link, and inverse white-on-dark where needed. Clear labels, visible focus and comfortable hit targets.
- **Cards:** square or lightly rounded corners; avoid pill-shaped containers and high-radius dashboard styling. Use cards only when they help scanning. Portfolio cards emphasize image and project title, not decorative chrome.
- **Forms:** simple stacked labels, clear optional/required status, visible validation and success feedback; no placeholder-only labels.
- **Section transitions:** change surface color, image scale/crop, grid alignment or typographic density. Use simple rules and overlap only when it improves meaning.

Refer to `COMPONENT_GUIDELINES.md` for detailed behavior.

## 7. Image art direction

- Prioritize original project screenshots, live-site captures, product photography and documented team/business imagery approved for publication.
- Use large landscape or cinematic crops for selected work; use device mockups only where the interface benefits from context. Keep mockups believable, with correct perspective and restrained framing.
- Preserve image quality and meaningful UI detail. Avoid generic stock imagery, generated people/office imagery, invented customer logos and fabricated portfolio screens.
- Establish repeatable image ratios (e.g. 4:3 for cards, 16:10 for case study hero) but allow deliberate exceptions where the project warrants it.
- Use specific alt text for informative visuals, empty alt for decorative media, and captions/credits where required.

## 8. Responsive behavior

Design mobile layouts as intentional compositions, not compressed desktop layouts. Stack asymmetric columns in a deliberate reading order; keep project imagery prominent, line lengths short, controls reachable and the primary action visible. Tables/tool lists should not overflow. Avoid pinned scroll scenes and animation that blocks access to content on touch devices.

Breakpoints are specified in `DESIGN_TOKENS.md`; use content-driven adjustments and test between breakpoint values, not just at them.

## 9. Interaction and animation

Use refined hover states: subtle contrast, underline movement, image crop/scale changes under 1.03×, and clear active/focus feedback. Prefer transitions in the 160–260 ms range for interface responses. Larger reveal motion should be rare and follow `ANIMATION_GUIDELINES.md`.

## 10. Quality bar

Before approval, review key pages at mobile, tablet and desktop widths; verify contrast and keyboard behavior; check real asset rights and image sharpness; and confirm that hierarchy survives with motion disabled. The visual system should make work and decision-making easy, with no unverified proof points or claims.
