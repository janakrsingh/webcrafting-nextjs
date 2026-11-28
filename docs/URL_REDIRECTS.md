# URL and redirect migration ledger

This document is a working ledger from public crawl evidence, not a complete server-side redirect export. The production site has not been changed. Confirm source response codes and canonical destinations directly before deploying redirects.

## Observed URL map

| Current URL | Proposed Next.js URL | Action |
|---|---|---|
| `/` | `/` | Preserve. |
| `/about` and `/about/` | `/about/` (or project-wide chosen canonical form) | Public link resolved to `/about/`; verify actual HTTP status and canonical. |
| `/services/branding/` | Same | Preserve; verify page and metadata. |
| `/services/ui-ux-design/` | Same | Preserve; verify page and metadata. |
| `/services/web-development/` | Same | Preserve; verify page and metadata. |
| `/services/mobile-app/` | Same | Preserve; verify page and metadata. |
| `/services/seo/` | Same | Preserve. |
| `/clients/` | Same pending portfolio audit | Preserve unless approved content plan changes it. |
| `/contact/` | Same | Preserve. |
| `/insights/` | Same | Preserve. |
| `/category/development/` | Same pending behavior investigation | Preserve indexed route or redirect to a relevant category listing only after confirming intent and contents. |
| `/category/ui-ux-design/`, `/category/seo/` | Verify exact current paths | Listing labels observed, URL patterns not confirmed. |
| `/high-performance-web-development-best-practices/` | Same | Preserve. |
| `/ui-ux-design-drives-product-success/` | Same | Preserve. |
| `/why-seo-is-important-for-long-term-digital-marketing/` | Same | Preserve. |
| `/future-of-web-development-trends-2026/` | Same | Preserve. |
| `/privacy-policy/`, `/terms-of-service/` | Same | Preserve after obtaining legal text. |

## Redirects and canonical policy

The inspection found a homepage About link at `/about` that resolved to `/about/`. This suggests slash normalization, but no response headers or redirect chain were available to prove whether it is a 301, 308, client redirect, or crawler normalization. Search results exposed trailing slash URLs for most paths. The sitemap endpoints were inaccessible through the inspection tool. No complete list of legacy aliases, redirects, canonical URLs, or indexed URLs can be certified from the current evidence.

## Required source export before launch

1. Export WordPress pages, posts, media attachment URLs and status.
2. Export redirect plugin/server/CDN rules, including source, destination, status code, and date.
3. Capture current canonical tags and redirect chains for every indexable URL.
4. Obtain XML sitemap URLs and compare with Google Search Console indexed pages and analytics landing pages.
5. Include query parameter behavior, pagination, category/tag archives, attachment pages, author/date archives, feeds, and old campaign URLs in the census.

## Next.js implementation requirements

- Use permanent redirects (301/308) for retired URLs with a direct, relevant successor; do not redirect unrelated URLs to the homepage.
- Preserve current slugs wherever practical. Normalize trailing slashes consistently with the selected canonical policy.
- Redirect retired article URLs to a genuinely equivalent article only; otherwise return a deliberate 404/410 after assessing backlinks and search visibility.
- Keep redirect destinations one hop and avoid loops/chains.
- Validate redirects and canonicals in staging before DNS/cutover.

## Standalone implementation status

- `next.config.ts` enforces a trailing-slash URL form. Next.js normalizes non-slash page requests with a permanent 308 redirect; the generated canonicals and sitemap use the slash form.
- No content-changing permanent redirect has been added because the available source evidence does not establish an old-to-new URL change with a confirmed equivalent destination. Do not redirect missing content to the homepage or an unrelated page.
- Preserve all currently verified paths in the source route inventory. During the latest public crawl, the Insights listing exposed an additional UI/UX post titled “Designing for Impact: Creating UI/UX Products That Solve Real Problems” (09-01-2026), but the exact permalink and body could not be confirmed. Add that record and its original permalink after retrieving the WordPress export; do not ship a guessed redirect or replacement article.
- The sitemap omits legal and project detail routes intentionally marked `noindex` due to incomplete source copy. Their indexability and historical URLs must be reconciled with Search Console and WordPress exports before launch.

## Inner routes implemented in the standalone app

The standalone app preserves the verified trailing-slash routes `/about/`, `/services/`, `/services/{branding,ui-ux-design,web-development,mobile-app,seo}/`, `/clients/`, `/insights/`, `/category/development/`, the four verified article URLs, `/contact/`, `/privacy-policy/`, and `/terms-of-service/`. Portfolio detail routes are new `/clients/{project-slug}/` paths created for the requested detail templates; verify whether any of these URLs already exist or are indexed before release. No redirect rules were inferred from route names alone.
