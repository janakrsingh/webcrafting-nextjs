"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap/register";
import { useGSAP } from "@/lib/gsap/use-gsap";
import { motionTiming } from "@/lib/gsap/timing";

type MotionScopeProps = {
  children: ReactNode;
  preset?: "section" | "hero" | "footer";
  hover?: "projects" | "services";
  className?: string;
};

/** A layout-neutral, component-local scope for GSAP and its ScrollTriggers. */
export function MotionScope({
  children,
  preset = "section",
  hover,
  className = "",
}: MotionScopeProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = scope.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const select = <T extends Element>(selector: string) =>
      Array.from(root.querySelectorAll<T>(selector));

    if (preset === "hero") {
      const lines = select<HTMLElement>(".home-hero__title > span");
      gsap.from(lines, {
        y: 30,
        autoAlpha: 0,
        duration: motionTiming.hero,
        stagger: 0.12,
        ease: motionTiming.revealEase,
        delay: 0.08,
      });
      gsap.from(select<HTMLElement>(".home-hero__aside, .home-hero__baseline"), {
        y: 14,
        autoAlpha: 0,
        duration: motionTiming.reveal,
        stagger: 0.1,
        delay: 0.38,
        ease: motionTiming.ease,
      });
    }

    if (preset === "section" || preset === "footer") {
      select<HTMLElement>(".display-heading, .section-label, .section-kicker").forEach((element) => {
        gsap.from(element, {
          y: 22,
          autoAlpha: 0,
          duration: motionTiming.reveal,
          ease: motionTiming.ease,
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      select<HTMLElement>(".project-item__image-wrap, .insight-feature__image, .insight-row__image").forEach((image) => {
        gsap.from(image, {
          clipPath: "inset(0 0 100% 0)",
          duration: motionTiming.imageReveal,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: image,
            start: "top 90%",
            once: true,
          },
        });
      });

      const rowSelector = ".why-list__item, .process-step, .technology-list__item, .testimonial-list__item, .insight-row";
      select<HTMLElement>(rowSelector).forEach((row) => {
        gsap.from(row, {
          y: 16,
          autoAlpha: 0,
          duration: motionTiming.reveal,
          ease: motionTiming.ease,
          scrollTrigger: {
            trigger: row,
            start: "top 91%",
            once: true,
          },
        });
      });

      select<HTMLElement>(".testimonial-feature blockquote, .agency-intro__aside, .site-footer__top > *").forEach((item) => {
        gsap.from(item, {
          y: 18,
          autoAlpha: 0,
          duration: motionTiming.reveal,
          ease: motionTiming.ease,
          scrollTrigger: { trigger: item, start: "top 88%", once: true },
        });
      });
    }

    if (hover === "projects") {
      const cleanups = select<HTMLElement>(".project-item__link").map((link) => {
        const image = link.querySelector<HTMLElement>(".project-item__image");
        const marker = link.querySelector<HTMLElement>(".project-item__visit");
        const enter = () => {
          if (window.matchMedia("(hover: none)").matches) return;
          if (image) gsap.to(image, { scale: 1.025, duration: motionTiming.imageReveal / 2, ease: motionTiming.ease, overwrite: true });
          if (marker) gsap.to(marker, { x: 2, y: -2, backgroundColor: "#ffffff", duration: motionTiming.interaction, overwrite: true });
        };
        const leave = () => {
          if (image) gsap.to(image, { scale: 1, duration: motionTiming.imageReveal / 2, ease: motionTiming.ease, overwrite: true });
          if (marker) gsap.to(marker, { x: 0, y: 0, backgroundColor: "#faae2f", duration: motionTiming.interaction, overwrite: true });
        };
        link.addEventListener("pointerenter", enter);
        link.addEventListener("pointerleave", leave);
        return () => {
          link.removeEventListener("pointerenter", enter);
          link.removeEventListener("pointerleave", leave);
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    }

    if (hover === "services") {
      const cleanups = select<HTMLElement>(".home-service").map((row) => {
        const title = row.querySelector<HTMLElement>(".home-service__name");
        const arrow = row.querySelector<HTMLElement>(".home-service__arrow");
        const enter = () => {
          if (window.matchMedia("(hover: none)").matches) return;
          if (title) gsap.to(title, { x: 4, duration: motionTiming.interaction, ease: motionTiming.ease, overwrite: true });
          if (arrow) gsap.to(arrow, { x: 3, y: -3, duration: motionTiming.interaction, ease: motionTiming.ease, overwrite: true });
        };
        const leave = () => {
          if (title) gsap.to(title, { x: 0, duration: motionTiming.interaction, ease: motionTiming.ease, overwrite: true });
          if (arrow) gsap.to(arrow, { x: 0, y: 0, duration: motionTiming.interaction, ease: motionTiming.ease, overwrite: true });
        };
        row.addEventListener("pointerenter", enter);
        row.addEventListener("pointerleave", leave);
        return () => {
          row.removeEventListener("pointerenter", enter);
          row.removeEventListener("pointerleave", leave);
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    }

    return undefined;
  }, { scope, dependencies: [preset, hover], revertOnUpdate: true });

  return <div ref={scope} className={`motion-scope ${className}`.trim()}>{children}</div>;
}
