import type { Metadata } from "next";
import { absoluteUrl, defaultShareImage, siteName } from "./site";

export function pageMetadata({ title, description, path, image = defaultShareImage }: { title: string; description: string; path: string; image?: string }): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const fullTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: fullTitle,
      description,
      siteName,
      locale: "en_IN",
      images: [{ url: imageUrl, alt: `${siteName} digital project preview` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: imageUrl, alt: `${siteName} digital project preview` }],
    },
  };
}
