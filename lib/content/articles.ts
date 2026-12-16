import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";

/**
 * Articles are Markdown files in content/articles with a small header. Only
 * `status: published` ones are built, so drafts can sit here for review.
 * Supported Markdown: ##, ###, - lists, 1. lists, **bold**, [links](/path).
 */
export type Article = {
  slug: string;
  locale: Locale;
  status: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string;
  service: string;
  body: string;
};

const DIR = path.join(process.cwd(), "content/articles");

export function getArticles(locale?: Locale): Article[] {
  // Drafts live outside git, so the folder may be missing on a fresh checkout.
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const [, head, body] = fs.readFileSync(path.join(DIR, f), "utf8").split(/^---$/m);
      const meta = Object.fromEntries(
        head.trim().split("\n").map((line) => [line.slice(0, line.indexOf(":")).trim(), line.slice(line.indexOf(":") + 1).trim()]),
      );
      return { slug: f.replace(/\.md$/, ""), ...meta, body: body.trim() } as Article;
    })
    .filter((a) => a.status === "published" && (!locale || a.locale === locale))
    .sort((a, b) => b.date.localeCompare(a.date));
}
