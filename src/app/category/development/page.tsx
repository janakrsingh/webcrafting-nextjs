import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/pages/page-intro";
import { insights, getReadingTime } from "@/data/insights";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Development Insights",
  description: "Webcrafting journal articles about web development.",
  path: "/category/development/",
});

export default function DevelopmentCategoryPage() {
  const articles = insights.filter((article) => article.category === "Development");
  return (
    <main className="inner-page">
      <PageIntro eyebrow="Journal category" title="Development" description="Articles filed under Development in Webcrafting’s journal." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights/" }, { label: "Development" }]} />
      <section className="category-articles page-gutter section-space">{articles.map((article, index) => <article className="category-article" key={article.slug}><span>0{index + 1}</span><div><p className="insight-meta">{article.dateLabel} · {getReadingTime(article)}</p><h2><Link href={`/${article.slug}/`}>{article.title}</Link></h2><p>{article.excerpt}</p></div><Link aria-label={`Read ${article.title}`} href={`/${article.slug}/`}>↗</Link></article>)}</section>
    </main>
  );
}
