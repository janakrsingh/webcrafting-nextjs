"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { services } from "@/data/services";
import { gsap, useGSAP } from "@/hooks/use-gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeService = services[activeIndex];

  useGSAP(
    () => {
      if (!visualRef.current || reducedMotion) return;
      gsap.fromTo(
        visualRef.current,
        { autoAlpha: 0, y: 12, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "power2.out", clearProps: "all" },
      );
    },
    { scope: sectionRef, dependencies: [activeIndex, reducedMotion], revertOnUpdate: true },
  );

  return (
    <section className="services-showcase section-pad" id="services" ref={sectionRef} aria-labelledby="services-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">What we do</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">03 — 10</span>
      </div>
      <div className="section-heading-row">
        <h2 className="section-heading" id="services-title" data-motion="reveal">One partner. The right capabilities.</h2>
        <p data-motion="reveal">From the first idea to the finished experience, bring the right disciplines together.</p>
      </div>

      <div className="services-showcase__grid">
        <div className="services-showcase__list" data-motion-group>
          {services.map((service, index) => (
            <Link
              className={`service-row${index === activeIndex ? " is-active" : ""}`}
              data-motion-item
              href={`/services/${service.slug}`}
              key={service.slug}
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <span className="service-row__number">0{index + 1}</span>
              <span className="service-row__content">
                <span className="service-row__title">{service.title}</span>
                <span className="service-row__summary">{service.summary}</span>
                <span className="service-row__tags">
                  {service.items?.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
                </span>
              </span>
              <ArrowUpRight className="service-row__arrow" size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          ))}
        </div>
        {activeService.image && (
          <div className="services-showcase__visual" ref={visualRef} key={activeService.slug}>
            <Image
              src={activeService.image}
              alt={`${activeService.title} service visual`}
              fill
              sizes="(max-width: 760px) 100vw, 40vw"
              className="services-showcase__image"
            />
            <span className="services-showcase__visual-caption">{activeService.title}</span>
          </div>
        )}
      </div>
    </section>
  );
}
