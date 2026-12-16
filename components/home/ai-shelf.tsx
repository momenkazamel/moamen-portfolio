"use client";

import { useMemo, useState } from "react";
import { projects } from "@/components/home/work-data";
import { useLocale } from "@/components/use-locale";
import { localizeEdits } from "@/lib/content/work-ar";
import type { EditProject } from "@/components/home/editing-data";
import { CinemaPlayer } from "@/components/home/cinema-player";
import { WorkCard } from "@/components/home/work-card";

/**
 * AI films, kept apart from the client work: a single shelf of vertical
 * shorts. Swipes sideways on phones, a four-up grid on desktop. Same
 * screening room as the client work (silent: these loops have no audio).
 */
const COPY = {
  en: {
    eyebrow: "Side work",
    title: "AI films.",
    intro: "Personal shorts: the footage is generated, the story, pacing and sound are cut by hand.",
    link: "Watch on Instagram",
  },
  ar: {
    eyebrow: "أعمال جانبية",
    title: "أفلام الذكاء الاصطناعي.",
    intro: "أفلام قصيرة: اللقطات مولّدة بالذكاء الاصطناعي، أما القصة والإيقاع والصوت فمونتاج يدوي.",
    link: "شاهد على إنستجرام",
  },
} as const;

export function AiShelf() {
  const locale = useLocale();
  const t = COPY[locale];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const films = useMemo<EditProject[]>(
    () =>
      localizeEdits(projects
        .filter((p) => p.videoSrc)
        .map((p) => ({
          title: p.title,
          category: p.category,
          year: p.year,
          description: p.description,
          roles: p.tags,
          format: "portrait",
          runtime: "00:20",
          videoSrc: p.videoSrc as string,
          previewSrc: (p.videoSrc as string).replace("/videos/ai/", "/videos/ai/preview/"),
          posterSrc: p.posterSrc ?? "",
          linkUrl: p.reelUrl,
          linkLabel: locale === "ar" ? t.link : (p.reelLinkLabel ?? t.link),
        })), locale),
    [locale, t],
  );

  return (
    <section id="work" aria-labelledby="ai-title" className="section-dark relative border-t border-cream/10 py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow hero-eyebrow mb-5 flex items-center gap-3">
              <span aria-hidden="true" />
              {t.eyebrow}
            </p>
            <h2 id="ai-title" className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] uppercase leading-[0.9] text-cream">
              {t.title}
            </h2>
          </div>
          <p className="max-w-md text-[0.98rem] leading-7 text-cream/65 lg:text-end">
            {t.intro}
          </p>
        </div>

        <ul className="ai-shelf -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 sm:scroll-px-0 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:mt-12 lg:grid-cols-4 xl:grid-cols-7 xl:gap-5">
          {films.map((film, i) => (
            <li key={film.videoSrc} className="w-[62vw] shrink-0 snap-start sm:w-auto">
              <WorkCard project={film} number={i + 1} frame="tall" onOpen={() => setOpenIndex(i)} />
            </li>
          ))}
        </ul>
      </div>

      {openIndex !== null ? (
        <CinemaPlayer
          projects={films}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          silent
        />
      ) : null}
    </section>
  );
}
