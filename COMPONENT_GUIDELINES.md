# Component Guidelines

These are design and behavior requirements for the future implementation. They do not prescribe a final component API.

## Navigation

### Desktop header

- Place the approved wordmark at the left, core navigation near the center/right, and “Discuss a project” as the clear action.
- Use a clean canvas or dark treatment with no glass blur. A subtle divider may define the header edge.
- Keep header height compact enough to preserve the hero; sticky behavior is optional and should be tested for obstruction on small screens.
- Services dropdown groups Web & Commerce, Product, Brand and Growth links. Use a real accessible menu pattern with keyboard support, visible focus and predictable close behavior.

### Mobile navigation

- Provide a named menu button with expanded state; disclose navigation in a simple panel or full-height sheet.
- Ensure links and close control have generous touch targets (minimum 44 × 44 CSS px) and focus remains managed when opened.
- Avoid scroll locking that traps the user or causes page position jumps.

## Buttons and links

### Primary button

- Amber fill `#FAAE2F`, ink text `#171717`, medium/semibold label, compact horizontal padding and subtle 2–6 px corner radius.
- Hover: amber darkens slightly or ink underline/arrow shifts by a few pixels; keep text contrast strong.
- Active: small surface shift or 1 px press. Focus: high-contrast outline with offset, never color-only.

### Secondary button

- Transparent surface with ink border/text or a clear text link with underline. Use for “View work” and lower-priority actions.
- Avoid multiple equally prominent filled CTAs in one viewport.

All actions use descriptive language. Preserve browser semantics: links navigate, buttons perform actions. Do not use clickable divs.

## Typography and metadata

- Use a single H1 per page with a clear semantic heading order.
- Keep display headlines to a deliberate line count and provide manual line breaks only when the responsive result is controlled.
- Metadata (category, year, service) is small and secondary; it must remain legible and not rely on color alone.
- Avoid all-caps paragraph text and excessive letter spacing.

## Portfolio and case-study cards

- Prioritize image, project title and concise service/client metadata. Use a large crop with consistent alignment; allow selected lead project to span more columns.
- Hover may reveal a small crop/scale transition and an explicit arrow or title underline. The whole card must have an accessible focus state and a descriptive link name.
- Never display unnamed placeholder work or fabricated outcomes. If client confidentiality applies, use an approved anonymized description.

## Service cards and service sections

- Communicate service name, one concrete benefit/scope line and a route to details.
- Group related services with typographic section labels rather than nested rounded tiles.
- Use asymmetry in card size or image placement sparingly to establish hierarchy; don't make important options visually obscure.
- Show platforms (WordPress, WooCommerce, Shopify) as clear selectable offerings when they have dedicated scope pages.

## Testimonials and proof

- Use one high-quality, permissioned quote at a time or a simple list; avoid autoplay carousels.
- Show verified full name, role, organization and relevant work context only with permission. Keep punctuation and quote text exact.
- If proof is not available, use process and scope explanations rather than fabricated trust signals.

## Forms

- Use visible labels, clear required/optional markers, sensible input types, inline errors associated with fields and a live success/error announcement.
- Keep the initial form short. Ask only for information the team uses. A longer brief can follow after the initial enquiry.
- Explain what happens after submission only if the response process is confirmed. Provide email/phone alternatives and a privacy link.
- Ensure focus order, autocomplete, keyboard submission and mobile input behavior are correct.

## Images and media

- Use true source assets where possible; keep mockups faithful to real product proportions and content.
- Avoid generic stock photos, ornamental 3D blobs, invented logos and generated “office/team” scenes.
- Crop responsively with focal points tuned per breakpoint. Supply intrinsic dimensions, responsive sources and suitable compression.
- Use captions for context; use empty alt for decorative backgrounds and concise informative alt for meaningful visuals.

## Section transitions and layouts

- Alternate warm canvas, white and occasional ink sections to mark a change in story. Keep each transition tied to content purpose.
- Use thin rules, image-edge alignment, short color blocks or a typographic change as transition devices. Avoid gratuitous curved separators and floating decoration.
- Every section should have a clear start/end and enough spacing; do not force identical card rows or section heights.

## States and accessibility

- Define default, hover, active, focus-visible, disabled, loading and error states where applicable.
- Maintain visible keyboard focus; don't remove outlines without a replacement.
- Meet contrast targets (WCAG AA for text and controls), test at 200% zoom, and ensure all primary content/action works without pointer input or motion.
