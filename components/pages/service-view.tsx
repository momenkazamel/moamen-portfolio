import Link from "next/link";
import { CaseCards, EpisodeCards, Faq, ServiceRows } from "@/components/site/cards";
import { Band, PageShell } from "@/components/site/page-shell";
import { WorkStrip } from "@/components/site/work-strip";
import { CtaButton } from "@/components/ui/cta-button";
import { getArticles } from "@/lib/content/articles";
import { getEpisodes } from "@/lib/content/episodes";
import type { Service } from "@/lib/content/services";
import { SERVICE_LINKS } from "@/lib/content/service-links";
import { localePath, type Locale } from "@/lib/i18n";
import { breadcrumbNode, graph, personNode, serviceNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { whatsappLink } from "@/lib/seo/site";

const T = {
  en: { home: "Home", services: "Services", eyebrow: "Service · Remote from Egypt", wa: "Get a quote on WhatsApp", price: "How pricing works", work: "From the portfolio", who: "Who it's for", get: "What you get", how: "How we work", factors: "What affects the price and delivery date", factorsNote: "I don't publish a fixed price, because two videos of the same length can need very different work. Send a raw clip and you get a quote with a delivery date within 24 hours.", tools: "Tools", faq: "Common questions", cases: "Case studies", episodes: "Made from scratch by MK Studio", articles: "Read more", related: "Related services" },
  ar: { home: "الرئيسية", services: "الخدمات", eyebrow: "خدمة · عن بُعد من مصر", wa: "اطلب عرض سعر على واتساب", price: "كيف يُحسب السعر", work: "من الأعمال", who: "لمن هذه الخدمة", get: "ماذا تستلم", how: "طريقة العمل", factors: "ما الذي يحدد السعر وموعد التسليم", factorsNote: "لا أنشر سعرًا ثابتًا، لأن فيديوهين بالمدة نفسها قد يحتاجان جهدًا مختلفًا تمامًا. أرسل مقطعًا خامًا ويصلك عرض بالسعر وموعد التسليم خلال 24 ساعة.", tools: "الأدوات", faq: "أسئلة شائعة", cases: "دراسات حالة", episodes: "من إنتاج MK Studio بالكامل", articles: "اقرأ أيضًا", related: "خدمات مرتبطة" },
} as const;

export function ServiceView({ service, locale }: { service: Service; locale: Locale }) {
  const t = T[locale];
  const c = service.copy[locale]!;
  const path = `/services/${service.slug}`;
  const name = SERVICE_LINKS.find((s) => s.slug === service.slug)![locale]!;
  const crumbs = [
    { name: t.home, path: "/" },
    { name: t.services, path: "/services" },
    { name, path },
  ];
  const episodes = getEpisodes().filter((e) => service.episodes?.includes(e.slug));

  const articles = getArticles(locale).filter((a) => a.service === service.slug);

  return (
    <PageShell
      locale={locale}
      eyebrow={t.eyebrow}
      title={c.h1}
      lead={c.lead}
      crumbs={crumbs}
      schema={graph(
        websiteNode(),
        personNode(),
        studioNode(),
        webPageNode({ locale, path, name: c.title, description: c.description }),
        serviceNode({ locale, path, name: c.h1, description: c.description }),
        breadcrumbNode(locale, crumbs),
      )}
      actions={
        <>
          <CtaButton href={whatsappLink(c.whatsapp)} external>
            {t.wa}
          </CtaButton>
          <Link href={localePath(locale, "/hire")} className="text-link">
            {t.price}
          </Link>
        </>
      }
    >
      <Band title={t.work}>
        <WorkStrip keys={service.work} />
      </Band>
      <Band>
        <div className="grid gap-14 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <div className="prose-mk">
            {c.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2 className="font-display">{t.who}</h2>
            <ul>
              {c.forWho.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="prose-mk">
            <h2 className="font-display !mt-0">{t.get}</h2>
            <ul>
              {c.deliverables.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h3 className="font-display">{t.tools}</h3>
            <p>{c.tools}</p>
          </div>
        </div>
      </Band>
      <Band title={t.how}>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {c.process.map((step, i) => (
            <li key={step.title} className="border-t border-cream/20 pt-5">
              <span aria-hidden="true" className="timecode text-[0.72rem] text-cream/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-[1.3rem] leading-tight">{step.title}</h3>
              <p className="mt-3 text-[0.96rem] leading-7 text-cream/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </Band>
      <Band title={t.factors}>
        <div className="prose-mk max-w-3xl">
          <ul>
            {c.factors.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>{t.factorsNote}</p>
        </div>
      </Band>
      {service.cases.length ? (
        <Band title={t.cases}>
          <CaseCards locale={locale} slugs={service.cases} />
        </Band>
      ) : null}
      {episodes.length ? (
        <Band title={t.episodes}>
          <EpisodeCards locale={locale} episodes={episodes} />
        </Band>
      ) : null}
      <Band title={t.faq}>
        <Faq items={c.faq} />
      </Band>
      {articles.length ? (
        <Band title={t.articles}>
          <ul className="prose-mk">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={localePath(locale, `/articles/${a.slug}`)}>{a.title}</Link>
              </li>
            ))}
          </ul>
        </Band>
      ) : null}
      <Band title={t.related}>
        <ServiceRows locale={locale} slugs={service.related} />
      </Band>
    </PageShell>
  );
}
