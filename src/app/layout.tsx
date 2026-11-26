import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/manrope/wght.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, defaultShareImage, siteName, siteUrl } from "@/lib/seo/site";
import "./globals.css";
import "./inner-pages.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Webcrafting Digital Agency",
    template: "%s | Webcrafting Digital Agency",
  },
  description:
    "Webcrafting Digital Agency designs and builds thoughtful digital experiences for businesses.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_IN",
    images: [{ url: absoluteUrl(defaultShareImage), alt: "Webcrafting Digital Agency project preview" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: absoluteUrl(defaultShareImage), alt: "Webcrafting Digital Agency project preview" }],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: absoluteUrl("/icons/webcrafting-logo.svg"),
  email: "hello@webcrafting.in",
  telephone: "+91-98678-73814",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationSchema} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
