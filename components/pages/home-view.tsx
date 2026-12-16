import Link from "next/link";
import { About } from "@/components/home/about";
import { AiShelf } from "@/components/home/ai-shelf";
import { Hero } from "@/components/home/hero";
import { KidsUniverse } from "@/components/home/kids-universe";
import { PageBackdrop } from "@/components/home/page-backdrop";
import { WorkIndex } from "@/components/home/work-index";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceRows } from "@/components/site/cards";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { PERSON_ID } from "@/lib/seo/site";

const COPY = {
  en: {
    title: "Moamen Kazamel | Freelance Video Editor & AI Filmmaker in Egypt",
    description: "Freelance video editor in Egypt for YouTube, real estate, documentaries and reels in Arabic and English, plus AI films. Remote across MENA. Quote in 24 hours.",
    eyebrow: "What I do",
    heading: "Services.",
    text: "Video editing first, with motion graphics and AI production when the story needs them. I work remotely with clients in Egypt, the Gulf and beyond.",
    cases: "Read the case studies",
    hire: "Pricing and how to start",
  },
  ar: {
    title: "مؤمن قزامل | مونتير فيديو محترف وصانع أفلام بالذكاء الاصطناعي في مصر",
    description: "مونتير فيديو فريلانسر في مصر ليوتيوب والعقارات والوثائقيات والريلز بالعربية والإنجليزية، وأفلام بالذكاء الاصطناعي. عن بُعد، وعرض السعر خلال 24 ساعة.",
    eyebrow: "ماذا أقدم",
    heading: "الخدمات.",
    text: "المونتاج أولًا، ومعه الموشن جرافيك والذكاء الاصطناعي حين تحتاجهما القصة. أعمل عن بُعد مع عملاء في مصر والخليج وخارجهما.",
    cases: "اقرأ دراسات الحالة",
    hire: "السعر وكيف نبدأ",
  },
} as const;

export const homeMetadata = (locale: Locale) =>
  pageMetadata({ locale, path: "/", title: COPY[locale].title, description: COPY[locale].description });

export function HomeView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <JsonLd data={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale, path: "/", name: t.title, description: t.description, mainEntity: PERSON_ID }))} />
      {/* Navbar renders its own fixed <header> and, on mobile, a fullscreen
          menu overlay — both need to sit outside <main> so the "make the
          rest of the page inert while the menu is open" behavior in
          Navbar doesn't accidentally disable the menu's own controls. */}
      <Navbar />
      <PageBackdrop />
      <main className="relative z-[1]">
        <Hero />
        <WorkIndex />
        <AiShelf />
        <section id="services" aria-labelledby="services-title" className="section-dark relative border-t border-cream/10 py-20 sm:py-28">
          <div className="shell">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow hero-eyebrow mb-5 flex items-center gap-3">
                  <span aria-hidden="true" />
                  {t.eyebrow}
                </p>
                <h2 id="services-title" className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] uppercase leading-[0.9] text-cream">
                  {t.heading}
                </h2>
              </div>
              <p className="max-w-md text-[0.98rem] leading-7 text-cream/65 lg:text-end">{t.text}</p>
            </div>
            <div className="mt-10 lg:mt-12">
              <ServiceRows locale={locale} />
            </div>
            <p className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link href={localePath(locale, "/work")} className="text-link">{t.cases}</Link>
              <Link href={localePath(locale, "/hire")} className="text-link">{t.hire}</Link>
            </p>
          </div>
        </section>
        <About locale={locale} />
        <KidsUniverse locale={locale} />
        <Footer />
      </main>
    </>
  );
}
