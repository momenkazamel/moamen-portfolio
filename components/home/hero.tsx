"use client";

import { preload } from "react-dom";
import { useEffect, useState } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { smoothScrollToId } from "@/lib/smooth-scroll";
import { CinemaPlayer } from "@/components/home/cinema-player";
import { editProjects } from "@/components/home/editing-data";
import { useParallaxPointer } from "@/components/home/use-parallax-pointer";
import { useLocale } from "@/components/use-locale";
import { localizeEdits } from "@/lib/content/work-ar";
import { localePath } from "@/lib/i18n";
import { motion } from "framer-motion";

/**
 * Fluid headline size. The `lg:` value is the reference (desktop) scale and
 * must stay in sync with the editorial design — do not change it casually.
 * The tiers below `lg:` exist so the headline scales down smoothly on
 * narrow viewports instead of holding a flat, oversized value that can
 * wrap ("Stories worth" onto two lines) and clip inside the reveal mask.
 */
const headlineSize = "text-[clamp(2.4rem,10.5vw,3.1rem)] sm:text-[clamp(3rem,7vw,4.5rem)] lg:text-[clamp(3.2rem,4.7vw,5.6rem)]";

const COPY = {
  en: {
    role: "MK · Freelance video editor & AI filmmaker · Egypt",
    line1: "Cut by hand.",
    line2: "Frame by frame.",
    intro:
      "I'm Moamen Shawky Kazamel, a freelance video editor based in Egypt, working remotely with clients in Egypt, Saudi Arabia, the UAE and the wider Arab world. I cut YouTube documentaries, real estate series, courses and short-form content in Arabic and English, with motion graphics, captions and sound design in the same edit. When the footage doesn't exist, I direct it with AI.",
    facts: [
      { value: "200+", label: "videos cut" },
      { value: "10M+", label: "views" },
      { value: "AR / EN", label: "languages" },
    ],
    edits: "See the edits",
    films: "AI films",
    hire: "Hire me",
    watch: "Watch with sound",
    watchLabel: (title: string) => `Watch ${title} with sound`,
    now: "Now showing",
    next: "Next cut",
    nextLabel: "Show another cut",
  },
  ar: {
    role: "MK · مونتير فيديو فريلانسر وصانع أفلام بالذكاء الاصطناعي · مصر",
    line1: "مونتاج باليد.",
    line2: "فريم بفريم.",
    intro:
      "أنا مؤمن قزامل، مونتير فيديو فريلانسر مقيم في مصر، وأعمل عن بُعد مع عملاء في مصر والسعودية والإمارات وبقية الوطن العربي. أتولى مونتاج وثائقيات يوتيوب والمحتوى العقاري والدورات التعليمية والريلز، بالعربية والإنجليزية، مع الموشن جرافيك والكابشن وتصميم الصوت ضمن العمل نفسه. وحين لا تتوفر اللقطة، أُخرجها بالذكاء الاصطناعي.",
    facts: [
      { value: "+200", label: "فيديو" },
      { value: "+10M", label: "مشاهدة" },
      { value: "AR / EN", label: "اللغات" },
    ],
    edits: "شاهد الأعمال",
    films: "أفلام الذكاء الاصطناعي",
    hire: "اطلب عرض سعر",
    watch: "شاهد بالصوت",
    watchLabel: (title: string) => `شاهد ${title} بالصوت`,
    now: "يُعرض الآن",
    next: "التالي",
    nextLabel: "اعرض عملًا آخر",
  },
} as const;

/*
 * The entrance runs on CSS (.hero-in / .hero-line in globals.css) instead of
 * JS: the same rise and easing, but the headline and intro paint before the
 * scripts load, which is what Largest Contentful Paint measures.
 */
const enter = (order: number, seconds = 0.75) => ({
  animationDelay: `${0.08 + order * 0.11}s`,
  animationDuration: `${seconds}s`,
});

/** Posters are ~100-170 KB JPEGs; the image optimiser serves them smaller. */
const optimisedPoster = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;

export function Hero() {
  preload(optimisedPoster(editProjects[0].posterSrc), { as: "image", fetchPriority: "high" });
  const locale = useLocale();
  const t = COPY[locale];
  const shownProjects = localizeEdits(editProjects, locale);
  const { back: glow, handlePointerMove, reset, prefersReducedMotion } = useParallaxPointer();
  // The reveal mask's overflow-hidden only needs to exist while the slide-up
  // entrance animation is actually running. Once each line settles, the
  // clip is released (inline style, so it reliably wins over the .reveal-line
  // class) so nothing can ever crop a descender like the "g" in "watching"
  // at rest. Reduced-motion visitors never animate, so they start settled.
  const [line1Settled, setLine1Settled] = useState(() => prefersReducedMotion);
  const [line2Settled, setLine2Settled] = useState(() => prefersReducedMotion);
  const [playerIndex, setPlayerIndex] = useState<number | null>(null);
  // "Now showing": every piece of work, shuffled, one 8 s preview after
  // another, forever. Opens on the first piece (same on server and client, so
  // its poster isn't loaded for nothing); everything after it is shuffled.
  const [order, setOrder] = useState<number[]>(() => editProjects.map((_, i) => i));
  const [slot, setSlot] = useState(0);
  useEffect(() => {
    const shuffled = editProjects.map((_, i) => i);
    for (let i = shuffled.length - 1; i > 1; i--) {
      const j = 1 + Math.floor(Math.random() * i);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random order must only be picked on the client
    setOrder(shuffled);
  }, []);
  const featuredIndex = order[slot % order.length];
  const featured = shownProjects[featuredIndex];
  const portrait = featured.format === "portrait";
  const nextShowing = () => setSlot((n) => n + 1);

  return (
    <section
      className="section-dark relative isolate overflow-hidden text-cream"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      <motion.div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -right-[20%] top-[4%] h-[43rem] w-[43rem] rounded-full"
        style={{ x: glow.x, y: glow.y }}
      />

      <div className="shell relative grid min-h-[90svh] content-center gap-12 pb-16 pt-28 sm:pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-20 lg:pt-32">
        <div className="lg:col-span-6">
        <h1 id="hero-title">
          <span className="eyebrow hero-eyebrow hero-in mb-5 flex items-center gap-3 sm:mb-10 lg:mb-12" style={enter(0, 0.7)}>
            <span aria-hidden="true" className="rec-lamp" />
            <span>{t.role}</span>
          </span>{" "}
          <span
            className={`hero-heading font-display block max-w-[68rem] uppercase leading-[0.86] tracking-[-0.015em] ${headlineSize}`}
          >
            <span className="reveal-line" style={line1Settled ? { overflow: "visible" } : undefined}>
              <span className="hero-line block" style={enter(1, 1.05)} onAnimationEnd={() => setLine1Settled(true)}>
                {t.line1}
              </span>
            </span>{" "}
            <span className="reveal-line" style={line2Settled ? { overflow: "visible" } : undefined}>
              <span
                className="hero-line block text-burgundy-metal"
                style={enter(2, 1.05)}
                onAnimationEnd={() => setLine2Settled(true)}
              >
                {t.line2}
              </span>
            </span>
          </span>
        </h1>

        <p className="hero-in mt-7 max-w-xl text-[0.98rem] leading-7 text-cream/72 sm:mt-8 lg:text-[1.05rem] lg:leading-8" style={enter(2)}>
          {t.intro}
        </p>

        <dl className="hero-in timecode mt-7 flex flex-wrap gap-x-8 gap-y-2 text-[0.72rem] uppercase text-cream/55" style={enter(3)}>
          {t.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline gap-2">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="text-cream">{fact.value}</dd>
              <span aria-hidden="true">{fact.label}</span>
            </div>
          ))}
        </dl>

        <div className="hero-in mt-6 sm:mt-10 lg:mt-12" style={enter(4)}>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
            <ArrowLink
              href={localePath(locale, "/hire")}
              className="border-cream text-cream hover:border-signal hover:text-signal">
              {t.hire}
            </ArrowLink>
            <ArrowLink
              href="#editing"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollToId("editing");
              }}
              className="border-cream/60 text-cream/75 hover:border-signal hover:text-signal">
              {t.edits}
            </ArrowLink>
            <ArrowLink
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollToId("work");
              }}
              className="border-cream/60 text-cream/75 hover:border-signal hover:text-signal">
              {t.films}
            </ArrowLink>
          </div>
        </div>
        </div>

        <figure className="hero-in lg:col-span-6" style={enter(1, 0.9)}>
          <button
            type="button"
            onClick={() => setPlayerIndex(featuredIndex)}
            aria-label={t.watchLabel(featured.title)}
            className="hero-feature group relative block aspect-video w-full overflow-hidden"
          >
            {portrait ? (
              <span
                key={`bg-${featured.videoSrc}`}
                aria-hidden="true"
                className="hero-feature-fade absolute -inset-8 bg-cover bg-center opacity-50 blur-2xl"
                style={{ backgroundImage: `url("${featured.posterSrc}")` }}
              />
            ) : null}
            <video
              key={featured.videoSrc}
              src={featured.previewSrc ?? featured.videoSrc}
              poster={optimisedPoster(featured.posterSrc)}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={nextShowing}
              onError={nextShowing}
              aria-hidden="true"
              tabIndex={-1}
              className={`hero-feature-fade absolute inset-0 h-full w-full ${portrait ? "object-contain" : "object-cover"} transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]`}
            />
            <span aria-hidden="true" className="work-card-shade absolute inset-0" />
            <span className="work-card-play timecode absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-cream/40 px-4 py-2.5 text-[0.66rem] uppercase tracking-[0.12em] text-cream backdrop-blur-md">
              ▶ {t.watch}
            </span>
            <span className="timecode absolute left-4 top-4 flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.14em] text-cream/80">
              <span aria-hidden="true" className="rec-lamp" /> {t.now}
            </span>
          </button>
          <figcaption className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <span className="font-display min-w-0 truncate text-[1.05rem] text-cream sm:text-[1.25rem]">
              {featured.title}
            </span>
            <button
              type="button"
              onClick={nextShowing}
              aria-label={t.nextLabel}
              className="hero-next timecode flex shrink-0 items-center gap-2 rounded-full border border-cream/30 px-4 py-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-cream/85 transition-colors hover:border-[var(--signal-lift)] hover:text-cream"
            >
              {t.next}
              <span aria-hidden="true" className="hero-next-icon inline-block">↻</span>
            </button>
            <span className="timecode min-w-0 truncate text-right text-[0.62rem] uppercase tracking-[0.14em] text-cream/55">
              {featured.category}
            </span>
          </figcaption>
        </figure>
      </div>

      {playerIndex !== null ? (
        <CinemaPlayer
          projects={shownProjects}
          index={playerIndex}
          onIndexChange={setPlayerIndex}
          onClose={() => setPlayerIndex(null)}
        />
      ) : null}
    </section>
  );
}
