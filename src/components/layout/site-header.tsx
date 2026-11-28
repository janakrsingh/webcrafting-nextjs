"use client";

import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { headerCtaLabel, mainNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";
import { gsap, ScrollTrigger } from "@/lib/gsap/register";
import { useGSAP } from "@/lib/gsap/use-gsap";
import { motionTiming } from "@/lib/gsap/timing";

const serviceNavigation = mainNavigation.find((item) => item.label === "Services")?.children ?? [];
const serviceOverviewHref = mainNavigation.find((item) => item.label === "Services")?.href ?? "/services/";
const primaryNavigation = mainNavigation.filter((item) => item.label !== "Services");

function normalizePath(path: string) {
  if (path === "/") return "/";
  return `/${path.split("/").filter(Boolean).join("/")}/`;
}

function isCurrentPath(pathname: string, href: string, exact = false) {
  const current = normalizePath(pathname);
  const destination = normalizePath(href);
  return exact || destination === "/"
    ? current === destination
    : current === destination || current.startsWith(destination);
}

function SiteHeaderContents({ pathname }: { pathname: string }) {
  const headerRef = useRef<HTMLElement>(null);
  const serviceButtonRef = useRef<HTMLButtonElement>(null);
  const firstServiceLinkRef = useRef<HTMLAnchorElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const scrolledRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenus = useCallback((returnFocus = false) => {
    setMenuOpen(false);
    setServicesOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenus(menuOpen);
        if (!menuOpen) requestAnimationFrame(() => serviceButtonRef.current?.focus());
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, servicesOpen, closeMenus]);

  useGSAP(() => {
    const header = headerRef.current;
    if (!header) return;

    const setScrollState = (next: boolean) => {
      if (next === scrolledRef.current) return;
      scrolledRef.current = next;
      setScrolled(next);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(header, {
        backgroundColor: next ? "#ffffff" : "#f5f3ef",
        boxShadow: next ? "0 6px 24px rgba(23, 23, 23, 0.06)" : "0 0 0 rgba(23, 23, 23, 0)",
        duration: reduceMotion ? 0 : motionTiming.interaction,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const trigger = ScrollTrigger.create({
      start: 24,
      onEnter: () => setScrollState(true),
      onLeaveBack: () => setScrollState(false),
    });

    return () => trigger.kill();
  }, { scope: headerRef });

  useGSAP(() => {
    const header = headerRef.current;
    if (!header || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (servicesOpen) {
      const menu = header.querySelector<HTMLElement>(".services-mega");
      if (menu) {
        gsap.fromTo(menu, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: motionTiming.interaction, ease: motionTiming.ease });
        gsap.from(menu.querySelectorAll(".services-mega__list li"), {
          y: 8,
          opacity: 0,
          duration: motionTiming.reveal,
          stagger: 0.035,
          delay: 0.04,
          ease: "power2.out",
        });
      }
    }

    if (menuOpen) {
      const navItems = header.querySelectorAll<HTMLElement>(".site-nav > .nav-service-wrap, .site-nav > .site-nav__link, .site-nav > .header-cta");
        gsap.from(navItems, { y: 8, autoAlpha: 0, duration: motionTiming.reveal, stagger: 0.035, ease: motionTiming.ease });
    }
  }, { scope: headerRef, dependencies: [menuOpen, servicesOpen], revertOnUpdate: true });

  const onServicesKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" && !servicesOpen) {
      event.preventDefault();
      setServicesOpen(true);
      // Wait for React to commit the expanded menu before moving focus into it.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => firstServiceLinkRef.current?.focus());
      });
    }
  };

  const servicesActive = normalizePath(pathname).startsWith("/services/");

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header
        ref={headerRef}
        className="site-header page-gutter"
        data-scrolled={scrolled}
        data-menu-open={menuOpen}
      >
        <Link
          className="wordmark"
          href="/"
          aria-current={isCurrentPath(pathname, "/", true) ? "page" : undefined}
          onClick={() => closeMenus()}
        >
          <span className="wordmark__mark" aria-hidden="true">W</span>
          <span>webcrafting</span>
        </Link>

        <nav id="main-navigation" className="site-nav" aria-label="Main navigation" data-open={menuOpen}>
          <div className="nav-service-wrap">
            <button
              ref={serviceButtonRef}
              className="site-nav__link site-nav__service-button"
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              data-active={servicesActive}
              onClick={() => setServicesOpen((open) => !open)}
              onKeyDown={onServicesKeyDown}
            >
              Services <ArrowDown aria-hidden="true" size={14} />
            </button>
            <div
              id="services-menu"
              className="services-mega"
              data-open={servicesOpen}
              aria-label="Services"
              inert={!servicesOpen}
            >
              <div className="services-mega__intro">
                <Link className="services-mega__eyebrow" href={serviceOverviewHref} onClick={() => closeMenus()}>All services</Link>
                <p>Innovative digital experiences designed by our experts.</p>
              </div>
              <ul className="services-mega__list">
                {serviceNavigation.map((service, index) => (
                  <li key={service.href}>
                    <Link
                      ref={index === 0 ? firstServiceLinkRef : undefined}
                      className="services-mega__link"
                      href={service.href}
                      aria-current={isCurrentPath(pathname, service.href) ? "page" : undefined}
                      onClick={() => closeMenus()}
                    >
                      <span className="services-mega__index">0{index + 1}</span>
                      <span className="services-mega__title">{service.label}</span>
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {primaryNavigation.map((item) => (
            <Link
              className="site-nav__link"
              href={item.href}
              key={item.label}
              aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
              onClick={() => closeMenus()}
            >
              {item.label}
            </Link>
          ))}
          <a className="header-cta" href={`mailto:${siteConfig.contact.email}`} onClick={() => closeMenus()}>
            {headerCtaLabel} <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => {
            setServicesOpen(false);
            setMenuOpen((open) => !open);
          }}
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </header>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return <SiteHeaderContents key={pathname} pathname={pathname} />;
}
