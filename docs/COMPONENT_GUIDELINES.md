# Component guidelines

Component rules carry the premium editorial direction into the interface without flattening every page into the same layout. Compose flexible sections from content, imagery, and metadata; avoid a generic collection of identical cards.

## Site shell

### Header

- Keep the agency wordmark clear and compact. Use a restrained navigation row with the primary sections and one distinctive contact action.
- Desktop: use a compact floating white pill with comfortable horizontal spacing, clear active-route states, and a dark, rounded contact action. Keep it visually light and within the main content width.
- Tablet: reduce navigation spacing and move to a menu when labels become crowded.
- Mobile: use a concise menu button with an explicit accessible name, visible focus, and a clear open/close state. Keep the contact action discoverable.
- A sticky header is optional; if used, keep its height modest and avoid covering anchor targets.

### Footer

Use a dark, high-contrast closing composition with contact information, concise navigation, legal links, and social links only where verified. Make the contact details selectable and use correct `tel:`/`mailto:` links. Avoid unsupported office address or social account claims.

## Content components

### Hero / opening spread

- Use a specific, approved headline, short deck, clear actions, and an image or typographic composition with a strong focal point. The homepage may use an oversized centered headline and one restrained orange abstract light field; other page heroes should stay distinct and content-led.
- Desktop can use an asymmetric 7/5 or 8/4 layout, image bleed, or headline overlap where reading remains unambiguous.
- Tablet simplifies the spans and reduces type before stacking.
- Mobile stacks headline, deck, action, then imagery according to narrative; retain a strong first-screen hierarchy.
- Avoid video autoplay, decorative UI mockups, and unsupported performance claims.

### Section heading

Pair a large heading with a short eyebrow, number, or category only when it helps navigation. Keep the eyebrow quieter than the heading and use orange sparingly. On mobile, stack these elements; do not shrink headings into tiny desktop-style labels.

### Service editorial section

Present one service at a time or in a deliberately varied sequence. Use a service name, short description, concise scope list, and relevant image. Desktop may place copy and image in unequal columns; alternate composition for rhythm. Tablet reduces overlap and column offsets. Mobile uses a clean vertical sequence with simple dividers between services. Avoid five identical rounded cards.

### Project feature / case study

Lead with approved project imagery and the project name. Follow with verified client/industry, scope, challenge, approach, and measurable outcome when available. Use a large lead image and varied supporting gallery sizes. Tablet can reduce gallery complexity; mobile stacks images with consistent captions. When facts are missing, omit the field rather than filling with generic claims.

### Testimonial

Use a pull-quote composition with visible attribution and affiliation. Keep the quote itself readable and distinct; serif accent is optional. Use a carousel only when multiple quotes need navigation and all controls are accessible; otherwise place a small number of quotes directly in the page flow. Avoid fake star ratings, portrait placeholders, or logo use without approval.

### Process / capability list

Favor numbered steps, a timeline, or editorial list with a clear reading path. Desktop can place steps across a row or along a vertical rule. Tablet uses fewer columns; mobile stacks steps and preserves numbering. Do not turn every step into a floating card.

### Article card and article body

An article preview should show a relevant image, category, title, date and optional excerpt. Use varied image proportions or editorial rows rather than a uniform card matrix. Make the whole title area a clear link and provide visible focus. Article body should use a narrow reading measure, semantic heading levels, lists, quotations, and inline media with captions where appropriate.

### Contact call to action

Use a high-contrast closing moment with one plain invitation, direct contact route, and optional form if the actual form behavior is verified. Desktop can use oversized type with the contact route in an offset column; tablet simplifies; mobile keeps the action and contact details immediately reachable. Form controls should have persistent labels, validation text, and a clear success/error state.

## Controls

### Buttons and links

- Use a dark pill button with white text for the primary action, switching to Webcrafting orange on hover; secondary actions can be a restrained outline pill or text link with a small arrow detail.
- Use sentence case, direct verbs, and descriptive labels. Avoid “Learn More” when the destination can be named.
- Provide hover, focus-visible, active, disabled, and loading states where relevant. Do not rely on color alone.
- On mobile, provide comfortable touch targets (minimum 44 × 44 CSS px) and allow actions to wrap or stack without clipping.

### Navigation menu

If a mobile menu opens over content, trap focus while open, return focus on close, close on Escape, and expose expanded state. Ensure links are reachable with keyboard and assistive technology.

### Forms

Use clear labels, concise help, appropriate input types and inline errors. Preserve entered values after validation errors. Do not promise delivery or success until the real form endpoint and response state are implemented.

## Responsive behavior

At each breakpoint, recompose content for reading order rather than merely reducing widths. Keep the same hierarchy and meaning across desktop, tablet and mobile. Use art-directed image sources when the crop changes materially. Prevent horizontal overflow, maintain minimum type sizes, and test long headings, names, and translated/expanded text.
