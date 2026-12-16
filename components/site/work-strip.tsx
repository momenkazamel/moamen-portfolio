"use client";

import { useMemo, useState } from "react";
import { CinemaPlayer } from "@/components/home/cinema-player";
import { editProjects, type EditProject } from "@/components/home/editing-data";
import { WorkCard } from "@/components/home/work-card";
import { projects } from "@/components/home/work-data";
import { useLocale } from "@/components/use-locale";
import { localizeEdits, workKey } from "@/lib/content/work-ar";

const films: EditProject[] = projects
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
    linkLabel: "Instagram",
  }));

/** Picked pieces from the portfolio, in the home page's cards and player. */
export function WorkStrip({ keys }: { keys: string[] }) {
  const locale = useLocale();
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => {
    const all = [...editProjects, ...films];
    return localizeEdits(
      keys.map((k) => all.find((p) => workKey(p.videoSrc) === k)).filter((p): p is EditProject => Boolean(p)),
      locale,
    );
  }, [keys, locale]);
  const single = shown.length === 1;

  return (
    <>
      <ul className={single ? "max-w-3xl" : "grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"}>
        {shown.map((project, i) => (
          <li key={project.videoSrc}>
            <WorkCard project={project} number={i + 1} onOpen={() => setOpen(i)} />
            {single ? null : <p className="mt-3 text-[0.9rem] leading-6 text-cream/60">{project.description}</p>}
          </li>
        ))}
      </ul>
      {open !== null ? (
        <CinemaPlayer projects={shown} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} />
      ) : null}
    </>
  );
}
