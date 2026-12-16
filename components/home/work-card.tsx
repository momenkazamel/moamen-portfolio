"use client";

import { useEffect, useRef, useState } from "react";
import type { EditProject } from "@/components/home/editing-data";
import { useLocale } from "@/components/use-locale";

type WorkCardProps = {
  project: EditProject;
  number: number;
  onOpen: () => void;
  /** "wide" = 16:10 frame (client edits), "tall" = 9:16 frame (AI shorts). */
  frame?: "wide" | "tall";
};

/**
 * One screening card. The poster shows at rest; the light 8 s preview plays
 * muted on hover (desktop) or while the card is mostly on screen (touch).
 * A vertical cut inside a wide frame is pillarboxed over a blurred copy of
 * its own poster, so reels sit in the same grid as 16:9 work without being
 * cropped. Clicking opens the screening room with sound.
 */
export function WorkCard({ project, number, onOpen, frame = "wide" }: WorkCardProps) {
  const locale = useLocale();
  const cardRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const pillarbox = frame === "wide" && project.format === "portrait";
  const preview = project.previewSrc;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once on mount, depends on the device
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Touch screens: play while the card is mostly in view.
  useEffect(() => {
    if (canHover || !preview) return;
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.intersectionRatio > 0.6), {
      threshold: [0, 0.6, 1],
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [canHover, preview]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      onMouseEnter={() => canHover && setActive(true)}
      onMouseLeave={() => canHover && setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      aria-label={locale === "ar" ? `شاهد ${project.title}` : `Watch ${project.title} with sound`}
      className="work-card group block w-full text-start"
    >
      <span
        className={`work-card-frame relative block overflow-hidden ${frame === "tall" ? "aspect-[9/16]" : "aspect-[16/10]"}`}
      >
        {pillarbox ? (
          <span
            aria-hidden="true"
            className="absolute -inset-6 bg-cover bg-center opacity-50 blur-2xl"
            style={{ backgroundImage: `url("${project.posterSrc}")` }}
          />
        ) : null}

        {/* eslint-disable-next-line @next/next/no-img-element -- static poster, sized by CSS */}
        <img
          src={project.posterSrc}
          alt={`${project.title}: ${project.category.toLowerCase()}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full ${pillarbox ? "object-contain" : "object-cover"} transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
        />

        {preview && active ? (
          <video
            ref={videoRef}
            src={preview}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            className={`absolute inset-0 h-full w-full ${pillarbox ? "object-contain" : "object-cover"}`}
          />
        ) : null}

        <span aria-hidden="true" className="work-card-shade absolute inset-0" />

        <span className="timecode absolute left-4 top-4 text-[0.66rem] uppercase tracking-[0.12em] text-cream/80">
          {String(number).padStart(2, "0")}
        </span>
        <span className="timecode absolute right-4 top-4 text-[0.66rem] uppercase tracking-[0.12em] text-cream/70">
          {project.runtime}
        </span>

        <span
          aria-hidden="true"
          className="work-card-play absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-cream/40 text-[0.62rem] text-cream backdrop-blur-md"
        >
          ▶
        </span>
      </span>

      <span className="mt-4 block">
        <span className="timecode block text-[0.64rem] uppercase tracking-[0.16em] text-cream/55">
          {project.category}
        </span>
        <span className="font-display mt-1.5 block text-[1.3rem] leading-tight text-cream sm:text-[1.45rem]">
          {project.title}
        </span>
      </span>
    </button>
  );
}
