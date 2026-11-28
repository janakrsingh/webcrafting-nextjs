# Design tokens

Tokens below define the first visual-system pass. Implement as CSS custom properties or the project's equivalent, then adjust only through a reviewed design decision. Values are responsive starting points, not permission to compromise readability.

## Color

```css
:root {
  --color-orange: #FAAE2F;
  --color-dark: #171717;
  --color-warm: #F5F3EF;
  --color-white: #FFFFFF;
  --color-secondary: #777777;

  --color-text: var(--color-dark);
  --color-text-muted: var(--color-secondary);
  --color-canvas: var(--color-warm);
  --color-canvas-inverse: var(--color-dark);
  --color-border: rgb(23 23 23 / 16%);
  --color-border-inverse: rgb(255 255 255 / 24%);
  --color-focus: var(--color-orange);
  --color-on-orange: var(--color-dark);
}
```

Use the supplied brand colors as anchors. Avoid inventing a large shade palette. For status messages, add accessible semantic colors only if the interface needs them and check contrast independently. Do not use orange for small body text on warm/white backgrounds without a contrast check.

## Typography

```css
:root {
  --font-heading: "Manrope", "Arial", sans-serif;
  --font-body: "Inter", "Arial", sans-serif;
  --font-editorial: "Editorial Serif", Georgia, serif;

  --text-display: clamp(2.75rem, 7.4vw, 7rem);
  --text-h1: clamp(2.5rem, 6vw, 5.75rem);
  --text-h2: clamp(2.125rem, 4.5vw, 4.5rem);
  --text-h3: clamp(1.5rem, 2.6vw, 2.5rem);
  --text-h4: clamp(1.25rem, 1.8vw, 1.75rem);
  --text-body-lg: clamp(1.125rem, 1.35vw, 1.375rem);
  --text-body: 1rem;
  --text-small: 0.875rem;
  --text-micro: 0.75rem;

  --leading-display: 0.98;
  --leading-heading: 1.08;
  --leading-body: 1.6;
  --leading-compact: 1.35;
}
```

Use Manrope at 500–700 for headings and Inter at 400–600 for body/UI. Use editorial serif at regular weight for rare pull quotes or a short emphasized phrase. Keep long-form body at 16–18 px minimum on mobile; avoid all-caps for long labels.

## Spacing

Use a 4 px base rhythm and a restrained scale:

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
  --space-10: 8rem;
  --section-space: clamp(4.5rem, 10vw, 10rem);
  --gutter: clamp(1.25rem, 4.2vw, 4rem);
  --content-max: 90rem;
  --reading-max: 46rem;
}
```

Use smaller section spacing on mobile (`clamp(3.5rem, 14vw, 5.5rem)`). Let content density inform local spacing; do not insert blank space that separates related labels from content.

## Layout

```css
:root {
  --grid-columns: 12;
  --grid-gap: clamp(1rem, 2vw, 2rem);
  --grid-gap-mobile: 1rem;
  --radius-subtle: 0.25rem;
  --radius-control: 0.125rem;
  --line-width: 1px;
}
```

At tablet use 8 columns; mobile uses 4. Use a centered max-width container with responsive gutters. Radius tokens are intentionally subtle; default to square edges for editorial surfaces.

## Elevation and borders

Prefer border and spacing over shadows. For the floating white navigation pill and a rare overlay/control, use a quiet shadow such as `0 8px 24px rgb(23 23 23 / 10%)`. Keep a single, soft orange radial field behind the homepage hero typography as a brand-colored nod to the visual reference; do not extend glows or gradients across other sections. Avoid frosted surfaces and stacked elevation layers. Use pill geometry only for the global nav and primary/secondary action controls; content sections and image blocks stay mostly square or subtly rounded.

## Motion

```css
:root {
  --duration-fast: 160ms;
  --duration-base: 280ms;
  --duration-slow: 520ms;
  --ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-emphasized: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

Use these only for purposeful state changes. See [ANIMATION_GUIDELINES.md](ANIMATION_GUIDELINES.md) for motion patterns and reduced-motion behavior.
