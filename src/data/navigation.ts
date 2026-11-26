import type { NavigationItem } from "@/types/content";

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const serviceNavigationItems: NavigationItem[] = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Branding", href: "/services/branding" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Mobile App Development", href: "/services/mobile-app" },
  { label: "SEO & Digital Marketing", href: "/services/seo" },
];
