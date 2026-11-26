import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { insights } from "@/data/insights";
import { pageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl, defaultShareImage, siteName } from "@/lib/seo/site";

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = insights.find((item) => item.slug === slug);
  return post ? pageMetadata({ title: post.title, description: post.excerpt ?? post.title, path: `/insights/${post.slug}`, image: post.image || defaultShareImage }) : { robots: { index: false, follow: false } };
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = insights.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = insights.filter((item) => item.slug !== post.slug).slice(0, 2);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.image)],
    datePublished: post.dateISO,
    mainEntityOfPage: absoluteUrl(`/insights/${post.slug}`),
    publisher: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
  };
  return (
    <main className="inner-page article-page" id="main-content">
      <SiteBreadcrumb items={[{ name: "Insights", path: "/insights" }, { name: post.title, path: `/insights/${post.slug}` }]} />
      <JsonLd data={articleSchema} />
      <header className="article-header"><p className="eyebrow"><Link href="/insights">Insights</Link><span aria-hidden="true">/</span>{post.category}</p><h1>{post.title}</h1><div className="article-meta"><time dateTime={post.dateISO}>{post.publishedAt}</time><span>{post.readingTime}</span></div></header>
      <div className="article-cover"><Image src={post.image} alt="" fill priority sizes="(max-width: 760px) 100vw, 90vw" /></div>
      <article className="article-body">
        <p className="article-lede">{post.excerpt}</p>
        {post.sections?.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}
        <p className="article-source-note">This article reflects material published in the Webcrafting Digital Agency journal.</p>
      </article>
      <section className="related-articles inner-section"><div className="section-kicker"><span className="eyebrow">Continue reading</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">RELATED</span></div><div className="related-articles__grid">{related.map((item) => <article key={item.slug}><span className="eyebrow">{item.category} · {item.readingTime}</span><h2><Link href={item.href}>{item.title}</Link></h2><Link className="text-link" href={item.href}>Read article <span aria-hidden="true">↗</span></Link></article>)}</div></section>
    </main>
  );
}
