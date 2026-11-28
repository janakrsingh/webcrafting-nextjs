# SEO and performance implementation report

**Run date:** 2026-11-28
**Target:** local Next.js production build at `http://127.0.0.1:3015/`
**Lighthouse:** CLI with the installed Google Chrome binary; standard mobile simulation and Lighthouse desktop preset. Scores are from this local production build, not from the live WordPress site or deployed production hosting.

These Lighthouse measurements were captured before the final keyboard-menu focus animation adjustment. They remain actual measurements of the earlier local candidate, not scores for the final candidate; rerun against staging before release.

## Lighthouse results

| Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 98 | 100 | 100 | 100 | 0.9 s | 0.9 s | 180 ms | 0 | 1.5 s |
| Desktop | 100 | 100 | 100 | 100 | 0.3 s | 0.3 s | 10 ms | 0 | 0.5 s |

Lighthouse reports an estimated **29 KiB** unused JavaScript opportunity for the homepage on both profiles. GSAP and the interactive header are retained for the approved animation/navigation behavior; this bundle opportunity remains for a separate JavaScript splitting pass.

The earlier mobile run exposed contrast, accessible-name and missing favicon issues. Text now uses a darker accessible secondary-text token while the approved `#777777` secondary brand token remains available; the wordmark uses its visible text as its link name, and a local SVG favicon is declared. Final Lighthouse reports no console errors and the final category scores above.

## Automated production crawl

`npm run test:seo` runs the production build, starts `next start`, then checks:

- **24 page routes**: 8 primary/legal pages, the Development category, 5 services, 4 articles and 6 project detail pages.
- **28 unique internal links**, each resolving without a 4xx/5xx response.
- Exactly one matching canonical per page; trailing-slash normalization returns HTTP 308 directly to the canonical path.
- Unique titles and descriptions for indexable pages, Open Graph and Twitter metadata, exactly one H1, image `alt` attributes and parseable JSON-LD.
- `/sitemap.xml`, `/robots.txt`, and the declared favicon.
- Privacy, terms and incomplete case-study pages remain excluded from the sitemap while marked `noindex`.

Additional checks passed: `npm run lint`, `npm run typecheck`, and `npm run build`.

## Implemented

- Page-specific title, description, canonical, Open Graph and Twitter metadata, emitted via Next.js Metadata API.
- Static `/sitemap.xml` of verified indexable routes and `/robots.txt` that allows public pages, disallows `/api/`, and points to the sitemap.
- Server-rendered Organization JSON-LD with verified name, URL, company contact and Mumbai locality; Service JSON-LD on service details; Article JSON-LD on article details; BreadcrumbList matching rendered breadcrumbs.
- Server-rendered semantic content. Metadata routes and data-driven service/article/project detail routes are pre-rendered with Next.js static generation.
- Local Next Image delivery for page imagery, with below-the-fold homepage portfolio media left lazy-loaded; local Manrope/Inter variable fonts via `next/font/local` and `font-display: swap`.
- Consistent trailing slash routing. No content-changing redirect was guessed where the legacy destination equivalence could not be verified.

## Source migration gaps

- The current public Insights listing exposes “Designing for Impact: Creating UI/UX Products That Solve Real Problems” dated 09-01-2026. The complete source permalink/body/media were not available during this pass; it remains an explicit migration task and is not replaced with invented content. See [SEO_MIGRATION.md](SEO_MIGRATION.md) and [URL_REDIRECTS.md](URL_REDIRECTS.md).
- The production sitemap, robots file, redirect export, canonical crawl and Search Console indexed URL export were not available through the source inspection path. The standalone route inventory is evidence-based but is not certified as a complete index census.
- Lighthouse ran only against local build output. Deployed CDN/image transformations, production caching, TLS, real user data, Search Console indexing and field Core Web Vitals still require a staging/production review after deployment approval.
