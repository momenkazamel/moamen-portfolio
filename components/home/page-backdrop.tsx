"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One film behind the home page and the text pages. On desktop the video is tied to the
 * scroll: the top of the site is its first frame, the footer its last, so
 * reading the page plays the film. Touch screens (where seeking a video on
 * every scroll is unreliable) and reduced-motion visitors get a plain muted
 * loop / the still poster instead. A dark veil keeps every section readable.
 */
const SCRUB_SRC = "/videos/page-backdrop-scrub.mp4"; // keyframe every 4 frames, seeks smoothly
const LOOP_SRC = "/videos/hero-background-720.mp4";
const POSTER = "/images/page-backdrop.jpg";

export function PageBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"scrub" | "loop" | "still" | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- depends on the device, read once on mount
    setMode(reduced ? "still" : fine ? "scrub" : "loop");
  }, []);

  useEffect(() => {
    if (mode !== "scrub") return;
    const video = videoRef.current;
    if (!video) return;

    let raf = 0;
    let shown = 0; // eased time actually on screen
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const duration = video.duration;
      if (duration && Number.isFinite(duration)) {
        const target = progress * (duration - 0.05);
        shown += (target - shown) * 0.12; // soft follow, no jumps on fast scrolls
        if (Math.abs(video.currentTime - shown) > 1 / 60 && !video.seeking) {
          video.currentTime = shown;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  return (
    <div aria-hidden="true" className="page-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden bg-charcoal">
      {mode === "scrub" || mode === "loop" ? (
        <video
          ref={videoRef}
          key={mode}
          src={mode === "scrub" ? SCRUB_SRC : LOOP_SRC}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          autoPlay={mode === "loop"}
          loop={mode === "loop"}
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- decorative still for reduced motion
        <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="page-backdrop-veil absolute inset-0" />
      <div className="hero-grain absolute inset-0 opacity-40" />
    </div>
  );
}
