import type { BlogPost } from "@/content/models";

export const blogCategories = ["Development", "UI/UX Design", "SEO"] as const;
export const insightCategories = ["All", ...blogCategories] as const;

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "high-performance-web-development-best-practices",
    title: "Building High-Performance Websites: Best Practices for Modern Web Development",
    category: "Development", publishedAt: "2026-01-18", dateLabel: "18 January 2026",
    excerpt: "A practical look at performance, responsive delivery, security and maintainability in modern website development.",
    coverImage: "/images/insights/high-performance-web-development.webp", coverImageAlt: "High-performance web development article artwork",
    sections: [
      { heading: "Performance-driven architecture", paragraphs: ["The source article frames website speed as an important part of user experience and search visibility. Its recommendations include optimized server configuration, modular code, caching, CDN delivery and lazy loading."] },
      { heading: "Responsive and mobile-first development", paragraphs: ["Layouts should adapt across screen sizes and keep interactions comfortable on touch devices. The article also calls out cross-device compatibility and mobile performance."] },
      { heading: "Code quality, security and search readiness", points: ["Use maintainable, reusable code and established framework practices.", "Build around secure connections, authentication and regular updates.", "Support technical SEO with structured markup, fast pages and mobile usability."] },
      { heading: "Plan for change and keep testing", paragraphs: ["The source article recommends scalable, modular architecture and ongoing cross-browser, performance, accessibility and behavior testing so that a site can evolve without losing quality."] },
    ],
    relatedPostSlugs: ["future-of-web-development-trends-2026", "ui-ux-design-drives-product-success"],
  },
  {
    slug: "ui-ux-design-drives-product-success",
    title: "From Insight to Interface: How Thoughtful UI/UX Design Drives Product Success",
    category: "UI/UX Design", publishedAt: "2026-01-18", dateLabel: "18 January 2026",
    excerpt: "How research, design thinking, interface clarity, systems and testing shape useful digital products.",
    coverImage: "/images/insights/ui-ux-research.webp", coverImageAlt: "UI/UX research and usability testing article artwork",
    sections: [
      { heading: "Research turns assumptions into clarity", paragraphs: ["The article starts with understanding what users need. Research can surface behavior, motivations, friction and the expectations people bring across devices."] },
      { heading: "Make the right problem easier to solve", points: ["Empathize with users and define the problem.", "Explore possible approaches, then prototype and test.", "Use clear hierarchy, predictable interactions and consistent layouts to reduce friction."] },
      { heading: "Design systems and mobile-first thinking", paragraphs: ["Reusable components and shared visual rules help teams maintain consistency as a product grows. The source article also emphasizes mobile navigation, accessibility and performance as part of the experience."] },
      { heading: "Testing refines the experience", paragraphs: ["Task-based usability sessions, experiments and behavior analysis help identify where an interface needs improvement. The article connects thoughtful UX with retention, support effort and brand trust without citing a specific client result."] },
    ],
    relatedPostSlugs: ["why-seo-is-important-for-long-term-digital-marketing", "future-of-web-development-trends-2026"],
  },
  {
    slug: "why-seo-is-important-for-long-term-digital-marketing",
    title: "Why SEO Is the Backbone of Long-Term Digital Marketing Success",
    category: "SEO", publishedAt: "2026-01-18", dateLabel: "18 January 2026",
    excerpt: "A source-based overview of search intent, useful content, technical foundations and measurement.",
    coverImage: "/images/insights/seo-long-term-growth.webp", coverImageAlt: "SEO long-term digital marketing article artwork",
    sections: [
      { heading: "Build visibility around search intent", paragraphs: ["The source article presents SEO as ongoing work rather than a one-time task. It groups searches by informational, commercial and transactional intent so content can meet people at different stages."] },
      { heading: "Pair useful content with a sound technical base", points: ["Create guides, service information, FAQs and case studies that answer real questions.", "Improve speed, mobile readiness, URL structure and crawl or index issues.", "Use local SEO to help location-focused businesses appear for relevant nearby searches."] },
      { heading: "Measure what the work changes", paragraphs: ["The article identifies rankings, organic traffic, enquiries and conversion rates as signals teams can monitor. It also connects page structure, calls to action and mobile usability to the experience after a search visit."] },
    ],
    relatedPostSlugs: ["ui-ux-design-drives-product-success", "high-performance-web-development-best-practices"],
  },
  {
    slug: "future-of-web-development-trends-2026",
    title: "The future of Web development: trends to watch in 2026",
    category: "Development", publishedAt: "2026-01-09", dateLabel: "09 January 2026",
    excerpt: "Themes in the source article include AI, performance, progressive web apps, composable architecture, privacy and accessibility.",
    coverImage: null, coverImageAlt: "",
    sections: [
      { heading: "Intelligence, performance and app-like experiences", points: ["AI-assisted interfaces, personalization and automated testing.", "Performance-focused delivery using lighter frameworks, server rendering and edge infrastructure.", "Progressive web app capabilities such as offline access and app-like interactions."] },
      { heading: "Composable systems and conversational interfaces", paragraphs: ["The article describes headless and API-driven approaches as ways to support delivery across channels. It also points to voice search and conversational interface patterns as considerations for future products."] },
      { heading: "Security, privacy and inclusive access", points: ["Protect data through secure connections and authentication.", "Consider privacy in analytics and product decisions.", "Design for screen readers, keyboard use, readable contrast and accessible interactions."] },
      { heading: "Choose tools for the problem", paragraphs: ["Low-code tools can help with prototypes and internal tools, while custom development can address requirements that need more control. The article emphasizes combining approaches with attention to quality and scale."] },
    ],
    relatedPostSlugs: ["high-performance-web-development-best-practices", "ui-ux-design-drives-product-success"],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(slug: string) {
  const post = getBlogPost(slug);
  return post ? post.relatedPostSlugs.map(getBlogPost).filter((item): item is BlogPost => Boolean(item)) : [];
}

export function getBlogReadingTime(post: BlogPost) {
  const words = [post.title, post.excerpt, ...post.sections.flatMap((section) => [section.heading, ...(section.paragraphs ?? []), ...(section.points ?? [])])]
    .join(" ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
