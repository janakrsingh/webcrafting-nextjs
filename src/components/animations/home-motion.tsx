"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { gsap, useGSAP } from "@/hooks/use-gsap";
import { addScopedScrollReveals, prefersReducedMotion } from "@/lib/gsap/animations";

export function HomeMotion({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const main = mainRef.current;
      if (!main || prefersReducedMotion()) return;

      const hero = main.querySelector<HTMLElement>("[data-motion-hero]");
      if (hero) {
        const compactMotion = window.matchMedia("(max-width: 700px)").matches;
        const title = hero.querySelector("[data-motion-hero-title]");
        const eyebrow = hero.querySelector("[data-motion-hero-eyebrow]");
        const intro = hero.querySelector("[data-motion-hero-intro]");
        const actions = hero.querySelector("[data-motion-hero-actions]");
        const visual = hero.querySelector("[data-motion-hero-image]");
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (eyebrow) timeline.fromTo(eyebrow, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.42 });
        if (title) timeline.fromTo(title, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.78 }, "-=0.12");
        if (intro) timeline.fromTo(intro, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.28");
        if (actions) timeline.fromTo(actions, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.42 }, "-=0.22");
        if (visual) {
          timeline.fromTo(
            visual,
            compactMotion ? { autoAlpha: 0, y: 12 } : { autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
            compactMotion
              ? { autoAlpha: 1, y: 0, duration: 0.55 }
              : { autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power3.inOut" },
            "-=0.7",
          );
        }
      }

      return addScopedScrollReveals(main);
    },
    { scope: mainRef },
  );

  return (
    <main className="home-page" id="main-content" ref={mainRef}>
      {children}
    </main>
  );
}
