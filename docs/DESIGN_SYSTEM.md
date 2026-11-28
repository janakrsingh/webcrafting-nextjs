# Webcrafting Digital Agency — Visual System

## Creative direction

Build a premium editorial identity for a Mumbai digital agency: confident, tactile, image-led, and precise. The experience should feel art directed like a design journal, with clear commercial purpose. Use oversized typography, asymmetric composition, deliberate negative space, and a small number of distinctive orange interventions. Let real project imagery and typography carry the visual interest.

Avoid default agency patterns: no generic purple gradient hero, ornamental 3D objects, glass panels, repeated same-size card grids, or rounded container around every section. The Amostify reference refresh uses one restrained, abstract orange light field in the opening hero, expressive scale, and a compact floating navigation pill. Keep those treatments specific to the opening and key controls; Webcrafting's orange, dark, warm and white brand palette remains in place. Do not use Amostify's logo, copy, imagery, or exact layouts, and do not claim client results, project work, or capabilities that are not present in approved Webcrafting content.

## Brand foundations

| Token | Value | Role |
|---|---|---|
| Orange | `#FAAE2F` | Calls to action, small highlights, section numbering, active states |
| Dark | `#171717` | Main type, dark surfaces, footer |
| Warm | `#F5F3EF` | Main canvas and editorial neutral sections |
| White | `#FFFFFF` | Contrast canvas, image negative space, text on dark |
| Secondary | `#777777` | Supporting copy, metadata, quiet labels |

Use Manrope for headings and Inter for body/interface text. An editorial serif may appear sparingly in pull quotes or a single phrase within a headline. Keep it a supporting voice, not a second full typography system. Load licensed/self-hosted font files with robust fallbacks.

## Art direction

- **Composition:** Use a 12-column desktop grid with intentionally unequal spans. Align some elements to the grid and let one image or headline break its edge. Preserve a clear reading order.
- **Scale:** Headlines can occupy a large part of the viewport, but must wrap intentionally and remain readable at every width. Pair a bold statement with a short supporting paragraph and one clear action.
- **Imagery:** Prefer approved project photography, screenshots, people, process details, and environmental context. Use high-resolution crops with a chosen focal point. A single dominant image is stronger than a collage of generic tech imagery.
- **Color:** Warm background is the default canvas. Use orange in small, high-value moments. Dark sections should create pacing and contrast, not turn every section into a black panel.
- **Rules and framing:** Use thin neutral rules, alignment, whitespace, crop edges, and typographic scale to organize content. Borders should clarify grouping or interaction.
- **Editorial detail:** Section numbers, captions, dates, category labels, and short metadata can add a journal quality when they improve orientation. Avoid decoration without meaning.
- **Shape:** Favor square or subtly softened image corners. Avoid pill-heavy controls and large rounded card shells. Use a consistent, modest radius only where it improves usability.

## Page rhythm

The homepage should move between contrasting compositions rather than repeating a template: a strong opening statement, a focused agency introduction, service editorial spreads, featured work with large imagery, proof/testimonials, process, insights, and a decisive contact section. Each section needs one clear purpose and a distinct layout, while sharing the same grid, type scale, spacing rhythm, and color rules.

Service pages should lead with the specific service and its value, then show verified scope, process, relevant work, and a contact action. Portfolio pages should privilege the work: large image, clear project facts, context, approach, and evidence only where approved. Article pages should prioritize legibility, a clear title/deck/byline/date/category, controlled reading width, and supporting imagery.

## Responsive rules

### Desktop (≥ 1200 px)

- Use a 12-column grid, with generous side margins and a maximum content width around 1440 px.
- Use asymmetry deliberately: common image/text spans can be 7/5 or 8/4 columns, with selected elements offset by one or two columns.
- Allow display headlines to reach roughly 88–112 px when the words and viewport support it; use fluid sizing and authored line breaks only where they survive translation/content changes.
- Keep editorial body copy around 60–75 characters per line; use wider measures only for short intros or metadata.
- Keep navigation concise and provide a clear, persistent contact action.

### Tablet (768–1199 px)

- Shift to 8 columns or a flexible 6–8 column grid; reduce side margins and column gaps proportionally.
- Preserve asymmetry with simpler spans (5/3 or 4/4), not by shrinking desktop layouts mechanically.
- Reduce display size to approximately 56–80 px as needed; prevent headlines from crowding imagery or navigation.
- Stack complex service and project compositions when that improves scanning. Keep important image and copy relationships intact.
- Collapse navigation at the point where labels no longer fit comfortably; maintain a visible contact route.

### Mobile (< 768 px)

- Use a 4-column grid with 20–24 px side margins; allow full-bleed image moments where crop and context remain clear.
- Convert asymmetric desktop layouts into a deliberate vertical sequence. Keep headings before supporting copy and imagery in an order that reads naturally.
- Use fluid display typography, generally 40–60 px, and keep headlines to a manageable number of lines. Avoid forcing desktop line breaks.
- Keep paragraphs at readable sizes and line lengths; use 16–18 px body type and comfortable line spacing.
- Make navigation, contact actions, and interactive targets easy to reach with a thumb. Use a menu overlay only if it remains fast, legible, and keyboard/screen-reader accessible.
- Do not hide essential proof, service information, or calls to action solely to shorten the page.
- Check image focal points at narrow crops; provide art-directed mobile crops when the subject would otherwise disappear.

## Accessibility and quality bar

Maintain WCAG AA contrast for text and controls; the orange is an accent and may not support small text against warm or white backgrounds. Include visible keyboard focus, semantic headings, descriptive links, reduced-motion support, meaningful alt text, and adequate touch targets. Use color, position, and type together to communicate state. Check zoom and text reflow without horizontal scrolling.

## Approval boundary

This document defines the visual direction only. Build implementation after design approval and after confirming the approved content and asset inventory.
