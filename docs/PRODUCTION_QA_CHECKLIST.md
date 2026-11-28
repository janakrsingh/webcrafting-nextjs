# Production readiness QA checklist

**Status:** Local release-candidate checks pass as of 2026-11-28. Staging and production checks remain pending. Nothing in this checklist authorizes production DNS or WordPress cutover.

## Automated release checks

Run these exact commands against the candidate commit and retain CI output:

```bash
npm ci
npm run build
npm run lint
npx tsc --noEmit
npm run test:seo
npm run test:enquiry:e2e
```

The SEO crawl checks 24 current route paths, 28 internal links, status codes, unique indexable titles/descriptions, canonical URL/slash consistency, H1s, image alts, OG/Twitter metadata, JSON-LD, sitemap and robots. The enquiry E2E uses a local SMTP sink and tests client route availability, server validation, same-origin rejection, honeypot, SMTP notification formatting and in-process rate limiting.

## Browser QA matrix

Record actual viewport, browser/OS, build SHA, result and defect ID for each run:

| Surface | Minimum viewport | Checks |
|---|---:|---|
| Desktop | 1440 × 900 | Header/navigation, service menu, every route, hero and section layout, project/article links, footer, enquiry form, console/network errors, GSAP scroll/hover/reduced-motion behavior. |
| Tablet | 768 × 1024 and 1024 × 768 | Navigation collapse/expansion, line wrapping, grids and image crops, no horizontal overflow, touch targets and footer layout. |
| Mobile | 390 × 844 and 360 × 800 | Menu open/close and focus return, keyboard escape, form labels/errors/loading/success, image sizing, sticky header, footer, no clipped text/sideways scrolling, reduced motion. |

For each viewport test:

- Visit Home, About, Services and every service, Clients and every project detail, Insights and every article, Development category, Contact, Privacy Policy and Terms of Service. Confirm expected route and no blank/error page.
- Test internal navigation and active route state. Test services dropdown with pointer, keyboard, Escape and touch; test mobile menu with keyboard and touch.
- Submit an empty enquiry and verify field errors; submit invalid email and verify no request is delivered. Verify disabled/loading state and success/error UI using the local SMTP sink only. Do not send staging form data to `hello@webcrafting.in` without an approved safe test method.
- Check the browser console, failed network requests, image decode/alt text, font loading, GSAP animation cleanup, no-JS meaningful content, and `prefers-reduced-motion` behavior.
- Check `robots.txt`, `sitemap.xml`, one canonical per route, metadata uniqueness, JSON-LD validity, HTTPS, apex/www/slash redirects, no redirect chains, and no staging indexing.
- Capture Lighthouse Mobile and Desktop on staging. Record scores and Core Web Vitals; do not infer production field performance from localhost.

## Results available from local production-build QA (2026-11-28)

- `npm run build`: passed.
- `npm run lint`: passed.
- `npx tsc --noEmit`: passed on the final local candidate.
- `npm run test:seo`: passed for 24 routes and 28 internal links; canonical/slash, sitemap, robots, metadata, H1, image-alt and JSON-LD checks passed.
- `npm run test:enquiry:e2e`: passed on the final local candidate, using the local SMTP sink for validation, origin checks, honeypot, formatted SMTP delivery and rate limiting.
- Earlier Lighthouse run on localhost: mobile performance 98, accessibility 100, best practices 100, SEO 100; desktop 100 for all four categories. CLS 0 both. An estimated 29 KiB unused-JavaScript opportunity remains. This run predates the final keyboard-menu focus animation adjustment, so rerun on staging before release. See [SEO_PERFORMANCE_REPORT.md](SEO_PERFORMANCE_REPORT.md). These are local test results, not staging or production results.
- Local production-build browser QA: desktop at 1440 × 900, tablet at 768 × 1024, and mobile at 390 × 844. The Services menu opens by keyboard ArrowDown, focuses the first service link, and Escape closes it and restores focus. The contact form shows required-field errors and focuses the first invalid field after an empty submit. Horizontal overflow was absent at the three tested widths. Browser console errors: none. Staging browser QA is still required.

## Final local command record (2026-11-28)

| Command | Result |
|---|---|
| `npm run build` | Passed; Next.js 16.4.6 generated all 29 route outputs. |
| `npm run lint` | Passed. |
| `npx tsc --noEmit` | Passed. |
| `npm run test:seo` | Passed; 24 routes and 28 unique internal links. |
| `npm run test:enquiry:e2e` | Passed against a local SMTP sink; no live email sent. |

The browser validation was on localhost only. Network inspection of deployed redirects/TLS, full route-by-route browser interactions, tablet 1024px, mobile 360px, reduced-motion, and browser/device combinations remain staging QA tasks. The Services menu focus issue found in this pass was corrected by keeping the animated links focusable while their opacity transitions run.

## Remaining issues and release blockers

1. **Full source URL census is unverified.** Production sitemap, Search Console indexed URLs, WordPress redirect exports, status/canonical crawl and analytics/backlink inventory are not available. Resolve before cutover; see [URL_REDIRECTS.md](URL_REDIRECTS.md).
2. **An existing UI/UX article is missing from migrated static content.** The public Insights listing exposes “Designing for Impact: Creating UI/UX Products That Solve Real Problems” dated 09-01-2026, but its full source permalink, body and media are not verified. Recover from WordPress export or owner-approved source before cutover; do not invent a redirect or copy.
3. **Legal copy remains incomplete.** Privacy Policy and Terms routes are `noindex` and intentionally excluded from the sitemap pending approved full legal content. Complete and approve them before making them indexable.
4. **SMTP production credentials/provider configuration are absent.** Set and verify server-side secrets on staging and production. Automated mail tests only prove delivery to a local sink.
5. **Rate limiting is process-local.** Keep one PM2 instance as configured. A future multi-instance setup needs a shared rate-limit store and a forwarded-IP trust review.
6. **VPS and staging do not exist in this workspace.** DNS, firewall, Nginx, TLS renewal, PM2 boot persistence, backups, resource monitoring, staging QA and rollback rehearsal remain to be carried out on the Hostinger VPS.
7. **Production cutover is not approved.** Keep the current WordPress site and DNS untouched until staging QA passes and the owner gives explicit production approval.

## Cutover approval record

Complete after staging QA; do not treat this template as approval:

- Candidate commit/build ID:
- Staging URL and test date:
- QA owner and results:
- Open defects accepted by owner:
- WordPress file/database backup location and restore test:
- DNS/Nginx/redirect backup location:
- SMTP delivery verification:
- Rollback owner and tested route:
- Production cutover approval and timestamp:
