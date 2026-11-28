import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { SectionLabel } from "@/components/ui/section-label";
import { ButtonLink } from "@/components/ui/button-link";

export function InsightsSection() {
  const [featured, ...latest] = homepageContent.insights;

  return (
    <section className="insights-section section-space page-gutter" aria-labelledby="insights-title">
      <div className="insights-section__heading">
        <SectionLabel number="09" label="Latest insights" />
        <div className="insights-section__heading-row">
          <h2 id="insights-title" className="display-heading">Notes from the journal.</h2>
          <ButtonLink href="/insights/" variant="text" icon={<ArrowUpRight aria-hidden="true" size={18} />}>
            Explore all insights
          </ButtonLink>
        </div>
      </div>
      <div className="insights-layout">
        <article className="insight-feature">
          <a className="insight-feature__image" href={featured.href} aria-label={`Read: ${featured.title}`}>
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 58vw"
            />
            <span aria-hidden="true"><ArrowUpRight size={20} /></span>
          </a>
          <div className="insight-meta"><span>{featured.category}</span><span>{featured.readTime}</span></div>
          <a href={featured.href} className="insight-title">{featured.title}</a>
          <time dateTime="2026-01-18">{featured.date}</time>
        </article>
        <div className="insight-list">
          {latest.map((article, index) => (
            <article className="insight-row" key={article.href}>
              <a className="insight-row__image" href={article.href} aria-label={`Read: ${article.title}`}>
                <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 767px) 34vw, 20vw" />
              </a>
              <div className="insight-row__content">
                <div className="insight-meta"><span>{article.category}</span><span>{article.readTime}</span></div>
                <a className="insight-title" href={article.href}>{article.title}</a>
                <time dateTime="2026-01-18">{article.date}</time>
              </div>
              <span className="insight-row__index">0{index + 2}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
