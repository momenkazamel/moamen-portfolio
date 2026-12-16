import Link from "next/link";
import { CaseCards, EpisodeCards, ServiceRows } from "@/components/site/cards";
import { Band, PageShell } from "@/components/site/page-shell";
import { CtaButton } from "@/components/ui/cta-button";
import { getEpisodes, SERIES } from "@/lib/content/episodes";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbNode, graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { STUDIO_ID, whatsappLink } from "@/lib/seo/site";

const HOME = { en: "Home", ar: "الرئيسية" } as const;

/* ── Services ──────────────────────────────────────────────────────────── */
const SERVICES = {
  en: {
    metaTitle: "Video Editing, AI Video & Motion Services | Moamen Kazamel",
    description: "Video services by Moamen Kazamel: YouTube and reels editing, real estate video, documentaries, AI video, ads and motion graphics, in Arabic and English.",
    eyebrow: "Services · Remote from Egypt",
    name: "Services",
    title: "One editor, from raw footage to final export",
    lead: "Editing is the main service. Motion graphics, AI video and documentary production grow out of it. Pick the closest to your project; if you're not sure, send a clip and I'll tell you.",
    start: "Start a project",
    price: "How pricing works",
    list: "Choose a service",
    webTitle: "Also: portfolio websites",
    web: "I also build portfolio websites for creators and studios, like the one you're on. It's a smaller service next to the video work.",
    webCta: "Ask about a website",
    webMsg: "Hi Moamen, I'd like a portfolio website.",
    msg: "Hi Moamen, I'd like to start a project: ",
  },
  ar: {
    metaTitle: "خدمات مونتاج الفيديو والموشن والذكاء الاصطناعي | مؤمن قزامل",
    description: "خدمات مونتاج الفيديو مع مؤمن قزامل: يوتيوب وريلز وفيديوهات عقارية ووثائقيات وفيديو بالذكاء الاصطناعي وإعلانات وموشن جرافيك، بالعربية والإنجليزية.",
    eyebrow: "الخدمات · عن بُعد من مصر",
    name: "الخدمات",
    title: "مونتير واحد، من الخام إلى التسليم",
    lead: "المونتاج هو الخدمة الأساسية، ومنه يأتي الموشن جرافيك وفيديو الذكاء الاصطناعي وإنتاج الوثائقيات. اختر الأقرب لمشروعك، وإن لم تكن متأكدًا أرسل مقطعًا وأنا أرشدك.",
    start: "ابدأ مشروعك",
    price: "كيف يُحسب السعر",
    list: "اختر الخدمة",
    webTitle: "وأيضًا: مواقع بورتفوليو",
    web: "أبني كذلك مواقع بورتفوليو لصنّاع المحتوى والاستوديوهات، مثل الموقع الذي تتصفحه الآن. وهي خدمة أصغر بجانب الفيديو.",
    webCta: "اسأل عن موقع",
    webMsg: "أهلًا مؤمن، أريد موقع بورتفوليو.",
    msg: "أهلًا مؤمن، أريد بدء مشروع: ",
  },
} as const;

export const servicesMetadata = (locale: Locale) =>
  pageMetadata({ locale, path: "/services", title: SERVICES[locale].metaTitle, description: SERVICES[locale].description });

export function ServicesView({ locale }: { locale: Locale }) {
  const t = SERVICES[locale];
  const crumbs = [{ name: HOME[locale], path: "/" }, { name: t.name, path: "/services" }];
  return (
    <PageShell
      locale={locale}
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      crumbs={crumbs}
      schema={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale, path: "/services", name: t.metaTitle, description: t.description, type: "CollectionPage" }), breadcrumbNode(locale, crumbs))}
      actions={
        <>
          <CtaButton href={whatsappLink(t.msg)} external>{t.start}</CtaButton>
          <Link href={localePath(locale, "/hire")} className="text-link">{t.price}</Link>
        </>
      }
    >
      <Band title={t.list}>
        <ServiceRows locale={locale} />
      </Band>
      <Band title={t.webTitle}>
        <div className="prose-mk max-w-2xl">
          <p>{t.web}</p>
          <p>
            <a href={whatsappLink(t.webMsg)} target="_blank" rel="noopener noreferrer">{t.webCta}</a>
          </p>
        </div>
      </Band>
    </PageShell>
  );
}

/* ── Case studies ──────────────────────────────────────────────────────── */
const WORK = {
  en: {
    metaTitle: "Video Editing Case Studies: Real Projects | Moamen Kazamel",
    description: "Finished projects explained: the goal, the decisions, the tools and what was delivered, from an AI commercial to a 16-minute real estate episode.",
    eyebrow: "Case studies",
    name: "Case studies",
    title: "How the work was made",
    lead: "Five finished projects and the decisions behind them. Clients are described but not named.",
    all: "See the full portfolio",
  },
  ar: {
    metaTitle: "دراسات حالة في مونتاج الفيديو: مشاريع حقيقية | مؤمن قزامل",
    description: "مشاريع منتهية مشروحة: الهدف والقرارات والأدوات وما تم تسليمه، من إعلان بالذكاء الاصطناعي إلى حلقة عقارية مدتها 16 دقيقة.",
    eyebrow: "دراسات الحالة",
    name: "دراسات الحالة",
    title: "كيف صُنع الشغل",
    lead: "خمسة مشاريع منتهية والقرارات التي وراءها. نصف العملاء من غير ذكر أسمائهم.",
    all: "شاهد كل الأعمال",
  },
} as const;

export const workMetadata = (locale: Locale) =>
  pageMetadata({ locale, path: "/work", title: WORK[locale].metaTitle, description: WORK[locale].description });

export function WorkView({ locale }: { locale: Locale }) {
  const t = WORK[locale];
  const crumbs = [{ name: HOME[locale], path: "/" }, { name: t.name, path: "/work" }];
  return (
    <PageShell
      locale={locale}
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      crumbs={crumbs}
      schema={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale, path: "/work", name: t.metaTitle, description: t.description, type: "CollectionPage" }), breadcrumbNode(locale, crumbs))}
    >
      <Band>
        <CaseCards locale={locale} />
        <p className="mt-14">
          <Link href={`${localePath(locale, "/")}#editing`} className="text-link">{t.all}</Link>
        </p>
      </Band>
    </PageShell>
  );
}

/* ── MK Studio hub ─────────────────────────────────────────────────────── */
const HUB = {
  en: {
    metaTitle: "MK Studio Episodes: Egyptian History Shorts | Moamen Kazamel",
    description: "Short documentaries by MK Studio, the content brand of Moamen Kazamel: Egyptian history told in about a minute, with sources and production notes.",
    eyebrow: "MK Studio · Episodes",
    name: "MK Studio episodes",
    title: "Stories from Egypt, with the sources shown",
    lead: "MK Studio is the content brand of Moamen Kazamel. The studio publishes four shorts and one long video a week on Instagram, TikTok, Facebook and YouTube. Selected episodes get a page here, with the sources and how each was made.",
    follow: "Follow the studio",
    latest: "Featured episodes",
    series: "The series",
    about: "Why an editor runs a studio channel",
    aboutText: [
      "Client work is private and follows someone else's brand. The channel is where Moamen tests new ways to tell a story, in public and on a weekly deadline. What works there ends up in client projects.",
      "The scenes in many episodes are AI-generated, because no camera recorded them. Facts are checked against written sources, reconstructions are treated as reconstructions, and titles and graphics are designed by hand.",
    ],
    services: "The same skills, for your project",
    cta: "Commission an episode",
    msg: "Hi Moamen, I'd like MK Studio to produce an episode about: ",
  },
  ar: {
    metaTitle: "حلقات MK Studio: وثائقيات قصيرة عن تاريخ مصر | مؤمن قزامل",
    description: "وثائقيات قصيرة من MK Studio، براند المحتوى الخاص بمؤمن قزامل: تاريخ مصر في نحو دقيقة، مع المصادر وكواليس الإنتاج.",
    eyebrow: "MK Studio · الحلقات",
    name: "حلقات MK Studio",
    title: "حكايات من مصر، ومصادرها معها",
    lead: "MK Studio هو براند المحتوى الخاص بمؤمن قزامل. ينشر الاستوديو أربعة فيديوهات قصيرة وفيديو طويلًا كل أسبوع على إنستجرام وتيك توك وفيسبوك ويوتيوب. ولبعض الحلقات المختارة صفحة هنا بمصادرها وكيف صُنعت.",
    follow: "تابع الاستوديو",
    latest: "حلقات مختارة",
    series: "السلاسل",
    about: "لماذا يدير مونتير قناة؟",
    aboutText: [
      "شغل العملاء خاص ويتبع هوية غيرنا. أما القناة فهي المكان الذي يجرّب فيه مؤمن طرقًا جديدة للحكي، أمام الناس وبموعد أسبوعي. وما ينجح فيها يصل إلى مشاريع العملاء.",
      "مشاهد كثير من الحلقات مولّدة بالذكاء الاصطناعي، لأن الكاميرا لم تسجلها. تُراجع المعلومات على مصادر مكتوبة، وتُعامل إعادة التخيّل على أنها تخيّل، وتُصمم العناوين والجرافيك يدويًا.",
    ],
    services: "المهارات نفسها لمشروعك",
    cta: "اطلب حلقة",
    msg: "أهلًا مؤمن، أريد من MK Studio إنتاج حلقة عن: ",
  },
} as const;

export const hubMetadata = (locale: Locale) =>
  pageMetadata({ locale, path: "/mk-studio/episodes", title: HUB[locale].metaTitle, description: HUB[locale].description });

export function HubView({ locale }: { locale: Locale }) {
  const t = HUB[locale];
  const crumbs = [{ name: HOME[locale], path: "/" }, { name: t.name, path: "/mk-studio/episodes" }];
  return (
    <PageShell
      locale={locale}
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      crumbs={crumbs}
      schema={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale, path: "/mk-studio/episodes", name: t.metaTitle, description: t.description, type: "CollectionPage", mainEntity: STUDIO_ID }), breadcrumbNode(locale, crumbs))}
      actions={<Link href="/mk-studio" className="text-link">{t.follow}</Link>}
    >
      <Band title={t.latest}>
        <EpisodeCards locale={locale} episodes={getEpisodes()} />
      </Band>
      <Band title={t.series}>
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERIES.map((s) => (
            <div key={s.id} className="border-t border-cream/20 pt-5">
              <dt className="font-display text-[1.35rem] leading-tight">{s[locale].name}</dt>
              <dd className="mt-3 text-[0.96rem] leading-7 text-cream/70">{s[locale].text}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band title={t.about}>
        <div className="prose-mk max-w-3xl">
          {t.aboutText.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="mt-10">
          <CtaButton href={whatsappLink(t.msg)} external>{t.cta}</CtaButton>
        </div>
      </Band>
      <Band title={t.services}>
        <ServiceRows locale={locale} slugs={["documentary-video-production", "ai-video-production", "short-form-video-editing"]} />
      </Band>
    </PageShell>
  );
}
