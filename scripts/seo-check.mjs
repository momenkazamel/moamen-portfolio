#!/usr/bin/env node
/**
 * Crawls every sitemap URL on a running copy of the site and fails on SEO
 * mistakes. Usage: npm run build && npx next start -p 3100, then
 *   npm run seo:check -- http://localhost:3100
 * Reads only; it never submits a form or runs the page's analytics.
 */
const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const errors = [];
const warnings = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
/** "https://site" and "https://site/" are the same URL. */
const same = (u) => (u ? new URL(u).href : u);
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? decode(m[1]) : undefined;
};

const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => same(m[1]));
const SITE = new URL(urls[0]).origin;
const robots = await (await fetch(`${BASE}/robots.txt`)).text();
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("/robots.txt", "sitemap line missing or on another host");

const pages = new Map();
const titles = new Map();
const descriptions = new Map();
const links = new Map();

for (const url of urls) {
  const path = url.slice(SITE.length) || "/";
  const res = await fetch(BASE + path, { redirect: "manual" });
  if (res.status !== 200) { fail(path, `status ${res.status}`); continue; }
  const html = await res.text();
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const tags = (name) => body.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) ?? [];
  const meta = (key, value) => tags("meta").find((t) => attr(t, key) === value);
  const title = decode(body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = attr(meta("name", "description") ?? "", "content") ?? "";
  const canonical = same(attr(tags("link").find((t) => attr(t, "rel") === "canonical") ?? "", "href"));
  const alternates = Object.fromEntries(
    tags("link").filter((t) => attr(t, "hreflang")).map((t) => [attr(t, "hreflang").toLowerCase(), same(attr(t, "href"))]),
  );
  const ar = path === "/ar" || path.startsWith("/ar/");
  const root = tags("html")[0] ?? "";
  pages.set(url, { path, alternates });

  if (!title) fail(path, "no title");
  if (title.length > 70) warn(path, `title ${title.length} characters`);
  if (titles.has(title)) fail(path, `same title as ${titles.get(title)}`);
  titles.set(title, path);
  if (!description) fail(path, "no description");
  if (description.length > 170 || description.length < 70) warn(path, `description ${description.length} characters`);
  if (descriptions.has(description)) fail(path, `same description as ${descriptions.get(description)}`);
  descriptions.set(description, path);
  if (canonical !== url) fail(path, `canonical is ${canonical}`);
  const h1 = tags("h1").length;
  if (h1 !== 1) fail(path, `${h1} h1 elements`);
  if (attr(root, "lang") !== (ar ? "ar" : "en")) fail(path, `lang is ${attr(root, "lang")}`);
  if (ar && attr(root, "dir") !== "rtl") fail(path, "Arabic page is not rtl");
  if (/noindex/.test(attr(meta("name", "robots") ?? "", "content") ?? "")) fail(path, "in sitemap but noindex");
  for (const p of ["og:title", "og:description", "og:image", "og:url"]) if (!meta("property", p)) fail(path, `no ${p}`);
  for (const img of tags("img")) if (attr(img, "alt") === undefined) fail(path, `image without alt: ${attr(img, "src")?.slice(0, 80)}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (!blocks.length && path !== "/privacy") fail(path, "no JSON-LD");
  for (const [, raw] of blocks) {
    let data;
    try { data = JSON.parse(raw); } catch { fail(path, "JSON-LD does not parse"); continue; }
    const nodes = data["@graph"] ?? [data];
    const ids = new Set(nodes.map((n) => n["@id"]).filter(Boolean));
    const refs = (v, top = true) => {
      if (Array.isArray(v)) return v.forEach((x) => refs(x, false));
      if (!v || typeof v !== "object") return;
      if (!top && v["@id"] && Object.keys(v).length === 1 && !ids.has(v["@id"])) fail(path, `JSON-LD points to missing ${v["@id"]}`);
      Object.values(v).forEach((x) => refs(x, false));
    };
    nodes.forEach((n) => refs(n));
    for (const n of nodes) {
      if (n["@type"] === "VideoObject" && !(n.name && n.thumbnailUrl && n.uploadDate && n.embedUrl)) fail(path, "VideoObject misses a required field");
      if (n.aggregateRating || n.review) fail(path, "JSON-LD contains a rating or review");
    }
  }
  for (const a of tags("a")) {
    const href = attr(a, "href");
    if (href?.startsWith("/")) links.set(href, path);
  }
  for (const img of tags("img")) if (attr(img, "src")?.startsWith("/")) links.set(attr(img, "src"), path);
}

for (const [url, page] of pages) {
  const entries = Object.entries(page.alternates);
  if (!entries.length) continue;
  if (!entries.some(([, href]) => href === url)) fail(page.path, "hreflang does not list itself");
  if (!page.alternates["x-default"]) fail(page.path, "no x-default");
  for (const [lang, href] of entries) {
    const other = pages.get(href);
    if (!other) fail(page.path, `hreflang ${lang} points outside the sitemap: ${href}`);
    else if (!Object.values(other.alternates).includes(url)) fail(page.path, `${href} does not link back`);
  }
}

const bodies = new Map();
for (const [href, from] of links) {
  const [path, hash] = href.split("#");
  if (!bodies.has(path)) {
    const res = await fetch(BASE + path, { redirect: "manual" });
    if (res.status >= 400) fail(from, `broken link ${href} (${res.status})`);
    else if (res.status >= 300) warn(from, `link to a redirect ${href}`);
    bodies.set(path, hash ? await res.text() : "");
  }
  if (hash) {
    const html = bodies.get(path) || (await (await fetch(BASE + path)).text());
    bodies.set(path, html);
    if (!html.includes(`id="${hash}"`)) fail(from, `no #${hash} on ${path}`);
  }
}

const missing = await fetch(`${BASE}/this-page-does-not-exist`);
if (missing.status !== 404) fail("/this-page-does-not-exist", `status ${missing.status}, expected 404`);

warnings.forEach((w) => console.log(`warn  ${w}`));
errors.forEach((e) => console.log(`ERROR ${e}`));
console.log(`\n${pages.size} pages, ${links.size} internal links: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
