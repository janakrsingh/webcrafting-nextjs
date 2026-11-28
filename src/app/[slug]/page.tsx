import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getInsight, getRelatedInsights, getReadingTime, insights } from "@/data/insights";
import { pageCopy } from "@/content/pages";
import { createPageMetadata, jsonLd, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site-config";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return { title: "Article not found" };
  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/${article.slug}/`,
    type: "article",
    image: article.coverImage ?? "/images/projects/weeb-world.webp",
    publishedTime: article.publishedAt,
  });
}

export default async function ArticlePage({ params }: RouteProps) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const related = getRelatedInsights(slug);
  const copy = pageCopy.articleDetail;

  return (
    <main className="inner-page article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        articleSection: article.category,
        mainEntityOfPage: absoluteUrl(`/${article.slug}/`),
        ...(article.coverImage ? { image: absoluteUrl(article.coverImage) } : {}),
        author: { "@type": "Organization", "@id": `${siteConfig.origin}/#organization`, name: siteConfig.name },
        publisher: { "@type": "Organization", "@id": `${siteConfig.origin}/#organization`, name: siteConfig.name },
      })} />
      <header className="article-hero page-gutter">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights/" }, { label: article.title }]} />
        <p className="inner-hero__eyebrow">{article.category}</p>
        <h1 className="inner-hero__title">{article.title}</h1>
        <div className="article-byline"><time dateTime={article.publishedAt}>{article.dateLabel}</time><span>{getReadingTime(article)}</span></div>
        {article.coverImage ? <div className="article-cover"><Image src={article.coverImage} alt={article.coverImageAlt} fill priority sizes="(max-width: 767px) 100vw, 84vw" /></div> : null}
      </header>
      <article className="article-body">
        <p className="article-lede">{article.excerpt}</p>
        {article.sections.map((section) => <section className="article-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.points ? <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}</section>)}
      </article>
      <section className="related-section section-space page-gutter"><p className="section-kicker">{copy.relatedEyebrow}</p><h2 className="inner-section-title">{copy.relatedTitle}</h2><div className="related-grid">{related.map((item) => <Link className="related-project" href={`/${item.slug}/`} key={item.slug}><span>{item.category} · {getReadingTime(item)}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span></Link>)}</div><Link className="inline-arrow" href="/insights/">{copy.allInsights} <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
