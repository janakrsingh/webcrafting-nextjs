/* eslint @typescript-eslint/no-require-imports: "off" */
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

// Load the TypeScript source data without requiring a separate TS runtime.
require.extensions[".ts"] = (loadedModule, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const compiled = ts.transpile(source, {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    esModuleInterop: true,
  });
  loadedModule._compile(compiled, filename);
};

const originalResolve = Module._resolveFilename;
Module._resolveFilename = function resolveContentAlias(request, parent, ...args) {
  const mapped = request.startsWith("@/") ? path.resolve(process.cwd(), "src", request.slice(2)) : request;
  return originalResolve.call(this, mapped, parent, ...args);
};

const { faqs } = require("../src/content/faqs.ts");
const { blogCategories, blogPosts } = require("../src/content/blog-posts.ts");
const { footerNavigation, mainNavigation } = require("../src/content/navigation.ts");
const { projects } = require("../src/content/projects.ts");
const { services } = require("../src/content/services.ts");
const { siteConfig } = require("../src/content/site-config.ts");
const { testimonials } = require("../src/content/testimonials.ts");

const errors = [];
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const projectCategories = ["Ecommerce Website", "Web Development", "Web Design", "Ecommerce Website Development"];
const knownServiceSlugs = new Set(services.map((item) => item.slug));
const knownProjectSlugs = new Set(projects.map((item) => item.slug));
const knownPostSlugs = new Set(blogPosts.map((item) => item.slug));

function required(value, label) {
  if (typeof value !== "string" || value.trim().length === 0) errors.push(`${label} is required.`);
}

function validateSlug(slug, label) {
  if (!slugPattern.test(slug)) errors.push(`${label} has invalid slug "${slug}". Use lowercase kebab-case.`);
}

function duplicates(values, label) {
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) errors.push(`Duplicate ${label}: "${value}".`);
    seen.add(value);
  }
}

function localImage(assetPath, label, requiredImage = false) {
  if (assetPath === null) {
    if (requiredImage) errors.push(`${label} is required.`);
    return;
  }
  if (typeof assetPath !== "string" || !assetPath.startsWith("/") || assetPath.startsWith("//") || assetPath.split("/").includes("..")) {
    errors.push(`${label} must be a local public path beginning with one slash.`);
    return;
  }
  const publicRoot = path.resolve(process.cwd(), "public");
  const absolutePath = path.resolve(publicRoot, assetPath.slice(1));
  if (!absolutePath.startsWith(`${publicRoot}${path.sep}`) || !fs.existsSync(absolutePath)) errors.push(`${label} does not resolve to an existing file in public/: ${assetPath}`);
}

for (const [name, rows] of [["service", services], ["project", projects], ["blog post", blogPosts], ["FAQ", faqs]]) {
  duplicates(rows.map((row) => row.slug), `${name} slug`);
  rows.forEach((row) => validateSlug(row.slug, name));
}

const routes = ["/", "/about/", "/services/", "/clients/", "/insights/", "/contact/", "/privacy-policy/", "/terms-of-service/", "/category/development/"];
routes.push(...services.map((item) => item.href), ...projects.map((item) => item.detailHref), ...blogPosts.map((item) => `/${item.slug}/`));
duplicates(routes, "generated route");

for (const service of services) {
  required(service.title, `Service ${service.slug} title`);
  required(service.description, `Service ${service.slug} description`);
  if (service.href !== `/services/${service.slug}/`) errors.push(`Service ${service.slug} href must preserve /services/${service.slug}/.`);
  if (service.offerings.length === 0) errors.push(`Service ${service.slug} must include at least one offering.`);
  for (const related of service.relatedServiceSlugs) if (!knownServiceSlugs.has(related)) errors.push(`Service ${service.slug} references unknown related service "${related}".`);
}

for (const project of projects) {
  required(project.name, `Project ${project.slug} name`);
  required(project.description, `Project ${project.slug} description`);
  required(project.imageAlt, `Project ${project.slug} image alt text`);
  if (project.detailHref !== `/clients/${project.slug}/`) errors.push(`Project ${project.slug} detailHref must be /clients/${project.slug}/.`);
  if (!projectCategories.includes(project.category)) errors.push(`Project ${project.slug} has unknown category "${project.category}".`);
  localImage(project.image, `Project ${project.slug} image`, true);
  if (project.gallery.length === 0) errors.push(`Project ${project.slug} must have at least one gallery image.`);
  project.gallery.forEach((image, index) => localImage(image, `Project ${project.slug} gallery image ${index + 1}`, true));
  for (const related of project.relatedProjectSlugs) if (!knownProjectSlugs.has(related)) errors.push(`Project ${project.slug} references unknown related project "${related}".`);
}

for (const testimonial of testimonials) {
  required(testimonial.quote, `Testimonial by ${testimonial.name} quote`);
  required(testimonial.name, "Testimonial name");
  required(testimonial.role, `Testimonial by ${testimonial.name} role`);
  if (testimonial.relatedProjectSlug && !knownProjectSlugs.has(testimonial.relatedProjectSlug)) errors.push(`Testimonial by ${testimonial.name} references unknown project "${testimonial.relatedProjectSlug}".`);
}

for (const post of blogPosts) {
  required(post.title, `Blog post ${post.slug} title`);
  required(post.excerpt, `Blog post ${post.slug} excerpt`);
  if (!blogCategories.includes(post.category)) errors.push(`Blog post ${post.slug} has unknown category "${post.category}".`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt) || Number.isNaN(Date.parse(post.publishedAt))) errors.push(`Blog post ${post.slug} has invalid publishedAt date.`);
  localImage(post.coverImage, `Blog post ${post.slug} cover image`);
  if (post.coverImage && !post.coverImageAlt.trim()) errors.push(`Blog post ${post.slug} needs coverImageAlt when a cover image is set.`);
  if (post.sections.length === 0) errors.push(`Blog post ${post.slug} must include at least one content section.`);
  for (const related of post.relatedPostSlugs) if (!knownPostSlugs.has(related)) errors.push(`Blog post ${post.slug} references unknown related post "${related}".`);
}

function validateNavigation(items, context) {
  for (const item of items) {
    required(item.label, `${context} navigation label`);
    if (!item.href.startsWith("/") || !routes.includes(item.href)) errors.push(`${context} navigation item "${item.label}" points to an unknown internal route: ${item.href}`);
    if (item.children) validateNavigation(item.children, `${context}/${item.label}`);
  }
}

validateNavigation(mainNavigation, "Main");
Object.entries(footerNavigation).forEach(([group, items]) => validateNavigation(items, `Footer/${group}`));

required(siteConfig.name, "Site name");
required(siteConfig.origin, "Site origin");
required(siteConfig.contact.email, "Contact email");
required(siteConfig.contact.phoneDisplay, "Contact phone");
if (!/^https:\/\//.test(siteConfig.origin)) errors.push("Site origin must use HTTPS.");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.contact.email)) errors.push("Contact email is not valid.");
if (siteConfig.contact.phoneHref.replace(/[^0-9+]/g, "") !== siteConfig.contact.phoneHref) errors.push("Contact phoneHref must contain only + and digits.");

for (const faq of faqs) {
  required(faq.question, `FAQ ${faq.slug} question`);
  required(faq.answer, `FAQ ${faq.slug} answer`);
  if (faq.serviceSlug && !knownServiceSlugs.has(faq.serviceSlug)) errors.push(`FAQ ${faq.slug} references unknown service "${faq.serviceSlug}".`);
  for (const related of faq.relatedServiceSlugs) if (!knownServiceSlugs.has(related)) errors.push(`FAQ ${faq.slug} references unknown related service "${related}".`);
}

if (errors.length > 0) {
  console.error(`Content validation failed with ${errors.length} issue(s):\n- ${errors.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`Content validation passed: ${services.length} services, ${projects.length} projects, ${testimonials.length} testimonials, ${blogPosts.length} posts, ${faqs.length} FAQs.`);
}
