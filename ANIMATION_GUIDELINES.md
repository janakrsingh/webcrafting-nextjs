# Animation Guidelines

## Purpose

Use animation to reveal hierarchy, connect editorial sections and add polish to interaction. The website must remain fully understandable and usable if all non-essential motion is removed. Animation supports the professional design and reliable-delivery positioning; it does not become the product.

## Motion character

- Calm, deliberate, short-distance and tied to a clear trigger.
- Prefer opacity and transforms over animating layout dimensions or expensive visual filters.
- Use one motion idea per section. Keep timing consistent with `DESIGN_TOKENS.md`.
- Avoid bouncing, elastic easing, cursor-following decoration, perpetual loops, scroll hijacking and excessive parallax.

## Recommended uses

| Element | Treatment | Guidance |
|---|---|---|
| Header/menu | Fade or short vertical reveal | Trigger on open; maintain immediate keyboard response |
| Text/image entrance | Small opacity + 12–24 px y movement | Once per section; stagger only a few meaningful items |
| Portfolio image | Crop/scale to at most 1.02–1.03× on hover | Keep title and link feedback visible on touch/focus |
| Link/button | Underline draw, 2–4 px arrow movement or subtle color shift | 160–220 ms; no delayed action |
| Section transition | Simple mask/clip reveal only when it conveys a real image transition | Use sparingly; avoid masking text in a way that harms readability |
| Scroll-linked storytelling | Optional one short project feature sequence | Never pin a long page; provide a natural-flow fallback |

## GSAP and ScrollTrigger implementation principles

- Register and scope GSAP effects to the relevant component lifecycle; clean up animations and ScrollTriggers when a component unmounts or route changes.
- Prefer `gsap.context()` or an equivalent scoped cleanup pattern and avoid duplicate trigger creation during development rendering.
- Use `ScrollTrigger` for a small number of viewport-based reveals, not every heading and card. Batch repeated elements where appropriate.
- Set trigger start/end points with responsive intent; refresh after image/font/layout changes when necessary.
- Keep text in the accessible DOM and avoid leaving content hidden if JavaScript fails. Progressive enhancement should reveal content by default.
- Use `will-change` only during active animation and remove it afterward; avoid persistent GPU promotion on many elements.
- Test route transitions, resize, orientation change, browser zoom and reduced-motion behavior.

## Accessibility and reduced motion

- Respect `prefers-reduced-motion: reduce`. Remove scroll-linked movement, parallax, stagger and large transforms; use immediate display or a brief opacity change where helpful.
- Never make essential instructions, labels, status, navigation or action availability depend on animation.
- Avoid flashing, rapid scaling and motion that can cause disorientation. Provide pause/stop for any auto-running content (prefer no auto-running content).
- Maintain focus and screen-reader order independent of visual movement.

## Performance and QA limits

- Animate `transform` and `opacity` where possible. Avoid continuous filters, large blur, layout thrash and simultaneous large media transforms.
- No animation should delay meaningful paint or the primary CTA. Load non-essential animation code only where needed.
- Review at 60 Hz mobile devices, low-power conditions, touch-only input and with motion disabled. Ensure no content flashes hidden before JavaScript initializes.
- Capture a reduced-motion and mobile QA pass for every scroll-linked scene before release.
