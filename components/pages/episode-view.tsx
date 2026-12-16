import Link from "next/link";
import { EpisodeCards, ServiceRows } from "@/components/site/cards";
import { EpisodePlayer } from "@/components/site/episode-player";
import { Band, PageShell } from "@/components/site/page-shell";
import { CtaButton } from "@/components/ui/cta-button";
import { getEpisodes, SERIES, type Episode } from "@/lib/content/episodes";
import { localePath, type Locale } from "@/lib/i18n";
import { breadcrumbNode, graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { absoluteUrl, PERSON_ID, SITE_URL, STUDIO_ID, whatsappLink } from "@/lib/seo/site";

const T = {
  en: { home: "Home", hub: "MK Studio episodes", story: "The story", method: "How it was made", sources: "Sources", transcript: "Transcript", role: "Moamen's role", tools: "Tools", date: "Published", length: "Length", language: "Language", arabic: "Arabic", cta: "Commission a documentary", youtube: "Watch on YouTube", play: "Play", related: "More episodes", services: "Services behind this episode", msg: "Hi Moamen, I watched an MK Studio episode and I'd like a documentary about: " },
  ar: { home: "الرئيسية", hub: "حلقات MK Studio", story: "الحكاية", method: "كيف صُنعت الحلقة", sources: "المصادر", transcript: "النص الكامل", role: "دور مؤمن", tools: "الأدوات", date: "تاريخ النشر", length: "المدة", language: "اللغة", arabic: "العربية", cta: "اطلب فيلمًا وثائقيًا", youtube: "شاهد على يوتيوب", play: "تشغيل", related: "حلقات أخرى", services: "الخدمات وراء الحلقة", msg: "أهلًا مؤمن، شاهدت حلقة من MK Studio وأريد فيلمًا وثائقيًا عن: " },
} as const;

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function EpisodeView({ episode, locale }: { episode: Episode; locale: Locale }) {
  const t = T[locale];
  const c = episode.copy[locale];
  const path = `/mk-studio/episodes/${episode.slug}`;
  const url = absoluteUrl(localePath(locale, path));
  const series = SERIES.find((s) => s.id === episode.series)!;
  const crumbs = [
    { name: t.home, path: "/" },
    { name: t.hub, path: "/mk-studio/episodes" },
    { name: c.title, path },
  ];
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long", timeZone: "Africa/Cairo" }).format(
    new Date(episode.publishedAt),
  );
  const facts: [string, React.ReactNode][] = [
    [t.date, <time key="d" dateTime={episode.publishedAt}>{date}</time>],
    [t.length, clock(episode.durationSeconds)],
    [t.language, t.arabic],
    [t.role, c.role],
    [t.tools, <bdi key="t">{episode.tools.join(", ")}</bdi>],
  ];

  return (
    <PageShell
      locale={locale}
      eyebrow={`MK Studio · ${series[locale].name}`}
      title={c.title}
      lead={c.description}
      crumbs={crumbs}
      schema={graph(
        websiteNode(),
        personNode(),
        studioNode(),
        webPageNode({ locale, path, name: c.metaTitle, description: c.description }),
        {
          "@type": "VideoObject",
          "@id": `${url}#video`,
          name: c.title,
          description: c.description,
          thumbnailUrl: [`${SITE_URL}${episode.thumbnail}`],
          uploadDate: episode.publishedAt,
          duration: `PT${Math.floor(episode.durationSeconds / 60)}M${episode.durationSeconds % 60}S`,
          embedUrl: `https://www.youtube.com/embed/${episode.youtubeId}`,
          url: `https://www.youtube.com/watch?v=${episode.youtubeId}`,
          inLanguage: episode.videoLanguage,
          creator: { "@id": PERSON_ID },
          publisher: { "@id": STUDIO_ID },
          mainEntityOfPage: { "@id": `${url}#webpage` },
          ...(c.transcript ? { transcript: c.transcript.join(" ") } : {}),
        },
        breadcrumbNode(locale, crumbs),
      )}
    >
      <Band>
        <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <div>
            <EpisodePlayer youtubeId={episode.youtubeId} slug={episode.slug} title={c.title} poster={episode.thumbnail} playLabel={t.play} />
            <p className="mt-4 text-center">
              <a href={`https://www.youtube.com/shorts/${episode.youtubeId}`} target="_blank" rel="noopener noreferrer" className="text-link">
                {t.youtube}
              </a>
            </p>
          </div>
          <div className="prose-mk max-w-3xl">
            <h2 className="font-display !mt-0">{t.story}</h2>
            {c.summary.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2 className="font-display">{t.method}</h2>
            {c.method.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <dl className="!mt-10 border-t border-cream/10 text-[0.95rem]">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-5 border-b border-cream/10 py-3">
                  <dt className="timecode text-[0.72rem] uppercase leading-7 text-cream/50">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <h2 className="font-display">{t.sources}</h2>
            <ul>
              {episode.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    <bdi>{s.label}</bdi>
                  </a>
                </li>
              ))}
            </ul>
            {c.transcript ? (
              <>
                <h2 className="font-display">{t.transcript}</h2>
                {c.transcript.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </>
            ) : null}
            <div className="!mt-12">
              <CtaButton href={whatsappLink(t.msg)} external>
                {t.cta}
              </CtaButton>
            </div>
          </div>
        </div>
      </Band>
      <Band title={t.services}>
        <ServiceRows locale={locale} slugs={episode.services} />
      </Band>
      <Band title={t.related}>
        <EpisodeCards locale={locale} episodes={getEpisodes().filter((e) => episode.related.includes(e.slug))} />
        <p className="mt-10">
          <Link href={localePath(locale, "/mk-studio/episodes")} className="text-link">
            {t.hub}
          </Link>
        </p>
      </Band>
    </PageShell>
  );
}
