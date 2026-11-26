# Website Quality Assurance Report

**Scope:** Production build and browser QA for the Webcrafting Next.js site. Browser checks ran in Chrome against the local production build on 27 November 2026.

## Summary

- No critical build, route, or browser-console errors found.
- Fixed muted text contrast that measured below WCAG AA on the page canvas.
- All 21 sitemap routes were checked at the narrow 360px and wide 1920px viewports. Each had exactly one main H1, no horizontal overflow, and no completed-but-broken image requests.
- The homepage was inspected at all requested widths: 360, 390, 430, 768, 1024, 1366 and 1920px. No horizontal overflow was observed.
- Production build, TypeScript, ESLint, SEO smoke tests and contact-handler tests passed.

## Issues found and resolved

| Issue | Resolution | Verification |
| --- | --- | --- |
| Muted text `#777` on the `#F5F3EF` canvas measured 4.04:1, below the 4.5:1 WCAG AA threshold for normal text. | Updated the muted text token and warm gray text styles to `#6B6862`. | Contrast calculations on rendered text: 5.01:1 on canvas, 4.58:1 on soft surface, and 5.55:1 on white. |
| Form error and invalid states needed responsive and accessible behavior checks. | No blocking issue found. | At 390px, submitting an empty contact form displayed six field-specific messages; fields have labels and error descriptions. |
| Navigation and interactive listing behavior needed desktop/mobile checks. | No blocking issue found. | Mobile menu opens, locks body scrolling, exposes the full navigation and closes after navigation. Desktop Services menu opens and closes with Escape. Ecommerce filter returns three projects; Insights pagination advances to page 2. |
| Sticky header scroll behavior needed verification. | No blocking issue found. | Scrolling to the page end applies the scrolled header state; returning to the top removes it. |
| Internal route and anchor integrity needed verification. | No blocking issue found. | 21 unique internal destinations returned HTTP 200; no unresolved in-page anchors were found. |

## Responsive checks

| Viewport | Homepage visual check | Route matrix |
| --- | --- | --- |
| 360px | Passed | All 21 routes passed overflow, H1 and loaded-image checks. |
| 390px | Passed; mobile form and menu exercised | Representative interaction checks. |
| 430px | Passed | Homepage layout metrics passed. |
| 768px | Passed; tablet hero inspected | Homepage layout metrics passed. |
| 1024px | Passed | Homepage layout metrics passed. |
| 1366px | Passed; desktop navigation exercised | Homepage layout metrics passed. |
| 1920px | Passed | All 21 routes passed overflow, H1 and loaded-image checks. |

## Accessibility checks

- First keyboard Tab reaches the “Skip to content” link with a visible 2px focus outline.
- Main landmarks and one H1 per route were verified across the 21-route matrix.
- Mobile and desktop navigation expose accessible names and expanded state.
- Contact fields expose labels; invalid fields expose associated messages, and form responses use status/alert semantics.
- Informative project and service images have alt text; repeated article thumbnails use empty alt text where the adjacent linked title communicates the same information.
- Reduced-motion support is present in the GSAP helpers and CSS. A browser-level `prefers-reduced-motion` emulation was not available in this run, so its rendered state was not independently exercised.
- Representative rendered contrast pairs meet 4.5:1 after the muted color correction. This was a targeted sample check, not a full automated WCAG audit.

## Performance findings

- Site photography and project imagery are WebP assets. The largest checked local image is about 95 KiB; project screenshots are smaller. `next/image` is used with responsive `sizes`; the homepage hero image is prioritized and other images use Next.js lazy loading by default.
- Inter and Manrope are locally bundled variable fonts. Their font-face CSS uses `font-display: swap`.
- Animation utilities honor reduced-motion preferences, scope GSAP to component roots, use once-only scroll reveals, and avoid large parallax or pinned workloads.
- The production output contains about 923 KiB of raw JavaScript across all emitted chunks, with the largest individual chunk about 224 KiB. This is the sum of raw build artifacts, not a per-route transfer size; compression and route-specific payloads were not measured.
- No Lighthouse or Core Web Vitals lab run was available. No LCP, CLS, INP value or performance score is claimed. Run Lighthouse and field monitoring on the deployed staging site before launch, on representative mobile hardware and networks.

## Functional and crawlability validation

- All 21 sitemap URLs returned HTTP 200 with unique titles, unique descriptions and exact self-canonicals.
- `/robots.txt` and `/sitemap.xml` returned 200; sitemap origin and API disallow rules were checked.
- Five moved URLs returned HTTP 301 and preserved the test query string.
- Article and breadcrumb JSON-LD were present on article pages; Organization JSON-LD was present on the homepage.
- Portfolio category filtering and Insights pagination were exercised in the browser.
- Contact API tests passed for mocked success, invalid payload, honeypot, rate limiting, provider error and missing configuration. The browser test covered client-side invalid states. A real enquiry email was not sent during QA.
- Browser console returned no errors or warnings during the inspected route interactions.

## Remaining checks / limitations

- Run a real-device check on iOS Safari and Android Chrome; this session tested Chrome responsive viewports only.
- Emulate `prefers-reduced-motion` in a browser and verify animation fallback visually.
- Run Lighthouse and real-user LCP/CLS/INP monitoring against the deployed staging environment. The current QA environment did not expose a validated performance-scoring tool.
- Test a valid form submission with a dedicated staging email configuration and test mailbox before launch; do not use production mail for synthetic test data.
- Validate outbound project links and WordPress-only content against the complete WordPress export. The earlier audit documents inaccessible WordPress sitemap, legal-page content and candidate service aliases.
