import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionScope } from "@/components/motion/motion-scope";
import { siteConfig } from "@/content/site-config";
import { jsonLd } from "@/lib/seo";
import "./globals.css";

const manrope = localFont({
  src: "../../public/fonts/manrope-latin-wght.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

const inter = localFont({
  src: "../../public/fonts/inter-latin-wght.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),
  title: { default: siteConfig.metadata.title, template: `%s | ${siteConfig.shortName}` },
  description:
    siteConfig.metadata.description,
  applicationName: siteConfig.name,
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: siteConfig.metadata.openGraphTitle,
    description: siteConfig.metadata.openGraphDescription,
    url: `${siteConfig.origin}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.metadata.openGraphTitle,
    description: siteConfig.metadata.openGraphDescription,
    images: ["/images/projects/weeb-world.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3EF",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${siteConfig.origin}/#organization`,
          name: siteConfig.name,
          url: siteConfig.origin,
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phoneDisplay,
          description: siteConfig.description,
          address: {
            "@type": "PostalAddress",
            addressLocality: siteConfig.location,
            addressCountry: "IN",
          },
        })} />
        <SiteHeader />
        <div id="main-content">{children}</div>
        <MotionScope preset="footer"><SiteFooter /></MotionScope>
      </body>
    </html>
  );
}
