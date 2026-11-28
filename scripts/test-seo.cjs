/* eslint @typescript-eslint/no-require-imports: "off" */
const assert = require("node:assert/strict");
const net = require("node:net");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { blogPosts } = require("../src/content/blog-posts.ts");
const { services } = require("../src/content/services.ts");
const { projects } = require("../src/content/projects.ts");
const { siteConfig } = require("../src/content/site-config.ts");

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") return reject(new Error("Could not allocate port."));
      server.close((error) => error ? reject(error) : resolve(address.port));
    });
  });
}

async function waitForServer(url, child) {
  const started = Date.now();
  while (Date.now() - started < 30000) {
    if (child.exitCode !== null) throw new Error("Production server exited before startup.");
    try { if ((await fetch(url)).ok) return; } catch { /* Wait for the server socket. */ }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error("Timed out waiting for Next.js production server.");
}

function matchAll(text, regex) { return [...text.matchAll(regex)]; }

async function main() {
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, [path.resolve("node_modules/next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    cwd: process.cwd(), env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" }, stdio: "ignore",
  });
  try {
    await waitForServer(base, child);
    const routes = ["/", "/about/", "/services/", "/clients/", "/insights/", "/category/development/", "/contact/", "/privacy-policy/", "/terms-of-service/", ...services.map((item) => item.href), ...blogPosts.map((item) => `/${item.slug}/`), ...projects.map((item) => item.detailHref)];
    const titles = new Set();
    const descriptions = new Set();
    const internalHrefs = new Set();
    let structuredDataCount = 0;

    for (const route of routes) {
      const response = await fetch(`${base}${route}`);
      assert.equal(response.status, 200, `${route} must return HTTP 200.`);
      const html = await response.text();
      const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/&amp;/g, "&").trim();
      const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1];
      const canonicals = matchAll(html, /<link rel="canonical" href="([^"]+)"/gi);
      const h1s = matchAll(html, /<h1\b/gi);
      assert.ok(title, `${route} must have a title.`);
      assert.ok(description, `${route} must have a meta description.`);
      assert.equal(canonicals.length, 1, `${route} must have exactly one canonical.`);
      assert.equal(new URL(canonicals[0][1]).pathname, route, `${route} canonical must match its trailing-slash URL.`);
      assert.equal(h1s.length, 1, `${route} must have exactly one H1.`);
      assert.match(html, /<meta property="og:title" content="[^"]+"/i, `${route} must have Open Graph title.`);
      assert.match(html, /<meta property="og:description" content="[^"]+"/i, `${route} must have Open Graph description.`);
      assert.match(html, /<meta name="twitter:card" content="summary_large_image"/i, `${route} must have Twitter card metadata.`);
      if (!route.startsWith("/clients/") && route !== "/privacy-policy/" && route !== "/terms-of-service/") {
        assert.ok(!titles.has(title), `Duplicate title: ${title}`);
        assert.ok(!descriptions.has(description), `Duplicate description: ${description}`);
        titles.add(title);
        descriptions.add(description);
      }
      for (const image of matchAll(html, /<img\b[^>]*>/gi)) assert.match(image[0], /\balt="/i, `${route} contains an image without alt.`);
      for (const script of matchAll(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
        const data = JSON.parse(script[1]);
        assert.ok(data["@type"], `${route} JSON-LD must have @type.`);
        structuredDataCount += 1;
      }
      for (const href of matchAll(html, /\bhref="([^"#]+)"/gi)) {
        const value = href[1].replace(/&amp;/g, "&");
        if (value.startsWith("/") && !value.startsWith("//")) internalHrefs.add(new URL(value, base).pathname);
      }
    }

    for (const href of internalHrefs) {
      const response = await fetch(`${base}${href}`, { redirect: "manual" });
      assert.ok(response.status < 400, `Internal link ${href} returned ${response.status}.`);
    }

    const sitemap = await fetch(`${base}/sitemap.xml`);
    assert.equal(sitemap.status, 200, "Sitemap must return HTTP 200.");
    const sitemapText = await sitemap.text();
    assert.match(sitemapText, new RegExp(siteConfig.origin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), "Sitemap should use the canonical production origin.");
    for (const excluded of ["/privacy-policy/", "/terms-of-service/", ...projects.map((project) => project.detailHref)]) {
      assert.ok(!sitemapText.includes(`${siteConfig.origin}${excluded}`), `${excluded} should remain excluded from the sitemap until complete verified content exists.`);
    }
    const robots = await fetch(`${base}/robots.txt`);
    assert.equal(robots.status, 200, "robots.txt must return HTTP 200.");
    assert.match(await robots.text(), /Sitemap:\s*https:\/\/webcrafting\.in\/sitemap\.xml/i);
    assert.ok(structuredDataCount > routes.length, "Expected organization, breadcrumb, service, and article JSON-LD in server-rendered HTML.");
    const normalized = await fetch(`${base}/about`, { redirect: "manual" });
    assert.equal(normalized.status, 308, "Non-trailing-slash requests should receive Next.js permanent URL normalization.");
    assert.equal(normalized.headers.get("location"), "/about/", "Slash-normalized redirects must go directly to the canonical route.");
    assert.equal((await fetch(`${base}/favicon.svg`)).status, 200, "The declared SVG favicon must exist.");

    console.log(`SEO crawl passed: ${routes.length} routes, ${internalHrefs.size} unique internal links, unique indexable titles/descriptions, canonicals, OG/Twitter, H1s, image alts, JSON-LD, sitemap and robots.`);
  } finally {
    child.kill();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
