import { gsap, ScrollTrigger } from "@/lib/gsap";

const REVEAL_START = "top 88%";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Add restrained, once-only scroll reveals to motion-marked elements within a root. */
export function addScopedScrollReveals(root: HTMLElement) {
  if (prefersReducedMotion()) return () => undefined;
  const compactMotion = window.matchMedia("(max-width: 700px)").matches;

  root.querySelectorAll<HTMLElement>('[data-motion="reveal"]').forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: compactMotion ? 14 : 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: element, start: REVEAL_START, once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-motion-group]").forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-motion-item]");
    if (!items.length) return;
    gsap.fromTo(
      items,
      { autoAlpha: 0, y: compactMotion ? 12 : 20 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.58,
        stagger: 0.075,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: group, start: REVEAL_START, once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-motion-image]").forEach((frame) => {
    const image = frame.querySelector<HTMLElement>("img, picture, video");
    gsap.fromTo(
      frame,
      compactMotion ? { autoAlpha: 0, y: 12 } : { clipPath: "inset(0 0 100% 0)" },
      {
        ...(compactMotion ? { autoAlpha: 1, y: 0 } : { clipPath: "inset(0 0 0% 0)" }),
        duration: compactMotion ? 0.55 : 0.85,
        ease: "power3.inOut",
        clearProps: "clipPath,transform,opacity,visibility",
        scrollTrigger: { trigger: frame, start: "top 90%", once: true },
      },
    );
    if (image) {
      gsap.fromTo(
        image,
        { scale: compactMotion ? 1.015 : 1.045 },
        {
          scale: 1,
          duration: 1.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: frame, start: "top 90%", once: true },
        },
      );
    }
  });

  // Images and streamed content can change section heights after setup.
  let refreshFrame = 0;
  let active = true;
  const refresh = () => {
    if (!active) return;
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  root.addEventListener("load", refresh, true);
  const observer = new MutationObserver(refresh);
  observer.observe(root, { childList: true, subtree: true });
  document.fonts?.ready.then(refresh);

  return () => {
    active = false;
    root.removeEventListener("load", refresh, true);
    observer.disconnect();
    cancelAnimationFrame(refreshFrame);
  };
}
