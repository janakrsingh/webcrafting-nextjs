"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useRef } from "react";
import { gsap, useGSAP } from "@/hooks/use-gsap";

interface ArrowLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  variant?: "primary" | "text";
  external?: boolean;
}

export function ArrowLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  ...props
}: ArrowLinkProps) {
  const arrowRef = useRef<HTMLSpanElement>(null);
  const { contextSafe } = useGSAP();

  const moveArrow = (x: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    contextSafe(() => {
      if (arrowRef.current) {
        gsap.to(arrowRef.current, { x, duration: 0.2, ease: "power2.out" });
      }
    })();
  };

  const classes = ["arrow-link", `arrow-link--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      <span className="arrow-link__arrow" ref={arrowRef} aria-hidden="true">
        ↗
      </span>
    </>
  );

  if (external) {
    return (
      <a
        className={classes}
        href={href}
        onMouseEnter={() => moveArrow(4)}
        onMouseLeave={() => moveArrow(0)}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      className={classes}
      href={href}
      onMouseEnter={() => moveArrow(4)}
      onMouseLeave={() => moveArrow(0)}
      {...props}
    >
      {content}
    </Link>
  );
}
