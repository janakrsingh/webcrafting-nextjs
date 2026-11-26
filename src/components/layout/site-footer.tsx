"use client";

import Link from "next/link";
import { useRef } from "react";
import { navigationItems, serviceNavigationItems } from "@/data/navigation";
import { useGSAP } from "@/hooks/use-gsap";
import { addScopedScrollReveals } from "@/lib/gsap/animations";
import { ArrowLink } from "@/components/ui/arrow-link";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const footer = footerRef.current;
      if (!footer) return;
      return addScopedScrollReveals(footer);
    },
    { scope: footerRef },
  );

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="site-footer__top">
        <div className="site-footer__headline" data-motion="reveal">
          <p className="eyebrow">Have a project in mind?</p>
          <h2>Let&apos;s make something meaningful.</h2>
        </div>
        <ArrowLink className="footer-cta" href="/contact" data-motion="reveal">
          Start a conversation
        </ArrowLink>
      </div>

      <div className="site-footer__contact" data-motion="reveal">
        <a href="mailto:hello@webcrafting.in">hello@webcrafting.in</a>
        <a href="tel:+919867873814">+91 98678 73814</a>
      </div>

      <div className="site-footer__rule" />

      <div className={`site-footer__bottom${serviceNavigationItems.length > 5 ? " has-more-services" : ""}`}>
        <Link className="brand-mark brand-mark--footer" href="/" aria-label="Webcrafting Digital Agency home">
          <span className="brand-mark__name">webcrafting</span>
          <span className="brand-mark__descriptor">Digital Agency</span>
        </Link>

        <div className="footer-link-group" data-motion="reveal">
          <h3>Explore</h3>
          {navigationItems.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </div>

        <div className="footer-link-group" data-motion="reveal">
          <h3>Services</h3>
          {serviceNavigationItems.slice(0, 5).map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </div>

        {serviceNavigationItems.length > 5 && <div className="footer-link-group" data-motion="reveal">
          <h3>More services</h3>
          {serviceNavigationItems.slice(5).map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </div>}
      </div>

      <div className="site-footer__legal">
        <p>© {new Date().getFullYear()} Webcrafting Digital Agency</p>
      </div>
    </footer>
  );
}
