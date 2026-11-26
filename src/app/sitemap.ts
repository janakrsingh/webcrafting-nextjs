import type { MetadataRoute } from "next";
import { insights } from "@/data/insights";
import { projects } from "@/data/projects";
import { serviceDetails } from "@/data/service-details";
import { absoluteUrl } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "/about-us", "/services", ...serviceDetails.map((service) => `/services/${service.slug}`),
    "/portfolio", ...projects.map((project) => `/portfolio/${project.slug}`),
    "/insights", ...insights.map((post) => `/insights/${post.slug}`), "/contact",
  ];
  return pages.map((path) => ({ url: absoluteUrl(path || "/"), changeFrequency: path.startsWith("/insights/") ? "monthly" : "yearly" }));
}
