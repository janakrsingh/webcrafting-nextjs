# Website audit: webcrafting.in

**Inspection date:** 2026-11-27
**Scope:** Public pages and search-index-visible URLs inspected for a planned standalone Next.js redevelopment. The WordPress site was only read; no production changes were made.

## Executive summary

The site presents Webcrafting Digital Agency as a Mumbai based digital agency. Public navigation exposes Home, About, five service pages (Branding, UI/UX Design, Web Development, Mobile App, SEO), Clients, Contact, Insights, Privacy Policy and Terms of Service. The homepage also links to “View All Projects” and editorial posts. Search results expose individual article URLs and category archives.

Several service, client, contact, legal, and article listing links could not be fetched by the available inspection browser (cache miss or inaccessible endpoint). The homepage shows a Featured Work heading and project-related images but no project names, descriptions, or project links in the extracted text. This audit therefore does not treat those as verified case studies. Search snippets and crawled pages are evidence of public URLs, not a complete index export.

## Page and URL inventory

| Current URL | Type / observed content | Inspection status |
|---|---|---|
| `/` | Homepage: agency positioning, service summaries, featured work, testimonials, process, capabilities, tools, latest posts, contact details | Readable |
| `/about/` | Agency description, experience, capabilities, metrics, services | Readable; linked via `/about` and redirects to slash form |
| `/services/branding/` | Branding service navigation link | Search result / direct fetch cache miss |
| `/services/ui-ux-design/` | UI/UX service navigation link | Search result / direct fetch cache miss |
| `/services/web-development/` | Web development service navigation link | Search result / direct fetch cache miss |
| `/services/mobile-app/` | Mobile app service navigation link | Search result / direct fetch cache miss |
| `/services/seo/` | SEO service detail page | Search result readable |
| `/clients/` | Clients / portfolio navigation link; homepage offers View All Projects | Link observed; fetch cache miss |
| `/contact/` | Contact navigation link; homepage displays phone and email | Link observed; fetch inaccessible |
| `/insights/` | Insights listing, article cards, category labels, dates | Search result readable; direct fetch cache miss |
| `/category/development/` | Development category archive; result unexpectedly contains article-like body text | Search result readable; archive behavior needs verification |
| `/category/ui-ux-design/` | Category label appears on listing; exact archive URL not independently verified | Verify |
| `/category/seo/` | Category label appears on listing; exact archive URL not independently verified | Verify |
| `/privacy-policy/` | Footer link | Link observed; fetch cache miss |
| `/terms-of-service/` | Footer link | Link observed; fetch cache miss |
| `/future-of-web-development-trends-2026/` | Article | Search result readable |
| `/high-performance-web-development-best-practices/` | Article | Search result readable |
| `/ui-ux-design-drives-product-success/` | Article | Search result readable |
| `/why-seo-is-important-for-long-term-digital-marketing/` | Article | Search result readable |

This is a minimum observed set, not a complete URL census. See [URL_REDIRECTS.md](URL_REDIRECTS.md) for the migration ledger and required prelaunch checks.

## Services

Homepage summaries list five services and their sub-services. SEO detail content was visible in search results. The other four detail URLs could not be fetched, so their exact page copy, FAQs, metadata, and media remain unverified. See [CONTENT_MIGRATION.md](CONTENT_MIGRATION.md).

## Portfolio and case studies

The homepage has a “Featured Work” section and a “View All Projects” link. Extracted homepage content includes image labels such as “Ecommerce Website Development,” “Healthcare Website Development,” “Ecommerce Website Design,” and “Website Development.” No client/project names, deliverables, challenges, results, or case-study URLs were exposed in the readable content. Treat these as image/teaser labels only. Obtain the complete project inventory and approved case study copy/assets before migrating.

## Blog and categories

The Insights page advertises latest journal entries; four entries are visible in the search result. Three are also surfaced on the homepage. Search exposes several individual article and category URLs. Available body text for three articles and one additional 2026 trend article was inspected. The category/development result appears to contain the body of a development article rather than a normal archive listing, so verify WordPress routing, canonical and page response directly before preserving it.

## Images and media

The extracted site refers to images hosted on `c943b83e.delivery.rocketcdn.me`, including service, capability, testimonial/project, and blog imagery. The crawl provides descriptive alt labels for some images but not original filenames, dimensions, formats, responsive variants, or licensing. No media files were downloaded. See [ASSET_INVENTORY.md](ASSET_INVENTORY.md).

## Testimonials

Four homepage testimonials are visible with names and affiliations. Their exact text is captured in [CONTENT_MIGRATION.md](CONTENT_MIGRATION.md). No independent attribution or consent evidence was available; retain only with client approval and preserve spelling as published pending verification.

## Metadata, indexing, canonical and redirects

Search result title for the homepage: “Best Custom Website Design & Development Company in India - Webcrafting Digital Agency.” The page H1 says “Custom Website Design & Development Company in Mumbai.” The actual `<title>`, description, robots directives, canonical tags, structured data, Open Graph tags, HTTP status/redirect chains, and sitemap contents could not be inspected. `sitemap.xml`, `wp-sitemap.xml`, `robots.txt`, and `/contact/` were inaccessible in the public fetch path. Search results show mixed slash/no-slash URL forms (for example `/about` to `/about/`), but that is insufficient to establish canonical policy or redirect status.

Internal navigation observed in the homepage includes About, services, Clients, Contact, Insights, privacy/terms, three “Important Link” labels (Web Design Company India, Wordpress Development, UI / UX Design in Mumbai), and article links. Exact target URLs for some footer “Important Link” labels were not exposed. Full link audit and production redirect export are required before go-live. See [SEO_MIGRATION.md](SEO_MIGRATION.md).

## Source and confidence notes

Findings were collected from the public homepage, readable search result pages, site-scoped search results, and links present in the homepage extraction on 2026-11-27. Public search indexing is incomplete and may be stale. All inaccessible or inferred URLs are marked for verification rather than asserted as complete facts.
