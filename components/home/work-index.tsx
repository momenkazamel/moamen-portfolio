"use client";

import { useMemo, useState } from "react";
import { EDIT_KINDS, editProjects, type EditKind } from "@/components/home/editing-data";
import { useLocale } from "@/components/use-locale";
import { localizeEdits } from "@/lib/content/work-ar";
import { CinemaPlayer } from "@/components/home/cinema-player";
import { WorkCard } from "@/components/home/work-card";

type Filter = EditKind | "all";

const COPY = {
  en: {
    eyebrow: "Recent edits",
    title: "The work.",
    intro: "Client work and the studio's own series, edited start to finish. Press any cut to watch it with sound.",
    filter: "Filter the work",
    all: "Selected work",
    kinds: Object.fromEntries(EDIT_KINDS.map((k) => [k.id, k.label])) as Record<EditKind, string>,
  },
  ar: {
    eyebrow: "أحدث الأعمال",
    title: "الأعمال.",
    intro: "أعمال للعملاء وسلاسل الاستوديو نفسه، مونتاجها كامل من البداية للنهاية. اضغط على أي عمل لتشاهده بالصوت.",
    filter: "تصفية الأعمال",
    all: "أعمال مختارة",
    kinds: { documentary: "وثائقيات", "real-estate": "عقارات وتصميم داخلي", course: "دورات تعليمية", reel: "ريلز" },
  },
} as const;

/**
 * The client work, all on one screen: a filter row and a calm grid of
 * screening cards. No pinned scrolling; any cut opens the screening room
 * with sound, and previous/next stays inside the current filter.
 */
export function WorkIndex() {
  const locale = useLocale();
  const t = COPY[locale];
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const shown = useMemo(
    () => localizeEdits(filter === "all" ? editProjects : editProjects.filter((p) => p.kind === filter), locale),
    [filter, locale],
  );

  // "All": a lead row (2–4 cards) then the rest four-up, so the rows come
  // out even for most counts (13 or 17 cards leave a short last row).
  const leadCount = filter === "all" ? [2, 3, 4, 2][(shown.length - 2) % 4] : shown.length;
  const LEAD_SPAN: Record<number, string> = { 2: "lg:col-span-6", 3: "lg:col-span-4", 4: "lg:col-span-3" };

  const filters: { id: Filter; label: string; count: number | null }[] = [
    { id: "all", label: t.all, count: null },
    ...EDIT_KINDS.map((k) => ({ id: k.id, label: t.kinds[k.id], count: editProjects.filter((p) => p.kind === k.id).length })),
  ];

  return (
    <section id="editing" aria-labelledby="editing-title" className="section-dark relative py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow hero-eyebrow mb-5 flex items-center gap-3">
              <span aria-hidden="true" />
              {t.eyebrow}
            </p>
            <h2
              id="editing-title"
              className="font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9] text-cream"
            >
              {t.title}
            </h2>
          </div>
          <p className="max-w-md text-[0.98rem] leading-7 text-cream/65 lg:text-end">
            {t.intro}
          </p>
        </div>

        <div
          role="toolbar"
          aria-label={t.filter}
          className="work-filters -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-14"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className="work-filter timecode shrink-0 whitespace-nowrap px-4 py-2.5 text-[0.7rem] uppercase tracking-[0.12em]"
            >
              {f.label}
              {f.count !== null ? <span className="ms-2 opacity-50">{String(f.count).padStart(2, "0")}</span> : null}
            </button>
          ))}
        </div>

        {/* Filtered lists are small, so they sit two-up. */}
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
          {shown.map((project, i) => (
            <li
              key={project.videoSrc}
              className={filter !== "all" ? "lg:col-span-6" : i < leadCount ? LEAD_SPAN[leadCount] : "lg:col-span-3"}
            >
              <WorkCard project={project} number={i + 1} onOpen={() => setOpenIndex(i)} />
            </li>
          ))}
        </ul>
      </div>

      {openIndex !== null ? (
        <CinemaPlayer
          projects={shown}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </section>
  );
}
