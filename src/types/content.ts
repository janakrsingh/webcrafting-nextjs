export interface NavigationItem {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  image?: string;
  items?: string[];
}

export interface Project {
  slug: string;
  title: string;
  industry: string;
  description: string;
  services: string[];
  image: string;
  alt: string;
  href: string;
  categories?: PortfolioCategory[];
}

export type PortfolioCategory =
  | "website-development"
  | "ecommerce"
  | "ui-ux"
  | "mobile-applications"
  | "custom-development";

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  organization?: string;
}

export interface Insight {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  image: string;
  href: string;
  excerpt?: string;
  dateISO?: string;
  sections?: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  summary: string;
  image: string;
  heroTitle: string;
  intro: string;
  benefits: { title: string; description: string }[];
  scope: string[];
  approach: { title: string; description: string }[];
  faqs: ServiceFAQ[];
  projectSlugs: string[];
  accent: "sand" | "ink" | "orange" | "sage" | "white";
}
