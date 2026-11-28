import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog-posts";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site-config";

const staticPaths = [
  "/", "/about/", "/services/", "/clients/", "/insights/",
  "/category/development/", "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...services.map((service) => service.href),
    ...blogPosts.map((post) => `/${post.slug}/`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteConfig.origin).toString() }));
}
