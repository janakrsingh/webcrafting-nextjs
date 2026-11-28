# Content migration inventory

**Source:** Public pages and homepage HTML from `webcrafting.in`, inspected 2026-11-28. Homepage featured project mappings and article content are stored as static TypeScript. WordPress is not a runtime dependency for the target.

## Migration rules

- Preserve page intent, factual claims, names, dates, and existing URL slugs until a deliberate redirect plan is approved.
- Do not invent service details, project outcomes, client names, article body text, testimonials, or missing image associations.
- Keep the source URL, observed text, verification status, and approval status alongside content during migration.
- Confirm current versions in WordPress because public crawlers can be stale and the available fetch path could not read every linked page.

## Core pages

| Page | Publicly observed content | Missing / verify |
|---|---|---|
| Home `/` | Rebuild headline and supporting copy are supplied by the owner. Live homepage supplies intro, six featured project names/URLs, service labels, process, capabilities, tools, four testimonials, three latest insight titles and verified contact details. Static homepage data is in `src/data/homepage.ts`. | Old homepage has conflicting project counts/claims; omitted from new homepage pending verification. Confirm live claims, project publication rights, article dates and metadata before launch. |
| About `/about/` | “At Webcrafting Digital Agency, we design stunning websites and cool digital products—turning brilliant ideas into future-ready, successful brands.” Claims 8+ years working experience, 10+ designers and developers, 250+ projects. Describes data-inspired creativity, brand visibility, engagement and conversion-focused design. | Confirm metrics/current copy, team details, company history, metadata. |
| Contact `/contact/` | Contact navigation item. Homepage gives +91 9867873814 and hello@webcrafting.in. | Contact page body, form fields, address, map, business hours, consent/privacy language, form destination and success state. |
| Clients `/clients/` | Navigation item and homepage “Featured Work / View All Projects.” | Full project/client list, project pages, case study narratives, permission to publish, results and project destinations. |
| Privacy `/privacy-policy/`; Terms `/terms-of-service/` | Footer links. | Full legal text, effective dates and jurisdiction; do not recreate from assumptions. |

## Service descriptions

Homepage describes the overall offer as user-focused digital experiences combining design, strategy and technology, intended to connect, engage and convert.

| Service | Homepage sub-services | Detailed page status |
|---|---|---|
| Branding `/services/branding/` | Logo Design; Brand Identity; Brand Strategy; Visual Identity | Exact detail copy unavailable in inspection. |
| UI/UX Design `/services/ui-ux-design/` | User Research & Insights; Wireframing & Prototyping; Visual Concepts; UI Design | Exact detail copy unavailable. |
| Web Development `/services/web-development/` | CMS & WordPress Development; Custom Website Development; Ecommerce Websites; Maintenance & Support | Exact detail copy unavailable. Preserve WordPress as a listed service only; the new site itself is static Next.js. |
| Mobile App `/services/mobile-app/` | UI/UX for Mobile; iOS & Android Development; Backend Integration; API Development | Exact detail copy unavailable. |
| SEO `/services/seo/` | Homepage labels these sub-services: Social Media Marketing; Lead Generation Campaigns; Email Marketing & Automation; SEM & Paid Ads. | Search result shows SEO Optimization, “Increase Visibility. Drive Organic Growth,” strategy/consulting, technical SEO, content optimization, local/global SEO, on-page SEO; why SEO matters and approach. The homepage labels appear inconsistent with the detail page's SEO focus; reconcile rather than silently merging. |

Shared process copy: Discovery & Strategy (understand goals, audience and challenges); Design (intuitive, visually engaging design); Development (fast, scalable, secure solutions); QA Testing (performance, usability and compatibility); Launch (go-live and post-launch support). Homepage capability labels include UI/UX Design, Website & Mobile Development, Testing, SEO. Tools/technology labels include WordPress, Shopify, JavaScript, Microsoft, HTML, WooCommerce, Android, Apple, React.

## Portfolio and case studies

Homepage Featured Work provides six project names, categories, outbound URLs and preview images: Weeb World, Keller Postman, FSIB, Astral Bathware, Cello Wimplast, and Tat Sat Universe. These are teaser records, not case studies. Missing fields include industry, challenge, scope, solution, outcomes, launch date, full image gallery and publication approval. Request a verified portfolio export before creating case study pages.

## Testimonials

Transcribed as displayed on the homepage; verify wording, spelling, attribution and permission before publication.

1. **Shawn Chauhan — Founder, Weeb World - USA:** “Webcrafting Digital Agency transformed our outdated site into a modern, high-performing platform. The design not only looks amazing but has improved engagement and conversions. Truly outstanding work!”
2. **Aakash Sethi — Product Manager, Astral Bathware:** “Our experience with Webcrafting was seamless from start to finish. Their strategic approach and attention to detail made all the difference. They delivered a beautiful website well before the deadline!”
3. **Aakriti Sonawala — Founder, Tat Sat:** “Webcrafting Digital Agency took our ideas and turned them into a stunning, user-friendly website. Their support even after launch has been top-notch!”
4. **Rishabh — Manager, Bank Board Beauro:** “Professional, creative, and results-driven. The team captured our brand vision perfectly and delivered a site that far exceeded our expectations. Highly recommended!”

## Blog articles and categories

The Insights listing displays date/category/title. The dates shown as 18-01-2026 may be publication dates or display dates; retain as observed pending CMS verification.

| URL | Title | Category | Date shown | Body status |
|---|---|---|---|---|
| `/high-performance-web-development-best-practices/` | Building High-Performance Websites: Best Practices for Modern Web Development | Development | 18 January 2026 | Public crawl readable; covers performance, responsive/mobile-first, maintainable code, security, SEO, scalability, continuous testing. |
| `/ui-ux-design-drives-product-success/` | From Insight to Interface: How Thoughtful UI/UX Design Drives Product Success | UI/UX Design | 18 January 2026 | Public crawl readable; research, design thinking, interface clarity, design systems, mobile UX, testing and business outcomes. |
| `/why-seo-is-important-for-long-term-digital-marketing/` | Why SEO Is the Backbone of Long-Term Digital Marketing Success | SEO | 18 January 2026 | Public crawl readable; visibility, intent, content authority, technical/local SEO, conversion, measurement. |
| `/future-of-web-development-trends-2026/` | The future of Web development: trends to watch in 2026 | Development (verify) | 09 January 2026 | Public crawl readable; AI, performance, PWAs, composable/headless, voice, privacy/security, low-code, accessibility. |
| URL not verified | Designing for Impact: Creating UI/UX Products That Solve Real Problems | UI/UX Design | 09 January 2026 | Seen in Insights listing only; retrieve URL and full body. |

Observed category URL: `/category/development/`. Its search result serves article-like content rather than a clear category listing; investigate before migration. Exact category URLs for UI/UX Design and SEO remain unverified. Retrieve all posts, drafts/public status, author/byline, publish/modified dates, featured images, tags/categories, excerpt, SEO fields and pagination from WordPress export.

## Contact and claims to verify

- Phone: `+91 9867873814`
- Email: `hello@webcrafting.in`
- The homepage's statements “98% Clients Satisfied,” “250+ Projects Completed,” “over a 100 projects,” and “over 60 conscious businesses and organizations” are not consistent enough to choose a single metric without owner validation.
- About page says “8+ years” and “10+ designers and developers”; verify current figures.

## Standalone inner-page implementation status

- `/about/`, `/services/`, all five `/services/{slug}/` routes, `/clients/`, `/clients/{slug}/`, `/insights/`, the four verified article slugs, `/category/development/`, `/contact/`, `/privacy-policy/`, and `/terms-of-service/` are statically rendered from local TypeScript data/components.
- Portfolio teaser records include the verified project name, category, destination and homepage thumbnail. The public source inspected for this rebuild did not provide case study narratives, scope, technology stacks or galleries beyond the homepage preview. Those detail pages are `noindex` until verified case-study content is approved; unknown facts are explicitly marked rather than inferred.
- The three homepage articles and the `/future-of-web-development-trends-2026/` article use summaries of source-verified subjects. Reading times on article pages are estimated from the locally presented content at 200 words per minute; source dates are retained as observed.
- “Designing for Impact: Creating UI/UX Products That Solve Real Problems” was present in the Insights listing, but its destination URL could not be verified. It is not linked to a guessed route. Retrieve its source permalink and body before adding it.
- Contact page uses only the published phone and email. No form action was found, so the page does not collect data.
- Full Privacy Policy and Terms of Service text was not available in the public inspection. Their routes are retained as visible copy-pending notices and marked `noindex` until approved legal wording is provided.
