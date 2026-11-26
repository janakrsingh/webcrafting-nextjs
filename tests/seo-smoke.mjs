import assert from "node:assert/strict";

const base = process.env.SEO_BASE_URL || "http://localhost:3101";
const get = async (path) => fetch(new URL(path, base), { redirect: "manual" });

const [homeResponse, robotsResponse, sitemapResponse, aboutRedirect, articleResponse] = await Promise.all([
  get("/"), get("/robots.txt"), get("/sitemap.xml"), get("/about/?source=legacy"), get("/insights/future-of-web-development-trends-2026"),
]);
const [home, robots, sitemap, article] = await Promise.all([homeResponse.text(), robotsResponse.text(), sitemapResponse.text(), articleResponse.text()]);

assert.equal(homeResponse.status, 200);
assert.match(home, /<link rel="canonical" href="https:\/\/webcrafting\.in\/?"/);
assert.match(home, /property="og:url" content="https:\/\/webcrafting\.in\/?"/);
assert.ok(home.includes('"@type":"Organization"'), "homepage includes Organization JSON-LD");
assert.equal(robotsResponse.status, 200);
assert.ok(robots.includes("Disallow: /api/"));
assert.ok(robots.includes("https://webcrafting.in/sitemap.xml"));
assert.equal(sitemapResponse.status, 200);
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(sitemapUrls.length, 21, "sitemap has expected current canonical route count");
assert.ok(sitemapUrls.every((url) => url === "https://webcrafting.in" || url.startsWith("https://webcrafting.in/")), "sitemap entries use the production origin");
assert.equal(aboutRedirect.status, 301);
assert.equal(new URL(aboutRedirect.headers.get("location"), base).pathname, "/about-us");
assert.equal(new URL(aboutRedirect.headers.get("location"), base).search, "?source=legacy");
assert.equal(articleResponse.status, 200);
assert.ok(article.includes('"@type":"Article"'), "article includes Article JSON-LD");
assert.ok(article.includes('"@type":"BreadcrumbList"'), "interior page includes BreadcrumbList JSON-LD");
assert.ok(article.includes('<link rel="canonical" href="https://webcrafting.in/insights/future-of-web-development-trends-2026"'));

const crawl = await Promise.all(sitemapUrls.map(async (url) => {
  const response = await get(new URL(url).pathname);
  return { url, status: response.status, html: await response.text() };
}));
assert.deepEqual(crawl.filter((entry) => entry.status !== 200).map(({ url, status }) => ({ url, status })), [], "all sitemap URLs respond with 200");
for (const page of crawl) {
  const expected = new URL(page.url);
  const canonical = page.html.match(/<link rel="canonical" href="([^"]+)"/);
  const title = page.html.match(/<title>(.*?)<\/title>/);
  const description = page.html.match(/<meta name="description" content="([^"]*)"/);
  assert.ok(canonical && title && description, `${expected.pathname} has title, description and canonical`);
  assert.equal(canonical[1], page.url, `${expected.pathname} has exact self canonical`);
  assert.ok(!page.html.includes('<meta name="robots" content="noindex'), `${expected.pathname} is not accidentally noindexed`);
}
assert.equal(new Set(crawl.map((page) => page.html.match(/<title>(.*?)<\/title>/)?.[1])).size, crawl.length, "all sitemap page titles are unique");
assert.equal(new Set(crawl.map((page) => page.html.match(/<meta name="description" content="([^"]*)"/)?.[1])).size, crawl.length, "all sitemap descriptions are unique");
const movedPaths = [
  "/about/", "/high-performance-web-development-best-practices/", "/ui-ux-design-drives-product-success/",
  "/why-seo-is-important-for-long-term-digital-marketing/", "/future-of-web-development-trends-2026/",
];
for (const path of movedPaths) assert.equal((await get(path)).status, 301, `${path} returns a permanent 301`);
const missingArticle = await get("/insights/not-a-real-article");
assert.equal(missingArticle.status, 404, "unknown article slugs return 404");
console.log(`SEO smoke passed: robots, sitemap (${sitemapUrls.length} URLs), canonical/meta/schema and 301 redirect.`);
