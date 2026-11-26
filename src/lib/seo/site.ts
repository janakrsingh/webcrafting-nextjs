export const siteUrl = "https://webcrafting.in";
export const siteName = "Webcrafting Digital Agency";
export const defaultShareImage = "/images/project-weeb-world.webp";

export function absoluteUrl(path: string): string {
  const url = new URL(path, siteUrl);
  const pathname = url.pathname === "/" ? "" : url.pathname.replace(/\/+$/, "");
  return `${url.origin}${pathname}${url.search}${url.hash}`;
}
