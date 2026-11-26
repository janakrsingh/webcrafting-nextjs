# Website Audit & Discovery — Webcrafting Digital Agency

**Audit date:** 27 November 2026
**Scope:** Publicly accessible and indexed pages on `webcrafting.in`; desktop/mobile visual and technical measurements were not available in this text crawl.

## Executive summary

The current site communicates a broad creative and development offering, but the homepage attempts to carry most of the story: positioning, service categories, portfolio, testimonials, workflow, capabilities, tools and articles. A redesign should make service selection and project enquiry easier, create distinct landing pages for the agency's actual capabilities, and use evidence-led case studies to substantiate expertise.

The website's own content contains claims that need owner verification before reuse. The homepage states 98% client satisfaction, 250+ projects, 100+ launched projects and 60+ businesses; About states 8+ years and 10+ designers/developers. Counts and phrasing conflict (250+ vs. 100+ projects). Do not publish these in the new site until the company confirms definitions, current values and proof. Existing testimonials and client names also require permission and verification.

## Inspection method and limits

- Read homepage and About page content and link structure.
- Followed internal links and checked public search indexing for service and journal content.
- The web inspection tool returned cache misses or access failures for several linked pages. Public search results exposed the SEO page, Insights listing, and selected articles, but not every page.
- Could not verify the rendered layout, responsive behavior, navigation interactions, forms, page speed, accessibility, metadata/canonicals, structured data, analytics, index coverage, backlinks, or CMS media library. The public `sitemap.xml` and `robots.txt` were not accessible in this inspection.
- `View All Projects` points to a page labeled Clients in the homepage crawl; its full URL and portfolio entries could not be confirmed. Footer “Important Link” labels resolve to the homepage in the crawl, so their intended landing URLs remain uncertain.

## Existing information architecture

### Global navigation observed

Home; About Us; Services dropdown (Branding, UI/UX Design, Web Development, Mobile App, SEO); Clients; Contact. Footer adds Privacy Policy, Terms of Service, Web Design Company India, Wordpress Development, UI/UX Design in Mumbai, About, Insights and Contact.

### Homepage sections, in observed order

1. Hero: “Custom Website Design & Development Company in Mumbai”; generic creative/digital proposition; stats and company introduction.
2. Brand/visual carousel or showcase: Design, Development, Innovation, Technology, Digital, Performance.
3. Services: Branding; UI/UX Design; Web Development; Mobile App; SEO, each with sub-services.
4. Featured Work / View All Projects.
5. Testimonials (four quotes and named attributions).
6. Process: Discovery & Strategy, Design, Development, QA Testing, Launch.
7. Capabilities: UI/UX, website/mobile development, testing, SEO; repeated generic capability copy.
8. Software and Tools: WordPress, Shopify, JavaScript, Microsoft, HTML, WooCommerce, Android, Apple, React.
9. Blog preview / WDA journal.
10. Contact CTA, quick contacts, service and policy links.

### Accessible page inventory

| URL / observed route | Role and findings | Inspection |
|---|---|---|
| `/` | Main agency landing page; wide service offer, portfolio/testimonial/process/tool/blog modules | Readable |
| `/about/` | Agency story, capabilities, benefits, team/project-count claims, repeated service list | Readable |
| `/services/seo/` | SEO Optimization, strategy/technical/content/local/on-page scope, generic shared process | Search-indexed extract readable |
| `/services/branding` | Linked service page | Link found; direct page body not retrievable |
| `/services/ui-ux-design` | Linked service page | Link found; direct page body not retrievable |
| `/services/web-development` | Linked service page | Link found; direct page body not retrievable |
| `/services/mobile-app` | Linked service page | Link found; direct page body not retrievable |
| `/clients` | Clients / likely portfolio destination | Link found; body not retrievable |
| `/contact` | Contact destination | Link found; body not retrievable |
| `/insights/` | Insights/journal listing; at least four article entries exposed | Search-indexed extract readable |
| `/future-of-web-development-trends-2026/` | Article, dated 9 Jan 2026; trend commentary | Search-indexed extract readable |
| `/why-seo-is-important-for-long-term-digital-marketing/` | Article, dated 18 Jan 2026; broad SEO explainer | Search-indexed extract readable |
| `/ui-ux-design-drives-product-success/` | Article, dated 18 Jan 2026; broad UI/UX explainer | Search-indexed extract readable |
| `/category/development/` | Development category/archive surfaced in search; article-like content present | Search-indexed extract readable; archive behavior uncertain |
| `/privacy-policy`, `/terms-of-service` | Footer legal routes | Links found; body not retrievable |

Additional article titles shown in the homepage/listing include “Building High-Performance Websites: Best Practices for Modern Web Development,” “From Insight to Interface: How Thoughtful UI/UX Design Drives Product Success,” “Why SEO Is the Backbone of Long-Term Digital Marketing Success,” and “Designing for Impact: Creating UI/UX Products That Solve Real Problems.” The first three have article routes exposed through search; complete inventory is not confirmed.

## Services and conversion elements

The supplied business brief lists Website Design & Development, WordPress, WooCommerce, Shopify, Custom Web Applications, UI/UX, Mobile Applications, Branding, SEO and Digital Marketing. The current site groups related work under five broad areas. Homepage sub-services mention WordPress/CMS, custom websites, ecommerce, maintenance, app UI/iOS/Android/backend/API, and SEO-adjacent social, lead generation, email and paid ads. This creates a taxonomy mismatch: digital marketing appears as sub-items under SEO, and platform-specific offerings are not prominent in navigation.

Conversion paths visible in text are phone, email, “Let’s Talk” and a project link. Form fields, confirmation states, qualification, response expectations, scheduling, WhatsApp availability and lead tracking could not be verified.

## Content and SEO findings

- Positioning is inconsistent: Mumbai-specific web design H1, broad “creative digital experiences” messaging and “conscious businesses” language without an explained focus.
- Claims conflict: 250+ completed projects versus “over a 100 projects”; 98% satisfaction has no disclosed basis; About claims 8+ years and 10+ staff. Verify or remove.
- The homepage and About reuse near-identical service intro and service modules. Generic process/capability copy is repeated across pages.
- Keyword targets appear across homepage and footer labels (“Web Design Company India,” “Wordpress Development,” “UI / UX Design in Mumbai”), but dedicated link destinations could not be validated. The title promises “Best … in India” while the H1 targets Mumbai.
- Blog articles use broad, listicle-style claims and repeated “why choose us”/final-thoughts language. Several current-looking 2026 dates need editorial verification and accurate author/review details.
- SEO page content observed is stronger than the homepage's SEO sub-items, but digital marketing scope requires a separate, explicit offering if it remains a business service.
- Correct visible typos/casing (“Wordpress” → “WordPress”; “LET[A]’S TALK” typo in crawl; “Beauro” in testimonial attribution) only after confirming intended wording.
- No organic keyword, traffic, ranking, conversion, backlink or crawl data was available. Importance/priority of legacy landing pages must be checked against Search Console and analytics before retiring or consolidating.

## Visual and UX assessment

Text extraction reveals many sections and image slots, but cannot establish actual color, typography, spacing, contrast, layout, animation behavior or mobile usability. The following are content-structure risks to validate visually:

- Long homepage with numerous modules and repeated capability/service statements can bury the primary enquiry action.
- Navigation categories omit named platform services in the business brief and don't distinguish portfolio from client list.
- “Featured Work” lacks readable case-study context in the crawl; project images alone are insufficient proof.
- Long generic testimonial copy and repeated cards may compete with project evidence.
- Many image descriptions are repeated generic SEO phrases, suggesting alt text may be non-specific or extraction may be substituting metadata; audit source alt text and image semantics.
- Tool/logo roster is not itself proof of expertise and includes broad vendor labels (e.g. Microsoft, Apple); retain only where relevant and approved.
- Ensure motion supports hierarchy and respects reduced-motion preferences; no motion behavior could be tested.

## Lead generation opportunities

1. Make a clear primary CTA (e.g. “Discuss a project”) persist in header and recur after services, proof and process.
2. Use a short, accessible enquiry form that asks project type, goal, budget range (optional), timeline and contact details; provide a clear privacy note and success state.
3. Give each service page a tailored CTA and relevant work examples rather than routing every visitor through generic contact.
4. Turn portfolio entries into case studies: client-approved brief, constraints, delivered scope, stack and verifiable outcomes; never invent impact metrics.
5. Show credible trust proof near the CTA: approved client logos/testimonials, named team expertise, process, support model and location/contact details.
6. Offer direct phone/email links and, if operationally supported, WhatsApp or a booking option; instrument all paths with consent-aware analytics.

## Recommended next discovery inputs

Before final copy, migration, or implementation: full crawl/export (including sitemap), Search Console and analytics landing-page/query data, current design screenshots across breakpoints, source asset/media library, portfolio/case-study permissions, testimonial approvals, exact service scope and delivery process, verified company/contact/team facts, form/backend details, legal policy text, and confirmation of intended URLs for footer “Important Link” items.
