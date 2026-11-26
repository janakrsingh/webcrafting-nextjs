# Design and UX Recommendations

## Design direction

Present Webcrafting as a professional digital agency with strong visual craft, technical depth, business understanding and dependable delivery. Use confident typography, restrained color, generous spacing and real project imagery. The current text crawl cannot confirm the existing visual system; use the current brand assets as discovery inputs before selecting a new palette or type system.

## Homepage hierarchy

1. **Hero:** plain-language value proposition, a focused supporting sentence, primary “Discuss a project” CTA and secondary “View our work” link. Use one clear visual, preferably a client-approved project or custom graphic.
2. **Trust proof:** verified client marks, selected approved testimonial or factual capability proof. Omit unverified counts and ratings.
3. **Services:** grouped cards that match the business offer, with clear outcome and route for each.
4. **Selected work:** 2–4 approved examples with client, challenge/scope and deliverables; link to case studies.
5. **How we work:** concise stages and what the client receives at each stage.
6. **Why Webcrafting:** specific delivery strengths and communication expectations backed by real practice.
7. **Insights:** a small selection of current, useful articles if maintained.
8. **Final CTA/contact:** direct email/phone, short form and clear response expectation only if operationally guaranteed.

## Service page pattern

- Service-specific H1 and concise explanation of who it helps.
- Business problems addressed and scope/deliverables.
- Platform/technology options where relevant (WordPress, WooCommerce, Shopify, custom stack).
- Discovery-to-launch workflow and decision points.
- Relevant approved case studies and testimonial proof.
- FAQs that answer real buying questions (fit, integrations, migration, maintenance, timing/pricing only where the company can answer accurately).
- Strong CTA with a low-friction enquiry path.

## Navigation and responsive UX

- Keep top-level nav to Services, Work, About, Insights and Contact, plus a visible enquiry CTA.
- Use keyboard-operable service menu with clear focus, escape behavior and touch-friendly mobile disclosure.
- Make phone/email clickable and keep contact routes reachable without relying on animation.
- Support small screens with readable line lengths, large tap targets, no horizontal overflow and project images that retain context.

## Motion and implementation fit

GSAP/ScrollTrigger can add restrained entrance or storytelling motion to selected work and process sections. Keep essential information available without animation, avoid scroll hijacking and excessive pinned scenes, and implement reduced-motion alternatives. Lazy-load non-critical media, avoid animating layout-heavy properties, and test keyboard/touch behavior and performance on mobile. Motion should not delay first content or the enquiry CTA.

## Accessibility, performance and SEO UX

- Semantic landmarks and heading hierarchy; descriptive link text; visible focus states; accessible forms with labels and errors.
- Verify color contrast, image alt text (decorative images empty alt), keyboard operation, screen-reader announcements and reduced-motion behavior.
- Use appropriately sized responsive images, modern formats and explicit dimensions to reduce layout shift.
- Provide unique page titles/meta descriptions, one clear H1, internal links, breadcrumbs on deep routes where useful, canonical URLs and structured data only for verified facts.

## Visual audit items to check against the live rendered site

The content-only crawl cannot establish actual styling. During design discovery, capture desktop/tablet/mobile pages and specifically inspect menu behavior, hero contrast, section density, image crops, testimonial carousel controls, animation timing, form usability, footer links, loading behavior and accessibility. Compare actual results with the structural risks described in `WEBSITE_AUDIT.md`.
