# URL Redirect Mapping

This mapping uses URLs observed in the existing website navigation and published article links. It is not a complete WordPress crawl: the WordPress sitemap and several pages could not be retrieved by the available inspection source. Treat the final verification checklist in `SEO_MIGRATION.md` as a launch gate.

## Implemented permanent redirects (HTTP 301)

The app uses `src/proxy.ts` so moved URLs return 301 (Next.js `permanent: true` config redirects use 308). Query strings are carried to the destination. Trailing slash variants normalize to the same source path.

| Existing URL | New canonical URL | Reason |
| --- | --- | --- |
| `/about/` | `/about-us` | About page path changed; source link and destination page were observed. |
| `/high-performance-web-development-best-practices/` | `/insights/high-performance-web-development-best-practices` | Preserve post slug and move it under the Insights section. |
| `/ui-ux-design-drives-product-success/` | `/insights/ui-ux-design-drives-product-success` | Preserve post slug and move it under the Insights section. |
| `/why-seo-is-important-for-long-term-digital-marketing/` | `/insights/why-seo-is-important-for-long-term-digital-marketing` | Preserve post slug and move it under the Insights section. |
| `/future-of-web-development-trends-2026/` | `/insights/future-of-web-development-trends-2026` | Preserve the published article slug and move it under Insights. |

## Existing paths kept

The current application retains these service paths and the Insights index: `/services/branding`, `/services/ui-ux-design`, `/services/web-development`, `/services/mobile-app`, `/services/seo`, and `/insights`. Their canonical links omit a trailing slash, consistent with the app’s route configuration.

## Candidate source URLs requiring a WordPress/Search Console export

Do not add redirects for these until confirmed in the WordPress sitemap, crawl, access logs or Search Console export:

| Candidate URL / link | Proposed destination if confirmed | Required check |
| --- | --- | --- |
| `/clients/` | `/portfolio` | Inspect whether the old page is a portfolio, client directory or another page. |
| `/services/website-design-development/` | `/services/web-development` | Confirm the URL exists and review its ranking/content intent. |
| `/services/wordpress-development/` | `/services/web-development` | Confirm and preserve its WordPress-specific content/metadata if valuable. |
| `/services/woocommerce-development/` | `/services/web-development` | Confirm; ideally retain a dedicated ecommerce landing page if it has organic value. |
| `/services/shopify-development/` | `/services/web-development` | Confirm; ideally retain a dedicated Shopify landing page if valuable. |
| `/services/custom-web-applications/` | `/services/web-development` | Confirm; a dedicated custom application route may be a better equivalent. |
| `/services/mobile-app-development/` | `/services/mobile-app` | Confirm legacy alias before activating. |
| `/services/seo-digital-marketing/` | `/services/seo` | Confirm legacy alias before activating. |
| `/privacy-policy/`, `/terms-of-service/` | Same path retained after content migration | Legal page content could not be fetched. Import the approved WordPress copies before restoring footer links or redirecting. |

## Redirect rules

- Avoid redirect chains; every source should resolve directly to its final canonical route.
- Do not redirect removed pages to the homepage. Use a relevant replacement or return a deliberate 404/410.
- Preserve query strings for campaign and referral attribution.
- Before release, verify each source returns HTTP 301 and each destination returns 200 with a self-referencing canonical.
- Do not redirect legal pages until the exact approved policy text has been migrated.
