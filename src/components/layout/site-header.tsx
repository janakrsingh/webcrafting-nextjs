"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigationItems, serviceNavigationItems } from "@/data/navigation";
import { useGSAP, gsap, ScrollTrigger } from "@/hooks/use-gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowLink } from "@/components/ui/arrow-link";

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const closeMenu = useCallback(() => {
    setServicesOpen(false);
    setMenuClosing(true);
  }, []);

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      const enterScrolledState = () => {
        header.classList.add("site-header--scrolled");
        gsap.to(header, {
          paddingTop: 10,
          paddingBottom: 10,
          backgroundColor: "rgba(245, 243, 239, 0.96)",
          boxShadow: "0 1px 0 rgba(23, 23, 23, 0.08)",
          duration: reducedMotion ? 0 : 0.24,
          ease: "power2.out",
          overwrite: true,
        });
      };

      const leaveScrolledState = () => {
        header.classList.remove("site-header--scrolled");
        gsap.to(header, {
          paddingTop: 18,
          paddingBottom: 18,
          backgroundColor: "rgba(245, 243, 239, 0)",
          boxShadow: "0 1px 0 rgba(23, 23, 23, 0)",
          duration: reducedMotion ? 0 : 0.24,
          ease: "power2.out",
          overwrite: true,
        });
      };

      const trigger = ScrollTrigger.create({
        start: 32,
        onEnter: enterScrolledState,
        onLeaveBack: leaveScrolledState,
      });

      if (window.scrollY > 32) enterScrolledState();
      return () => trigger.kill();
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      const panel = menuPanelRef.current;
      if (!panel || !menuOpen) return;

      const links = panel.querySelectorAll<HTMLElement>("[data-menu-item]");

      if (reducedMotion) {
        if (menuClosing) {
          setMenuOpen(false);
          setMenuClosing(false);
          requestAnimationFrame(() => menuToggleRef.current?.focus());
        } else {
          gsap.set(panel, { autoAlpha: 1 });
          gsap.set(links, { y: 0, autoAlpha: 1 });
          requestAnimationFrame(() => firstMobileLinkRef.current?.focus());
        }
        return;
      }

      if (menuClosing) {
        gsap.to(links, {
          y: -14,
          autoAlpha: 0,
          duration: 0.18,
          stagger: { each: 0.025, from: "end" },
          ease: "power2.in",
        });
        gsap.to(panel, {
          autoAlpha: 0,
          duration: 0.28,
          delay: 0.08,
          ease: "power2.inOut",
          onComplete: () => {
            setMenuOpen(false);
            setMenuClosing(false);
            requestAnimationFrame(() => menuToggleRef.current?.focus());
          },
        });
        return;
      }

      gsap.set(panel, { autoAlpha: 1 });
      gsap.fromTo(
        links,
        { y: 22, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.42,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
      requestAnimationFrame(() => firstMobileLinkRef.current?.focus());
    },
    { scope: rootRef, dependencies: [menuOpen, menuClosing, reducedMotion], revertOnUpdate: true },
  );

  useEffect(() => {
    if (!menuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !menuPanelRef.current) return;
      const focusable = Array.from(
        menuPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const closeMobileMenuOnDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      setMenuOpen(false);
      setMenuClosing(false);
      setServicesOpen(false);
    };

    desktopQuery.addEventListener("change", closeMobileMenuOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeMobileMenuOnDesktop);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [servicesOpen]);

  const openMenu = () => {
    setMenuClosing(false);
    setMenuOpen(true);
  };

  const toggleServices = () => setServicesOpen((isOpen) => !isOpen);

  return (
    <div className="site-header-root" ref={rootRef}>
      <header className="site-header" ref={headerRef}>
        <Link className="brand-mark" href="/" aria-label="Webcrafting Digital Agency home">
          <Image className="brand-mark__image" src="/icons/webcrafting-logo.svg" alt="" width={188} height={40} priority />
        </Link>

        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <div className="desktop-navigation__item" key={item.href}>
              <Link
                className={`navigation-link${isActivePath(pathname, item.href) ? " is-active" : ""}`}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setServicesOpen(false)}
              >
                {item.label}
              </Link>
              {item.label === "Services" && (
                <button
                  aria-label="Toggle services menu"
                  aria-expanded={servicesOpen}
                  aria-controls="desktop-services-panel"
                  className={`services-toggle${servicesOpen ? " is-open" : ""}`}
                  onClick={toggleServices}
                  type="button"
                >
                  <ChevronDown size={14} strokeWidth={1.7} aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </nav>

        <ArrowLink className="header-cta" href="/contact" variant="text">
          Let&apos;s Talk
        </ArrowLink>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-panel"
          onClick={menuOpen ? closeMenu : openMenu}
          ref={menuToggleRef}
        >
          {menuOpen && !menuClosing ? <X size={23} /> : <Menu size={23} />}
        </button>

        {servicesOpen && (
          <div className="services-panel" id="desktop-services-panel">
            <div className="services-panel__intro">
              <span className="eyebrow">What we do</span>
              <p>Design, technology and growth for ambitious businesses.</p>
            </div>
            <div className="services-panel__links">
              {serviceNavigationItems.map((item, index) => (
                <Link href={item.href} key={item.href} onClick={() => setServicesOpen(false)}>
                  <span className="services-panel__number">0{index + 1}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <div
        className={`mobile-navigation${menuOpen ? " is-open" : ""}`}
        id="mobile-navigation-panel"
        ref={menuPanelRef}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="mobile-navigation__links" aria-label="Mobile navigation">
          {navigationItems.map((item, index) => (
            <Link
              data-menu-item
              href={item.href}
              key={item.href}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={closeMenu}
            >
              <span className="mobile-navigation__number">0{index + 1}</span>
              <span>{item.label}</span>
              {item.label === "Services" && <ChevronDown size={18} aria-hidden="true" />}
            </Link>
          ))}
          <div className="mobile-navigation__services" data-menu-item>
            <p>Explore services</p>
            {serviceNavigationItems.map((item) => (
              <Link href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
          </div>
          <Link className="mobile-navigation__cta" data-menu-item href="/contact" onClick={closeMenu}>
            Let&apos;s Talk <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
