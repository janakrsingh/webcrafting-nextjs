import type { Service } from "@/content/models";

export const services: readonly Service[] = [
  {
    slug: "branding", title: "Branding", href: "/services/branding/",
    description: "Branding is listed by Webcrafting as part of its digital design and development services.",
    offerings: ["Logo Design", "Brand Identity", "Brand Strategy", "Visual Identity"],
    homepageOfferings: ["Logo Design", "Brand Identity", "Brand Strategy", "Visual Identity"], relatedServiceSlugs: ["ui-ux-design", "web-development"],
  },
  {
    slug: "ui-ux-design", title: "UI/UX Design", href: "/services/ui-ux-design/",
    description: "Webcrafting describes its work as user-focused digital experiences that connect, engage and convert, combining design, strategy and technology.",
    offerings: ["User Research & Insights", "Wireframing & Prototyping", "Visual Concepts", "UI Design"],
    homepageOfferings: ["User Research & Insights", "Wireframing & Prototyping", "Visual Concepts", "UI Design"], relatedServiceSlugs: ["branding", "web-development", "mobile-app"],
  },
  {
    slug: "web-development", title: "Web Development", href: "/services/web-development/",
    description: "Webcrafting lists custom website development, ecommerce websites, CMS and WordPress development, and maintenance and support among its web development offerings.",
    offerings: ["CMS & WordPress Development", "Custom Website Development", "Ecommerce Websites", "Maintenance & Support"],
    homepageOfferings: ["CMS & WordPress Development", "Custom Website Development", "Ecommerce Websites", "Maintenance & Support"], relatedServiceSlugs: ["ui-ux-design", "seo"],
  },
  {
    slug: "mobile-app", title: "Mobile App", href: "/services/mobile-app/",
    description: "Webcrafting lists mobile UI/UX, iOS and Android development, backend integration and API development among its mobile app offerings.",
    offerings: ["UI/UX for Mobile", "iOS & Android Development", "Backend Integration", "API Development"],
    homepageOfferings: ["UI/UX for Mobile", "iOS & Android Development", "Backend Integration", "API Development"], relatedServiceSlugs: ["ui-ux-design", "web-development"],
  },
  {
    slug: "seo", title: "SEO", href: "/services/seo/",
    description: "Webcrafting describes its SEO work as data-informed and ethical, intended to support visibility, qualified traffic and sustainable growth.",
    offerings: ["SEO Strategy & Consulting", "Technical SEO", "Content Optimization", "Local & Global SEO", "On-Page SEO"],
    homepageOfferings: ["Social Media Marketing", "Lead Generation Campaigns", "Email Marketing & Automation", "SEM & Paid Ads"], relatedServiceSlugs: ["web-development", "branding"],
  },
];

export const serviceCategories = ["Branding", "UI/UX Design", "Web Development", "Mobile App", "SEO"] as const;
