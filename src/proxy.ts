import { NextRequest, NextResponse } from "next/server";

const redirects: Record<string, string> = {
  "/about": "/about-us",
  "/high-performance-web-development-best-practices": "/insights/high-performance-web-development-best-practices",
  "/ui-ux-design-drives-product-success": "/insights/ui-ux-design-drives-product-success",
  "/why-seo-is-important-for-long-term-digital-marketing": "/insights/why-seo-is-important-for-long-term-digital-marketing",
  "/future-of-web-development-trends-2026": "/insights/future-of-web-development-trends-2026",
};

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const destination = redirects[normalizedPath] ?? (pathname !== "/" && pathname.endsWith("/") ? normalizedPath : undefined);
  if (!destination) return NextResponse.next();
  const target = new URL(`${destination}${request.nextUrl.search}`, request.url);
  return NextResponse.redirect(target, 301);
}

export const config = { matcher: ["/:path*"] };
