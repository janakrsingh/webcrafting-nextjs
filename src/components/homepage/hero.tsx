import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { ButtonLink } from "@/components/ui/button-link";

export function Hero() {
  const { hero } = homepageContent;

  return (
    <section className="home-hero page-gutter" aria-labelledby="hero-title">
      <div className="home-hero__topline">
        <p className="eyebrow"><span className="eyebrow__index">01</span>{hero.eyebrow}</p>
        <a className="home-hero__jump" href="#agency-introduction" aria-label="Scroll to agency introduction">
          <ArrowDownRight aria-hidden="true" size={20} />
        </a>
      </div>

      <div className="home-hero__body">
        <h1 id="hero-title" className="home-hero__title">
          <span>Digital experiences.</span>
          <span>Built to <em>move</em> businesses forward.</span>
        </h1>
        <div className="home-hero__aside">
          <span className="home-hero__orange-rule" aria-hidden="true" />
          <p>{hero.description}</p>
          <div className="home-hero__actions">
            <ButtonLink href={hero.primaryAction.href} icon={<ArrowDownRight aria-hidden="true" size={18} />}>
              {hero.primaryAction.label}
            </ButtonLink>
            <ButtonLink
              href={hero.secondaryAction.href}
              variant="secondary"
              icon={<ArrowUpRight aria-hidden="true" size={18} />}
            >
              {hero.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="home-hero__baseline" aria-hidden="true">
        <span>Strategy / Design / Development</span>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
