#!/usr/bin/env node
/**
 * MK Studio episode workflow (no paid tools, nothing is published by itself).
 *
 *   npm run episode:new -- <youtube-id> <slug> [cover.png]
 *       Reads title, date and length from YouTube and writes a DRAFT file in
 *       content/episodes. Text fields are left as TODO for a person.
 *   npm run episode:check
 *       Validates every file and prints ready-to-paste social descriptions.
 *
 * Going live needs a human: fill in the text, set "status": "published",
 * run episode:check, build, review. Page, schema and sitemap then follow.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DIR = "content/episodes";
const SITE = "https://www.moamenkazamel.com";
const [command, id, slug, cover] = process.argv.slice(2);

if (command === "new") {
  if (!/^[\w-]{11}$/.test(id ?? "") || !/^[a-z0-9-]+$/.test(slug ?? "")) {
    console.error("Usage: npm run episode:new -- <11-character youtube id> <lowercase-slug> [cover image]");
    process.exit(1);
  }
  const file = path.join(DIR, `${slug}.json`);
  if (fs.existsSync(file)) {
    console.error(`${file} already exists; not touching it.`);
    process.exit(1);
  }
  const html = await (await fetch(`https://www.youtube.com/watch?v=${id}`, { headers: { "accept-language": "ar" } })).text();
  const pick = (re) => html.match(re)?.[1];
  const title = JSON.parse(`"${pick(/"videoDetails":\{.*?"title":"((?:[^"\\]|\\.)*)"/) ?? "TODO"}"`);
  const thumbnail = `/images/episodes/${slug}.jpg`;
  if (cover) execFileSync("ffmpeg", ["-v", "error", "-n", "-i", cover, "-vf", "scale=720:-2", "-q:v", "4", `public${thumbnail}`]);
  const copy = (name) => ({
    title: name,
    metaTitle: "TODO: up to 60 characters, unique",
    description: "TODO: 70-160 characters, what the viewer learns",
    summary: ["TODO: the story in two short paragraphs, every number sourced"],
    method: ["TODO: one real production decision and why"],
    role: "TODO",
  });
  const draft = {
    slug, status: "draft", series: "hekayat-masr-zaman", youtubeId: id,
    publishedAt: pick(/"uploadDate":"([^"]+)"/) ?? pick(/itemprop="uploadDate" content="([^"]+)"/) ?? "TODO",
    durationSeconds: Number(pick(/"lengthSeconds":"(\d+)"/) ?? 0),
    thumbnail, videoLanguage: "ar",
    services: ["documentary-video-production"], related: [], tools: ["TODO"],
    sources: [{ label: "TODO", url: "https://" }],
    copy: { en: copy("TODO"), ar: copy(title) },
  };
  fs.writeFileSync(file, JSON.stringify(draft, null, 2) + "\n");
  console.log(`Draft written: ${file}`);
} else if (command === "check") {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json"));
  const all = files.map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")));
  const slugs = new Set(all.map((e) => e.slug));
  let bad = 0;
  for (const [i, e] of all.entries()) {
    const problems = [];
    if (files[i] !== `${e.slug}.json`) problems.push("file name and slug differ");
    if (!["draft", "published"].includes(e.status)) problems.push("unknown status");
    if (/TODO|"https:\/\/"/.test(JSON.stringify(e))) problems.push("still has TODO fields");
    if (Number.isNaN(Date.parse(e.publishedAt))) problems.push("bad publishedAt");
    if (!(e.durationSeconds > 0)) problems.push("no duration");
    if (!fs.existsSync(`public${e.thumbnail}`)) problems.push(`missing ${e.thumbnail}`);
    if (!e.sources.length) problems.push("no sources");
    e.related.filter((r) => !slugs.has(r)).forEach((r) => problems.push(`unknown related episode ${r}`));
    for (const lang of ["en", "ar"]) {
      const c = e.copy[lang];
      if (c.metaTitle.length > 70) problems.push(`${lang} metaTitle is ${c.metaTitle.length} characters`);
      if (c.description.length < 70 || c.description.length > 170) problems.push(`${lang} description is ${c.description.length} characters`);
      if (c.summary.join(" ").split(/\s+/).length < 60) problems.push(`${lang} summary is too thin for its own page`);
    }
    console.log(`\n${problems.length ? "✗" : "✓"} ${e.slug} (${e.status})`);
    problems.forEach((p) => console.log(`   - ${p}`));
    if (problems.length && e.status === "published") bad += 1;
    if (!problems.length) {
      const url = `${SITE}/ar/mk-studio/episodes/${e.slug}`;
      console.log(`   YouTube: ${e.copy.ar.description}\n   المصادر والكواليس: ${url}\n   Facebook: ${e.copy.ar.summary[0]}\n   ${url}`);
    }
  }
  process.exit(bad ? 1 : 0);
} else {
  console.error("Commands: new, check");
  process.exit(1);
}
