import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

type MetadataOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  image = "/images/projects/weeb-world.webp",
  publishedTime,
  noIndex = false,
}: MetadataOptions): Metadata {
  const canonical = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  const pageTitle = title.toLocaleLowerCase().includes(siteConfig.shortName.toLocaleLowerCase())
    ? title
    : `${title} | ${siteConfig.shortName}`;
  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type,
      url: canonical,
      siteName: siteConfig.shortName,
      title: pageTitle,
      description,
      locale: "en_IN",
      images: [{ url: image, alt: pageTitle }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
  };
}

export function jsonLd(value: Record<string, unknown>) {
  return {
    __html: JSON.stringify(value).replace(/</g, "\\u003c"),
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.origin).toString();
}
