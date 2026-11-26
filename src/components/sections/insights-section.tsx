import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { insights } from "@/data/insights";

export function InsightsSection() {
  return (
    <section className="insights-section section-pad" id="insights" aria-labelledby="insights-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">From the journal</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">08 — 10</span>
      </div>
      <div className="section-heading-row">
        <h2 className="section-heading" id="insights-title" data-motion="reveal">Ideas for the digital world.</h2>
        <Link className="text-link" href="/insights" data-motion="reveal">Explore all insights <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="insights-grid" data-motion-group>
        {insights.map((insight) => (
          <article className="insight-card" data-motion-item key={insight.slug}>
            <Link className="insight-card__image-link" href={insight.href} aria-label={`Read ${insight.title}`}>
              <div className="insight-card__image-wrap" data-motion-image>
                <Image src={insight.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" className="insight-card__image" />
                <span className="insight-card__arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </div>
            </Link>
            <div className="insight-card__meta"><span>{insight.category}</span><span>{insight.readingTime}</span></div>
            <h3><Link href={insight.href}>{insight.title}</Link></h3>
            <time dateTime="2026-01-18">{insight.publishedAt}</time>
          </article>
        ))}
      </div>
    </section>
  );
}
