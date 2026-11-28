import type { NavigationItem } from "@/content/models";
import { services } from "./services.ts";

export const mainNavigation: readonly NavigationItem[] = [
  { label: "Services", href: "/services/", children: services.map(({ title, href }) => ({ label: title, href })) },
  { label: "Selected work", href: "/clients/" },
  { label: "About", href: "/about/" },
  { label: "Insights", href: "/insights/" },
];

export const headerCtaLabel = "Let’s talk";

export const footerNavigation: Readonly<Record<string, readonly NavigationItem[]>> = {
  Explore: [
    { label: "About us", href: "/about/" },
    { label: "Selected work", href: "/clients/" },
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact/" },
  ],
  Services: services.map(({ title, href }) => ({ label: title, href })),
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms of Service", href: "/terms-of-service/" },
  ],
};
