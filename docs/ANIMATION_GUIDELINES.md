# Animation guidelines

Motion should make the interface feel considered and help users understand state or spatial relationships. It should support editorial pacing, not compete with the work or delay content.

## Principles

- Keep movement quiet, brief, and tied to an action or meaningful entrance.
- Prefer opacity and small positional changes. Use scale only for image crops or direct feedback, and keep it subtle.
- Animate only `transform` and `opacity` when possible to preserve smooth rendering.
- Keep primary content visible without waiting for an animation or scroll trigger.
- Avoid looping decoration, parallax as a default, cursor followers, springy overshoot, animated gradients, and scroll-jacking.
- Respect `prefers-reduced-motion: reduce` by removing nonessential movement and preserving state changes immediately.

## Timing

Use the motion tokens from [DESIGN_TOKENS.md](DESIGN_TOKENS.md): 160 ms for small control states, 280 ms for ordinary transitions, and up to 520 ms for a deliberate large image or section transition. Use a smooth ease-out curve without bounce. Keep repeated/sequence delays short and limited to a small number of elements.

## Approved patterns

### Interaction feedback

Buttons and links may change underline position, opacity, or a small icon offset on hover/focus. Make the state immediate and visible. Do not make essential interaction feedback hover-only.

### Image reveal

Use an optional restrained clip or crop reveal when a project image enters the viewport. Keep the final image visible if scripts fail, motion is reduced, or the user loads the page mid-scroll. Avoid scaling from tiny to full size.

### Editorial entrance

For a few hero or section elements, use a short fade with a small vertical movement (approximately 8–16 px). Use once per page view, not on every repeated card. Keep headings readable while the transition runs.

### Navigation and overlays

Menus and dialogs may fade/translate over 160–280 ms. Ensure focus management and Escape behavior work independently of the visual transition. On reduced motion, show/hide immediately.

### Carousels

Use only when the content count and context justify one. Provide labeled previous/next controls, keyboard operation, visible active state, and pause controls for autoplay. Prefer no autoplay for testimonials or editorial content; if autoplay is essential, stop it on user interaction and honor reduced motion.

## Desktop, tablet, mobile

- **Desktop:** Use motion sparingly to accent large image transitions and pointer/keyboard feedback. Avoid scroll animation on every section.
- **Tablet:** Preserve the same interaction model, but reduce large movement and avoid layered parallax.
- **Mobile:** Keep transitions short, avoid hover-dependent cues and heavy scroll effects, and prioritize tap feedback. Do not animate layout in a way that shifts content under the user's finger.

## Accessibility and performance

Use CSS or the platform's native animation support; avoid adding a motion library for a handful of simple transitions. Avoid animating width, height, top/left, or large blur filters. Keep focus indicators stable and visible. Test keyboard use, screen readers, reduced-motion settings, slow devices, and pages with JavaScript disabled. No essential content may depend on an animation event to become visible.
