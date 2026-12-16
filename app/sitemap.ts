import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content/articles";
import { cases } from "@/lib/content/cases";
import { getEpisodes } from "@/lib/content/episodes";
import { services } from "@/lib/content/services";
import { localePath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo/site";

/**
 * Last real content change of the hand-written pages. Update it when their
 * text changes; a build date here would teach crawlers to ignore lastmod.
 */
const CONTENT_UPDATED = "2026-12-16";

function pair(path: string, lastModified = CONTENT_UPDATED): MetadataRoute.Sitemap {
  const languages = {
    en: absoluteUrl(path),
    ar: absoluteUrl(localePath("ar", path)),
    "x-default": absoluteUrl(path),
  };
  return [
    { url: languages.en, lastModified, alternates: { languages } },
    { url: languages.ar, lastModified, alternates: { languages } },
  ];
}

const single = (path: string, lastModified = CONTENT_UPDATED): MetadataRoute.Sitemap => [
  { url: absoluteUrl(path), lastModified },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pair("/"),
    ...pair("/services"),
    ...services.flatMap((s) => (s.copy.ar ? pair : single)(`/services/${s.slug}`)),
    ...pair("/work"),
    ...cases.flatMap((c) => pair(`/work/${c.slug}`)),
    ...pair("/about"),
    ...pair("/hire"),
    ...single("/mk-studio"),
    ...pair("/mk-studio/episodes"),
    ...getEpisodes().flatMap((e) => pair(`/mk-studio/episodes/${e.slug}`)),
    ...getArticles().flatMap((a) => single(localePath(a.locale, `/articles/${a.slug}`), a.date)),
    ...single("/privacy", "2026-12-10"),
  ];
}
