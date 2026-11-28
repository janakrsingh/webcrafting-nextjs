# SEO migration plan

This plan is based on public crawl/search observations collected 2026-11-27. It is not a substitute for Search Console, analytics, sitemap, response header, or source CMS exports. Production WordPress remains untouched.

## Current observable SEO signals

- Homepage search title: “Best Custom Website Design & Development Company in India - Webcrafting Digital Agency.” Homepage H1: “Custom Website Design & Development Company in Mumbai.”
- Main navigation and footer link to About, five services, Clients, Contact, Insights, Privacy Policy, Terms of Service, and additional internal links.
- Insights articles have descriptive titles, category labels, dates, and title-related image alt text.
- Publicly visible editorial URLs include `/high-performance-web-development-best-practices/`, `/ui-ux-design-drives-product-success/`, `/why-seo-is-important-for-long-term-digital-marketing/`, and `/future-of-web-development-trends-2026/`.
- The homepage's About link resolves to a trailing-slash URL. This is a signal to verify slash normalization, not proof of HTTP redirect behavior.
- Sitemap, robots, canonical tags, meta descriptions, robots directives, structured data, Open Graph metadata, HTTP headers, and the full indexed URL set could not be read by the inspection tools.

## Preserve in the rebuild

1. Keep all verified, indexable page and article paths unless the content owner approves a change.
2. Maintain a one-to-one page map for each indexed URL, including category archives and legal pages.
3. Carry over accurate page titles, descriptions, canonical URLs, social metadata, headings, image alt text, schema, and internal links from a verified source export.
4. Use server-rendered/static HTML for primary content; make each page crawlable without client-side interaction.
5. Generate a sitemap containing only canonical, indexable, successful URLs. Set robots rules deliberately and ensure staging is blocked while production is crawlable.
6. Emit one canonical URL per page, matching the chosen hostname and slash policy; remove canonical references to WordPress or CDN preview URLs.
7. Preserve useful internal links and link related services, projects, and articles where the source content supports them.
8. Add relevant structured data only where facts are verified (for example Organization/LocalBusiness, Service, Article, BreadcrumbList). Do not mark up unverified ratings, reviews, or results.

## Metadata gaps to fill

For every route, capture the current `<title>`, meta description, canonical, robots, Open Graph/Twitter tags, H1, structured data, index status and response code. Search results alone do not establish these values. Validate claimed statistics and the conflicting homepage service labels before reproducing SEO copy.

## Prelaunch validation

- Compare old URL inventory from WordPress sitemap, Search Console, analytics, backlinks and redirect exports to the new route inventory.
- Crawl staging for broken links, accidental `noindex`, duplicate titles/descriptions, missing canonicals, orphan pages, image errors, redirect chains and server errors.
- Check title/H1 uniqueness and page-specific metadata. Confirm the homepage title and H1 discrepancy is intentional and aligned with approved positioning.
- Validate XML sitemap, robots.txt, canonical host, HTTPS, trailing slash policy, structured data and social previews.
- Verify key pages and articles render meaningful HTML without JavaScript and have correct status codes.
- Monitor Search Console indexing, sitemap processing, 404s, impressions/clicks, and organic landing page traffic after launch; retain rollback-ready routing and hosting configuration.

The current standalone implementation gives each approved static page and article its own title, description and canonical. Portfolio detail pages with only teaser-level source data, plus the legal pages awaiting approved wording, are marked `noindex`. Keep them excluded from the sitemap until full verified content is available. Article reading times are editorial estimates based on rendered static content.

## Standalone implementation status (2026-11-28)

- Page metadata is emitted per route with unique title, description, self-canonical, Open Graph and Twitter card values. The canonical host and trailing slash are `https://webcrafting.in` and `/path/`.
- `/sitemap.xml` is generated from the verified static routes, five services and four migrated articles. Privacy/terms pages and thin portfolio detail pages are excluded while they are `noindex`.
- `/robots.txt` allows public crawling, excludes `/api/` and references the generated sitemap.
- JSON-LD is server-rendered for the verified Organization identity, breadcrumb trails, service detail pages, and article detail pages. Organization data does not include ratings, awards, social profiles, or unverified street-address details.
- Public local images are rendered with `next/image`; local variable Manrope and Inter fonts use `next/font/local`. Below-the-fold project media is lazy-loaded by the Next Image default; the top image in a project detail is prioritized.
- `npm run test:seo` builds and crawls all current generated page routes, checking metadata uniqueness, canonical consistency, headings, image alts, internal links, JSON-LD, sitemap and robots behavior.
- The run conditions and actual Lighthouse scores are recorded in [SEO_PERFORMANCE_REPORT.md](SEO_PERFORMANCE_REPORT.md).

### Migration gaps confirmed during this pass

- A current search crawl of the public Insights listing exposes **“Designing for Impact: Creating UI/UX Products That Solve Real Problems”** dated 09-01-2026, but its full article URL, body and asset could not be recovered with available source access. It is not replaced with invented copy. Restore the original post and add its exact URL before launch; verify whether the previous `/future-of-web-development-trends-2026/` article is also still intended to remain in the listing and index.
- The public sitemap and robots endpoints remain inaccessible to the research fetcher. No Search Console indexed URL export, production redirect export, or complete canonical/response-code crawl was supplied. The generated sitemap and route set therefore cover verified content, not a certified full index inventory.
- The `/category/development/` result appears to show an article body rather than a normal archive. Keep its current migrated URL and verify expected source behavior before any redirect or content change.
- Do not launch a redirect or claim complete URL preservation until the legacy article and source URL exports are reconciled against this route inventory.

## Cutover and redirect requirements

Use the complete approved mapping in [URL_REDIRECTS.md](URL_REDIRECTS.md). Apply permanent redirects for changed URLs, preserve query strings when needed, avoid chains/loops, and ensure new canonicals point directly to final destinations. Keep the existing WordPress production site available throughout development; make any eventual production cutover a separately reviewed release.

## Open evidence requests

- Google Search Console exports: indexed pages, pages with impressions/clicks, sitemap status, crawl/indexing exclusions.
- Analytics landing-page report and top external backlinks.
- WordPress XML sitemap and complete content/media export.
- Current HTTP status/redirect/canonical crawl and server/CDN redirect configuration.
- Confirmation of legal page copy, client/testimonial permissions, SEO claims and contact form behavior.
