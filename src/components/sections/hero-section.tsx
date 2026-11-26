import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";

export function HeroSection() {
  return (
    <section className="home-hero" aria-labelledby="hero-title" data-motion-hero>
      <div className="home-hero__copy">
        <p className="eyebrow" data-motion-hero-eyebrow>Webcrafting Digital Agency · Mumbai, India</p>
        <h1 id="hero-title" data-motion-hero-title>
          Digital experiences.
          <br />
          <span>Built to move</span>{" "}businesses forward.
        </h1>
        <p className="home-hero__intro" data-motion-hero-intro>
          We design and develop meaningful digital experiences that help ambitious businesses build,
          grow and stand out.
        </p>
        <div className="home-hero__actions" data-motion-hero-actions>
          <ArrowLink href="#featured-work" variant="primary">Explore our work</ArrowLink>
          <ArrowLink href="/contact" variant="text">Start a project</ArrowLink>
        </div>
      </div>

      <div className="home-hero__visual">
        <div className="home-hero__image-wrap" data-motion-hero-image>
          <Image
            src="/images/project-weeb-world.webp"
            alt="Weeb World storefront website shown in the agency’s featured work"
            fill
            priority
            sizes="(max-width: 900px) 90vw, 48vw"
            className="home-hero__image"
          />
        </div>
        <div className="home-hero__image-caption">
          <span>Selected work</span>
          <Link href="https://weebworld.com/" target="_blank" rel="noreferrer">
            Weeb World <span aria-hidden="true">↗</span>
          </Link>
          <span className="home-hero__caption-type">E-commerce website</span>
        </div>
        <div className="home-hero__index" aria-hidden="true">01 / 04</div>
      </div>
      <a className="home-hero__scroll" href="#agency-introduction">
        <span className="home-hero__scroll-line" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  );
}
