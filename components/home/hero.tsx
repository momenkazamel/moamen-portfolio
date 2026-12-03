"use client";

import { useEffect, useState } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { smoothScrollToId } from "@/lib/smooth-scroll";
import { CinemaPlayer } from "@/components/home/cinema-player";
import { editProjects } from "@/components/home/editing-data";
import { useParallaxPointer } from "@/components/home/use-parallax-pointer";
import { fadeUp, revealLine, staggerChildren, easeEditorial } from "@/components/home/hero.motion";
import { motion } from "framer-motion";

/**
 * Fluid headline size. The `lg:` value is the reference (desktop) scale and
 * must stay in sync with the editorial design — do not change it casually.
 * The tiers below `lg:` exist so the headline scales down smoothly on
 * narrow viewports instead of holding a flat, oversized value that can
 * wrap ("Stories worth" onto two lines) and clip inside the reveal mask.
 */
const headlineSize = "text-[clamp(2.4rem,10.5vw,3.1rem)] sm:text-[clamp(3rem,7vw,4.5rem)] lg:text-[clamp(3.2rem,4.7vw,5.6rem)]";

const HERO_FACTS = [
  { value: "200+", label: "videos cut" },
  { value: "10M+", label: "views" },
  { value: "AR / EN", label: "languages" },
];

export function Hero() {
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
  // another, forever. Starts on the first piece (same on server and client),
  // then shuffles once mounted.
  const [order, setOrder] = useState<number[]>(() => editProjects.map((_, i) => i));
  const [slot, setSlot] = useState(0);
  useEffect(() => {
    const shuffled = editProjects.map((_, i) => i);
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random order must only be picked on the client
    setOrder(shuffled);
  }, []);
  const featuredIndex = order[slot % order.length];
  const featured = editProjects[featuredIndex];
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

      <motion.div
        className="shell relative grid min-h-[90svh] content-center gap-12 pb-16 pt-28 sm:pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-20 lg:pt-32"
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        variants={staggerChildren()}
      >
        <div className="lg:col-span-6">
        <motion.p
          className="eyebrow hero-eyebrow mb-5 flex items-center gap-3 sm:mb-10 lg:mb-12"
          variants={fadeUp}
          transition={{ duration: 0.7, ease: easeEditorial }}
        >
          <span aria-hidden="true" className="rec-lamp" />
          MK · Video editor · Egypt · Since 2021
        </motion.p>

        <motion.h1
          id="hero-title"
          aria-label="Cut by hand. Frame by frame."
          className={`hero-heading font-display max-w-[68rem] uppercase leading-[0.86] tracking-[-0.015em] ${headlineSize}`}
          variants={staggerChildren()}
        >
          <span aria-hidden="true" className="reveal-line" style={line1Settled ? { overflow: "visible" } : undefined}>
            <motion.span
              className="block"
              variants={revealLine}
              transition={{ duration: 1.05, ease: easeEditorial }}
              onAnimationComplete={() => setLine1Settled(true)}
            >
              Cut by hand.
            </motion.span>
          </span>
          <span aria-hidden="true" className="reveal-line" style={line2Settled ? { overflow: "visible" } : undefined}>
            <motion.span
              className="block text-burgundy-metal"
              variants={revealLine}
              transition={{ duration: 1.05, ease: easeEditorial }}
              onAnimationComplete={() => setLine2Settled(true)}
            >
              Frame by frame.
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          className="mt-7 max-w-xl text-[0.98rem] leading-7 text-cream/72 sm:mt-8 lg:text-[1.05rem] lg:leading-8"
          variants={fadeUp}
          transition={{ duration: 0.75, ease: easeEditorial }}
        >
          I&apos;m Moamen Shawky Kazamel, a video editor specializing in YouTube documentaries, real estate series,
          educational courses, and short-form content in both Arabic and English. I bring editing, motion graphics,
          captions, and sound design together into one seamless post-production process, ensuring every piece feels
          cohesive, intentional, and professionally crafted.
        </motion.p>

        <motion.dl
          className="timecode mt-7 flex flex-wrap gap-x-8 gap-y-2 text-[0.72rem] uppercase text-cream/55"
          variants={fadeUp}
          transition={{ duration: 0.75, ease: easeEditorial }}
        >
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="flex items-baseline gap-2">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="text-cream">{fact.value}</dd>
              <span aria-hidden="true">{fact.label}</span>
            </div>
          ))}
        </motion.dl>

        <motion.div
          className="mt-6 sm:mt-10 lg:mt-12"
          variants={fadeUp}
          transition={{ duration: 0.75, ease: easeEditorial }}
        >
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
            <ArrowLink
              href="#editing"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollToId("editing");
              }}
              className="border-cream text-cream hover:border-signal hover:text-signal">
              See the edits
            </ArrowLink>
            <ArrowLink
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollToId("work");
              }}
              className="border-cream/60 text-cream/75 hover:border-signal hover:text-signal">
              AI films
            </ArrowLink>
          </div>
        </motion.div>
        </div>

        <motion.figure
          className="lg:col-span-6"
          variants={fadeUp}
          transition={{ duration: 0.9, ease: easeEditorial }}
        >
          <button
            type="button"
            onClick={() => setPlayerIndex(featuredIndex)}
            aria-label={`Watch ${featured.title} with sound`}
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
              poster={featured.posterSrc}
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
              ▶ Watch with sound
            </span>
            <span className="timecode absolute left-4 top-4 flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.14em] text-cream/80">
              <span aria-hidden="true" className="rec-lamp" /> Now showing
            </span>
          </button>
          <figcaption className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <span className="font-display min-w-0 truncate text-[1.05rem] text-cream sm:text-[1.25rem]">
              {featured.title}
            </span>
            <button
              type="button"
              onClick={nextShowing}
              aria-label="Show another cut"
              className="hero-next timecode flex shrink-0 items-center gap-2 rounded-full border border-cream/30 px-4 py-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-cream/85 transition-colors hover:border-[var(--signal-lift)] hover:text-cream"
            >
              Next cut
              <span aria-hidden="true" className="hero-next-icon inline-block">↻</span>
            </button>
            <span className="timecode min-w-0 truncate text-right text-[0.62rem] uppercase tracking-[0.14em] text-cream/55">
              {featured.category}
            </span>
          </figcaption>
        </motion.figure>
      </motion.div>

      {playerIndex !== null ? (
        <CinemaPlayer
          projects={editProjects}
          index={playerIndex}
          onIndexChange={setPlayerIndex}
          onClose={() => setPlayerIndex(null)}
        />
      ) : null}
    </section>
  );
}
