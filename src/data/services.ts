import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "branding",
    title: "Branding",
    summary: "Build a clear, consistent identity across every customer touchpoint.",
    image: "/images/service-branding-v2.webp",
    items: ["Logo design", "Brand identity", "Brand strategy", "Visual identity"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    summary: "Turn user insight into interfaces that feel clear and intuitive.",
    image: "/images/service-ui-ux-v2.webp",
    items: ["User research", "Wireframes & prototypes", "Visual concepts", "UI design"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    summary: "Create responsive websites and commerce experiences for real business needs.",
    image: "/images/service-web-development-v2.webp",
    items: ["WordPress & CMS", "Custom websites", "WooCommerce & Shopify", "Support & maintenance"],
  },
  {
    slug: "mobile-app",
    title: "Mobile App Development",
    summary: "Design and build connected mobile products for iOS and Android.",
    image: "/images/service-mobile-app-v2.webp",
    items: ["Mobile product design", "iOS & Android", "Backend integration", "API development"],
  },
  {
    slug: "seo",
    title: "SEO & Digital Marketing",
    summary: "Improve discoverability and connect digital activity to business goals.",
    image: "/images/service-digital-marketing-v2.webp",
    items: ["SEO strategy", "Technical & on-page SEO", "Content optimization", "Paid & social campaigns"],
  },
];
