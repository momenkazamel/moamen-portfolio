import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";

/**
 * MK Studio episodes live as one JSON file each in content/episodes.
 * New one: `npm run episode:new -- <youtube-id> <slug>` writes a draft, a
 * person fills in and reviews the text, then sets "status" to "published".
 * Drafts never reach the site or the sitemap. Server only (reads files).
 */
export type EpisodeCopy = {
  title: string;
  metaTitle: string;
  description: string;
  summary: string[];
  method: string[];
  role: string;
  /** Optional reviewed transcript, one paragraph per item. */
  transcript?: string[];
};

export type Episode = {
  slug: string;
  status: "draft" | "published";
  series: string;
  youtubeId: string;
  publishedAt: string;
  durationSeconds: number;
  thumbnail: string;
  videoLanguage: string;
  services: string[];
  related: string[];
  tools: string[];
  sources: { label: string; url: string }[];
  copy: Record<Locale, EpisodeCopy>;
};

const DIR = path.join(process.cwd(), "content/episodes");

export function getEpisodes(): Episode[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Episode)
    .filter((e) => e.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export const getEpisode = (slug: string) => getEpisodes().find((e) => e.slug === slug);

/** The studio's running series. Only those with published pages get cards. */
export const SERIES: { id: string; en: { name: string; text: string }; ar: { name: string; text: string } }[] = [
  {
    id: "hekayat-masr-zaman",
    en: { name: "Hekayat Masr Zaman", text: "True stories from Egypt's past, told in about a minute, with a source for every fact." },
    ar: { name: "حكايات مصر زمان", text: "قصص حقيقية من تاريخ مصر في نحو دقيقة، ولكل معلومة مصدر." },
  },
  {
    id: "kif-bada",
    en: { name: "Kif Bada (How It Began)", text: "Where an everyday thing came from: a word, a dish, a habit." },
    ar: { name: "كيف بدأ", text: "أصل شيء نستخدمه كل يوم: كلمة أو أكلة أو عادة." },
  },
  {
    id: "brand-ads",
    en: { name: "If This Brand Made an Ad", text: "Unofficial concept ads: a famous brand's style applied to something very Egyptian." },
    ar: { name: "لو البراند ده عمل إعلان", text: "إعلانات تخيلية غير رسمية: أسلوب براند شهير على منتج مصري جدًا." },
  },
  {
    id: "deen",
    en: { name: "The Friday episode", text: "A verse or a story from the Quran, explained from known books of tafsir." },
    ar: { name: "الفيديو الديني", text: "آية أو قصة من القرآن، وشرحها من كتب التفسير المعروفة." },
  },
];
