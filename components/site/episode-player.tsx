"use client";

import Image from "next/image";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = { youtubeId: string; slug: string; title: string; poster: string; playLabel: string };

/** Cover first; YouTube's player (and its cookies) load only on play. */
export function EpisodePlayer({ youtubeId, slug, title, poster, playLabel }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[22rem] overflow-hidden rounded-[4px] bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          aria-label={`${playLabel}: ${title}`}
          onClick={() => {
            setPlaying(true);
            trackEvent("episode_play", { episode: slug });
          }}
          className="group absolute inset-0 cursor-pointer"
        >
          <Image src={poster} alt="" fill preload sizes="22rem" className="object-cover" />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-8 mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cream/60 bg-charcoal/75 text-xl text-cream transition-transform duration-300 group-hover:scale-110"
          >
            ▶
          </span>
        </button>
      )}
    </div>
  );
}
