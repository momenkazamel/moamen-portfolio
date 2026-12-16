import Link from "next/link";
import { posterFor, ServiceRows } from "@/components/site/cards";
import { Band, PageShell } from "@/components/site/page-shell";
import { WorkStrip } from "@/components/site/work-strip";
import { CtaButton } from "@/components/ui/cta-button";
import type { CaseStudy } from "@/lib/content/cases";
import { localePath, type Locale } from "@/lib/i18n";
import { breadcrumbNode, graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { absoluteUrl, PERSON_ID, SITE_URL, whatsappLink } from "@/lib/seo/site";

const T = {
  en: { home: "Home", work: "Case studies", eyebrow: "Case study", client: "Client", year: "Year", role: "My role", tools: "Tools", goal: "Goal", delivered: "Delivered", result: "Result", services: "Services used here", cta: "Start something similar", all: "All case studies", msg: (title: string) => `Hi Moamen, I saw "${title}" and I'd like something similar.` },
  ar: { home: "الرئيسية", work: "دراسات الحالة", eyebrow: "دراسة حالة", client: "العميل", year: "السنة", role: "دوري", tools: "الأدوات", goal: "الهدف", delivered: "ما تم تسليمه", result: "النتيجة", services: "الخدمات المستخدمة", cta: "ابدأ مشروعًا مشابهًا", all: "كل دراسات الحالة", msg: (title: string) => `أهلًا مؤمن، شاهدت «${title}» وأريد عملًا مشابهًا.` },
} as const;

export function CaseView({ item, locale }: { item: CaseStudy; locale: Locale }) {
  const t = T[locale];
  const c = item.copy[locale];
  const path = `/work/${item.slug}`;
  const url = absoluteUrl(localePath(locale, path));
  const crumbs = [
    { name: t.home, path: "/" },
    { name: t.work, path: "/work" },
    { name: c.title, path },
  ];
  const facts: [string, React.ReactNode][] = [
    [t.client, c.client],
    [t.year, item.year],
    [t.role, c.role.join(locale === "ar" ? "، " : ", ")],
    [t.tools, <bdi key="tools">{item.tools.join(", ")}</bdi>],
  ];

  return (
    <PageShell
      locale={locale}
      eyebrow={t.eyebrow}
      title={c.title}
      lead={c.description}
      crumbs={crumbs}
      schema={graph(
        websiteNode(),
        personNode(),
        studioNode(),
        webPageNode({ locale, path, name: c.metaTitle, description: c.description }),
        {
          "@type": "CreativeWork",
          "@id": `${url}#work`,
          name: c.title,
          description: c.description,
          url,
          image: `${SITE_URL}${posterFor(item.work)}`,
          creator: { "@id": PERSON_ID },
          dateCreated: item.year,
          inLanguage: locale,
        },
        breadcrumbNode(locale, crumbs),
      )}
    >
      <Band>
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <WorkStrip keys={[item.work]} />
          <dl className="border-t border-cream/10">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[6rem_1fr] gap-5 border-b border-cream/10 py-4">
                <dt className="timecode text-[0.72rem] uppercase leading-7 text-cream/50">{label}</dt>
                <dd className="leading-7 text-cream/85">{value}</dd>
              </div>
            ))}
            {c.result ? (
              <div className="grid grid-cols-[6rem_1fr] gap-5 border-b border-cream/10 py-4">
                <dt className="timecode text-[0.72rem] uppercase leading-7 text-cream/50">{t.result}</dt>
                <dd className="font-display text-[1.4rem] leading-tight">{c.result}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </Band>
      <Band>
        <div className="prose-mk max-w-3xl">
          <h2 className="font-display !mt-0">{t.goal}</h2>
          <p>{c.goal}</p>
          {c.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-4">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <h2 className="font-display">{t.delivered}</h2>
          <ul>
            {c.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <CtaButton href={whatsappLink(t.msg(c.title))} external>
            {t.cta}
          </CtaButton>
          <Link href={localePath(locale, "/work")} className="text-link">
            {t.all}
          </Link>
        </div>
      </Band>
      <Band title={t.services}>
        <ServiceRows locale={locale} slugs={item.services} />
      </Band>
    </PageShell>
  );
}
