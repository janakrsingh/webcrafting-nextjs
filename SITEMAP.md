# Sitemap and Crawlability

## Generated files

- `src/app/sitemap.ts` produces `/sitemap.xml` from route data.
- `src/app/robots.ts` produces `/robots.txt`, allows public pages, disallows `/api/`, and declares `https://webcrafting.in/sitemap.xml`.
- `src/proxy.ts` handles verified path moves using HTTP 301.

## Current XML sitemap inventory

The generator includes 21 canonical pages:

- `/`
- `/about-us`
- `/services` and all five service detail pages
- `/portfolio` and all six project case studies
- `/insights` and all four articles currently represented in the migrated data
- `/contact`

Filter states, enquiry API routes, unknown dynamic slugs and legal pages are excluded. Legal pages are excluded until approved source content is supplied. The WordPress sitemap could not be retrieved during this audit; compare this generated list with the exported WordPress sitemap and Search Console landing-page report before launch.

## Canonical URL policy

- Production origin: `https://webcrafting.in`.
- Canonical URLs use lowercase paths without trailing slashes (the homepage canonical is the bare origin) and the final destination path.
- The same origin is used for `metadataBase`, canonical tags, Open Graph URLs, schema URLs, robots and sitemap entries.
- Query parameters are not included in canonical URLs.
