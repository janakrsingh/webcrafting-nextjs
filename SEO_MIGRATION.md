# Technical SEO and WordPress Migration Checklist

## Implemented

- Unique page titles and descriptions for homepage, page indexes, service details, projects and articles.
- Canonical metadata on all indexable routes, using `https://webcrafting.in` and no query strings.
- Open Graph and Twitter large-image metadata, with page-specific images for projects and articles.
- Dynamic XML sitemap and robots.txt routes.
- Organization JSON-LD with confirmed brand name, domain, logo, email and phone. No fabricated address, social profiles, review ratings or opening hours.
- Article JSON-LD with title, description, publication date, image, URL and organization publisher. No author name was supplied, so no author has been invented.
- Breadcrumb navigation and BreadcrumbList JSON-LD on all interior routes.
- Semantic `<main>`, one page-level H1 and structured H2/H3 content patterns on the inspected routes.
- Descriptive alternative text on informative project/service/hero imagery; repeated listing thumbnails use empty alt text where the linked title already provides the same information.
- Internal links connect global navigation, services, project case studies, related articles and enquiry CTAs.
- Verified moved paths use 301 redirects in `src/proxy.ts`; the query string is preserved.
- Existing image assets in `public/images/` remain available and are referenced by page data.
- Footer links to privacy and terms were removed because the destinations currently do not exist in the app and the source text could not be fetched. Restore them only with the approved original documents.

## Content and duplication observations

- The current WordPress homepage title uses a “Best … Company” claim that cannot be substantiated from the inspected page. The new title preserves the website design/development and Mumbai relevance without that superlative.
- The inspected WordPress homepage includes multiple project-count/client-count claims that are inconsistent within the same page (for example, 250+ projects alongside “over a 100 projects” and “over 60” businesses). Those counts are not repeated in the redesigned metadata or structured data.
- The old site repeats a general process introduction and broad agency/service positioning across the homepage and service content. Keep shared navigation/footer text as site chrome, but ensure service pages retain unique scope and metadata.
- The `/category/development/` archive appeared in search results. It may duplicate post excerpts and needs a URL/content decision after WordPress sitemap and Search Console exports are available.
- Three article slugs are preserved under `/insights/`; the 2026 trend article is also retained, with an editorial review note because its predictions can become stale. Compare the shipped article copy with the WordPress export before cutover; current article sections are not claimed to be byte-for-byte copies.
- Original page-level metadata, full article bodies, media attachment URLs, privacy/terms copy and all service-page content could not be verified through the inspection source. Do not remove or replace any such content solely on this audit.

## Not verified / required before production cutover

The inspection source could not retrieve WordPress `sitemap.xml`, `sitemap_index.xml`, `wp-sitemap.xml` or `robots.txt`. Some service, contact, client and legal pages also returned cache misses during page inspection. A full crawler export was therefore not available. The following are needed to close migration risk:

1. Export the complete WordPress URL inventory (including pages, posts, categories, tags, media, pagination and attachment URLs).
2. Export Search Console pages/queries and analytics landing pages for at least the available 12–16 month period; protect valuable landing pages and slugs.
3. Export WordPress SEO metadata (titles, descriptions, canonical tags, robots directives, Open Graph images) and compare against `METADATA_MAPPING.md`.
4. Export the original privacy policy and terms of service and get the approved current copies before migrating those pages.
5. Verify whether `/clients/` is a portfolio or a distinct directory; only then decide whether to map it to `/portfolio`.
6. Confirm the candidate service aliases in `URL_REDIRECTS.md`; do not activate guessed aliases before URL discovery.
7. Provide the original WordPress media library or confirm the local WebP files are the complete approved set. Compare original image URLs, alt text, captions and attachment URLs; preserve useful media URLs where possible or redirect them to equivalent assets.
8. Review the migrated “Future of Web Development … 2026” article for stale predictions and verify all WordPress article bodies, dates and featured images against export data.
9. Confirm `https://webcrafting.in` is the final production hostname and that TLS, DNS and deployment routing use it.

## Launch checklist

- [ ] Crawl staging and the existing website; reconcile every source URL with `URL_REDIRECTS.md`.
- [ ] Verify each changed legacy URL returns one HTTP 301, directly to its final 200 route; verify query-string preservation.
- [ ] Confirm old high-value page intent is served by an equivalent page; do not send unrelated URLs to the homepage.
- [ ] Compare old and new page titles, descriptions, canonical tags, H1s, robots directives, images and internal links.
- [ ] Confirm indexable pages return `index, follow`; unknown slugs return a true 404 and are not included in sitemap.
- [ ] Fetch `/robots.txt` and `/sitemap.xml` on production and check sitemap entries all return 200, canonical URLs, and no redirect hops.
- [ ] Validate Organization, Article and BreadcrumbList JSON-LD with a structured data validator after deployment.
- [ ] Test canonical host/HTTPS normalization and verify canonicals, OG URLs and sitemap origins match exactly.
- [ ] Check all image requests, image alt text, page H1s, internal links and footer destinations with an automated crawl.
- [ ] Submit the sitemap in Search Console after DNS/cutover; monitor indexing, crawl errors and organic landing pages.
