export interface Service {
  slug: string;
  title: string;
  href: string;
  description: string;
  offerings: readonly string[];
  homepageOfferings: readonly string[];
  relatedServiceSlugs: readonly string[];
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  href: string;
  detailHref: string;
  image: string;
  imageAlt: string;
  layout: "project--wide" | "project--narrow";
  description: string;
  technologies: readonly string[];
  scope: readonly string[];
  gallery: readonly string[];
  relatedProjectSlugs: readonly string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  relatedProjectSlug?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs?: readonly string[];
  points?: readonly string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  dateLabel: string;
  excerpt: string;
  coverImage: string | null;
  coverImageAlt: string;
  sections: readonly BlogSection[];
  relatedPostSlugs: readonly string[];
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: readonly NavigationItem[];
}

export interface SiteConfiguration {
  name: string;
  shortName: string;
  origin: string;
  description: string;
  location: string;
  contact: {
    email: string;
    phoneDisplay: string;
    phoneHref: string;
  };
  metadata: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
  };
}

export interface FAQ {
  slug: string;
  question: string;
  answer: string;
  serviceSlug?: string;
  relatedServiceSlugs: readonly string[];
}

export interface PageCopy {
  eyebrow: string;
  title: string;
  description?: string;
}
