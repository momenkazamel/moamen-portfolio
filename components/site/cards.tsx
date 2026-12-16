import Image from "next/image";
import Link from "next/link";
import { editProjects } from "@/components/home/editing-data";
import { projects } from "@/components/home/work-data";
import { cases } from "@/lib/content/cases";
import type { Episode } from "@/lib/content/episodes";
import { services } from "@/lib/content/services";
import { SERVICE_LINKS } from "@/lib/content/service-links";
import { workKey } from "@/lib/content/work-ar";
import { localePath, type Locale } from "@/lib/i18n";

/** Poster image of a portfolio piece, by video file name. */
export function posterFor(key: string) {
  const edit = editProjects.find((p) => workKey(p.videoSrc) === key);
  if (edit) return edit.posterSrc;
  return projects.find((p) => p.videoSrc && workKey(p.videoSrc) === key)?.posterSrc ?? "/og-image.png";
}

/** Service rows in the same style as the contact list. */
export function ServiceRows({ locale, slugs }: { locale: Locale; slugs?: string[] }) {
  const list = SERVICE_LINKS.filter((s) => s[locale] && (!slugs || slugs.includes(s.slug)));
  return (
    <ul className="border-t border-cream/10">
      {list.map((s, i) => {
        const copy = services.find((x) => x.slug === s.slug)?.copy[locale];
        return (
          <li key={s.slug} className="border-b border-cream/10">
            <Link
              href={localePath(locale, `/services/${s.slug}`)}
              className="contact-row group relative grid grid-cols-[2.25rem_1fr_auto] items-center gap-3 overflow-hidden py-5 sm:gap-6 lg:grid-cols-[3rem_17rem_1fr_auto]"
            >
              <span aria-hidden="true" className="contact-sweep absolute inset-0" />
              <span aria-hidden="true" className="timecode relative text-[0.66rem] text-cream/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display relative text-[1.35rem] leading-tight sm:text-[1.6rem]">{s[locale]}</span>
              <span className="relative hidden text-[0.92rem] leading-6 text-cream/60 lg:block">{copy?.h1}</span>
              <span
                aria-hidden="true"
                className="contact-arrow relative flex h-10 w-10 items-center justify-center rounded-full border border-cream/20"
              >
                <span className="flip-rtl">↗</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function PosterCard({ href, src, alt, kicker, title, text, portrait }: { href: string; src: string; alt: string; kicker: string; title: string; text: string; portrait?: boolean }) {
  return (
    <Link href={href} className="work-card group block">
      <span className={`work-card-frame relative block overflow-hidden ${portrait ? "aspect-[9/16]" : "aspect-[16/10]"}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={portrait ? "(min-width: 1024px) 22vw, 50vw" : "(min-width: 1024px) 30vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="work-card-shade absolute inset-0" />
      </span>
      <span className="timecode mt-4 block text-[0.68rem] uppercase tracking-[0.12em] text-cream/55">{kicker}</span>
      <span className="font-display mt-1.5 block text-[1.35rem] leading-tight text-cream">{title}</span>
      <span className="mt-2 block text-[0.92rem] leading-6 text-cream/60">{text}</span>
    </Link>
  );
}

export function CaseCards({ locale, slugs }: { locale: Locale; slugs?: string[] }) {
  const list = slugs ? cases.filter((c) => slugs.includes(c.slug)) : cases;
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((c) => (
        <li key={c.slug}>
          <PosterCard
            href={localePath(locale, `/work/${c.slug}`)}
            src={posterFor(c.work)}
            alt={c.copy[locale].title}
            kicker={locale === "ar" ? "دراسة حالة" : "Case study"}
            title={c.copy[locale].title}
            text={c.copy[locale].goal}
          />
        </li>
      ))}
    </ul>
  );
}

export function EpisodeCards({ locale, episodes }: { locale: Locale; episodes: Episode[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
      {episodes.map((e) => (
        <li key={e.slug}>
          <PosterCard
            portrait
            href={localePath(locale, `/mk-studio/episodes/${e.slug}`)}
            src={e.thumbnail}
            alt={e.copy[locale].title}
            kicker={locale === "ar" ? "حكايات مصر زمان" : "Hekayat Masr Zaman"}
            title={e.copy[locale].title}
            text=""
          />
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-3xl border-t border-cream/10">
      {items.map((f) => (
        <details key={f.q} className="faq-item border-b border-cream/10">
          <summary className="flex items-start justify-between gap-6 py-5">
            <h3 className="text-[1.08rem] font-medium leading-7 text-cream">{f.q}</h3>
          </summary>
          <p className="max-w-2xl pb-6 leading-8 text-cream/72">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
