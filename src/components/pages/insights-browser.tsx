"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { insights } from "@/data/insights";

const PAGE_SIZE = 1;

export function InsightsBrowser() {
  const categories = ["All", ...Array.from(new Set(insights.map((post) => post.category)))];
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const featured = insights[0];
  const featureIsSeparate = Boolean(featured && category === "All" && !query.trim());
  const showFeatured = featureIsSeparate && page === 1;
  const filtered = useMemo(() => insights.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const matchesQuery = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query.toLowerCase().trim());
    return matchesCategory && matchesQuery;
  }), [category, query]);
  const listing = featureIsSeparate ? filtered.filter((post) => post.slug !== featured?.slug) : filtered;
  const pageCount = Math.max(1, Math.ceil(listing.length / PAGE_SIZE));
  const visible = listing.slice((Math.min(page, pageCount) - 1) * PAGE_SIZE, Math.min(page, pageCount) * PAGE_SIZE);

  const updateCategory = (value: string) => { setCategory(value); setPage(1); };
  const updateQuery = (value: string) => { setQuery(value); setPage(1); };

  return (
    <>
      {showFeatured && featured && <section className="featured-article inner-section">
        <div className="section-kicker"><span className="eyebrow">Featured article</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">01</span></div>
        <div className="featured-article__grid"><Link className="featured-article__image" href={featured.href}><Image src={featured.image} alt="" fill sizes="(max-width: 760px) 100vw, 55vw" /></Link><div className="featured-article__copy"><div className="insight-listing-card__meta"><span>{featured.category}</span><time dateTime={featured.dateISO}>{featured.publishedAt}</time><span>{featured.readingTime}</span></div><h2><Link href={featured.href}>{featured.title}</Link></h2><p>{featured.excerpt}</p><Link className="text-link" href={featured.href}>Read the article <span aria-hidden="true">↗</span></Link></div></div>
      </section>}
      <section className="inner-section insights-list-section">
        <div className="section-kicker"><span className="eyebrow">Browse the journal</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">LATEST</span></div>
        <div className="insights-browser">
          <div className="insights-controls">
            <div className="filter-list" role="group" aria-label="Filter articles by category">
              {categories.map((item) => <button type="button" key={item} onClick={() => updateCategory(item)} aria-pressed={category === item}>{item}</button>)}
            </div>
            <label className="search-field"><span>Search articles</span><input type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search the journal" /></label>
          </div>
          {visible.length ? <div className="insight-listing-grid">
            {visible.map((post) => (
              <article className="insight-listing-card" key={post.slug}>
                <Link href={post.href} className="insight-listing-card__image"><Image src={post.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" /></Link>
                <div className="insight-listing-card__meta"><span>{post.category}</span><time dateTime={post.dateISO}>{post.publishedAt}</time><span>{post.readingTime}</span></div>
                <h2><Link href={post.href}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <Link className="text-link" href={post.href}>Read article <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div> : <div className="empty-state" role="status"><p>No articles match that search.</p><span>Try another title or choose a different category.</span></div>}
          <nav className="pagination" aria-label="Article pagination">
            <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page <= 1}>Previous</button>
            <span>Page {Math.min(page, pageCount)} of {pageCount}</span>
            <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page >= pageCount}>Next</button>
          </nav>
        </div>
      </section>
    </>
  );
}
