# Static TypeScript content guide

All content used by the website lives in `src/content/`. Components and route files render this data; they do not fetch a CMS, database, WordPress API or external content service.

## Files and models

| Content | Source file | Type |
|---|---|---|
| Services | `src/content/services.ts` | `Service` |
| Projects | `src/content/projects.ts` | `Project` |
| Testimonials | `src/content/testimonials.ts` | `Testimonial` |
| Articles | `src/content/blog-posts.ts` | `BlogPost` |
| Main/footer navigation | `src/content/navigation.ts` | `NavigationItem` |
| Brand, origin and contact details | `src/content/site-config.ts` | `SiteConfiguration` |
| FAQs | `src/content/faqs.ts` | `FAQ` |
| Inner-page editorial copy | `src/content/pages.ts` | `PageCopy` and page-specific records |
| Homepage copy/process/capabilities | `src/data/homepage.ts` | inferred readonly TypeScript data |

Models are declared in `src/content/models.ts`. Use lowercase kebab-case slugs. Add a local image under `public/images/` and reference it as an absolute public path such as `/images/projects/example.webp`. Project thumbnails and every gallery image are required. An article with no verified cover asset must explicitly set `coverImage: null`; do not assign an unrelated image.

## Add a service

1. Add one record to `src/content/services.ts` with a unique `slug`, `title`, `href`, concise verified `description`, `offerings`, `homepageOfferings`, and `relatedServiceSlugs`.
2. Keep the route as `/services/{slug}/`. The overview, service detail static params, header menu and footer links derive from this file.
3. Use only accurate related service slugs. If adding a category, update the approved `serviceCategories` taxonomy.

```ts
{
  slug: "example-service",
  title: "Example Service",
  href: "/services/example-service/",
  description: "Approved service description.",
  offerings: ["Approved offering"],
  homepageOfferings: ["Approved offering"],
  relatedServiceSlugs: ["web-development"],
}
```

## Add a project

1. Add a `Project` in `src/content/projects.ts` with a unique slug, source-backed name/category/client URL, accurate local `image` and `imageAlt`, and `detailHref: "/clients/{slug}/"`.
2. Include one or more local paths in `gallery`, and add valid `relatedProjectSlugs`.
3. Fill `description`, `scope` and `technologies` only from approved project material. The current empty scope/technology arrays are deliberate because those facts were not available in the source audit. Project detail routes are generated from this array and remain noindex until case-study content is complete.
4. Add a new category to the validation taxonomy in `scripts/validate-content.cjs` when that category is approved.

## Add a blog article

1. Add a `BlogPost` to `src/content/blog-posts.ts`. The `slug` is the URL path without slashes; preserve the existing approved permalink.
2. Choose a category from `blogCategories`, provide the ISO `publishedAt`, display `dateLabel`, excerpt, sections and explicit `relatedPostSlugs`.
3. Add an approved local cover image and descriptive alt text, or set `coverImage: null` if a source image is not available. Do not guess a missing permalink or category.
4. The article detail route uses `generateStaticParams`; the listing, category filters, related posts, reading time and metadata derive from this data. Reading time is calculated from the rendered text at 200 words per minute.

## Update testimonials

Edit the approved quote, person name and role in `src/content/testimonials.ts`. Keep attribution accurate. If the testimonial belongs to a project in the project list, add its exact `relatedProjectSlug`; otherwise omit it. Do not add ratings or result metrics unless separately verified.

## Update navigation

Edit `mainNavigation` and `footerNavigation` in `src/content/navigation.ts`. Use route paths that exist in the app, preserve trailing slashes and use `children` for grouped items such as Services. Header dropdown children are derived from the service list. The validator checks internal paths and catches links to unknown routes.

## Update contact information

Edit only the `contact` fields in `src/content/site-config.ts`: `email`, `phoneDisplay` and digits/plus-only `phoneHref`. The header, footer, contact page and project CTA read from this single source. Verify contact changes against an authorized company source before committing them.

## FAQs and page copy

FAQ entries belong in `src/content/faqs.ts`; it is currently empty because approved FAQ copy was not found. A service-specific FAQ can include `serviceSlug`; `relatedServiceSlugs` must point to known services. Shared inner-page copy and legal pending notices are in `src/content/pages.ts`. Keep unavailable or unapproved copy marked as such rather than filling gaps with assumptions.

## Validate and build

Run `npm run validate:content` while editing. It checks slug syntax and duplicates, local image existence and required project imagery, project/article categories, related-content references, navigation destinations and site contact/configuration fields. `npm run build` runs this validator automatically before `next build`, so invalid static data fails production builds.

The validator reads the TypeScript data modules directly using the repository's installed TypeScript compiler. It requires no network connection and does not connect to WordPress or another runtime content system.
