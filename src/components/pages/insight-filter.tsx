"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { insightCategories, insights, getReadingTime } from "@/data/insights";

export function InsightFilter() {
  const [category, setCategory] = useState("All");
  const articles = category === "All" ? insights : insights.filter((article) => article.category === category);

  return (
    <div className="directory-content">
      <div className="filter-bar" aria-label="Filter insights by category">
        {insightCategories.map((item) => (
          <button key={item} type="button" className="filter-chip" aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="filter-status" aria-live="polite">Showing {articles.length} {articles.length === 1 ? "article" : "articles"}</p>
      <div className="directory-insights">
        {articles.map((article, index) => (
          <article className="directory-insight" key={article.slug}>
            <Link className="directory-insight__image" href={`/${article.slug}/`} aria-label={`Read ${article.title}`}>
              {article.coverImage ? <Image src={article.coverImage} alt={article.coverImageAlt} fill sizes="(max-width: 767px) 100vw, 42vw" /> : <span className="directory-insight__placeholder">{article.category}</span>}
              <span className="directory-insight__number">0{index + 1}</span>
            </Link>
            <div className="directory-insight__content">
              <div className="insight-meta"><span>{article.category}</span><span>{getReadingTime(article)}</span></div>
              <h2><Link href={`/${article.slug}/`}>{article.title}</Link></h2>
              <p>{article.excerpt}</p>
              <time dateTime={article.publishedAt}>{article.dateLabel}</time>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
