import Link from "next/link";
import { CaseCards } from "@/components/site/cards";
import { Band, PageShell } from "@/components/site/page-shell";
import { CtaButton } from "@/components/ui/cta-button";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbNode, graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { LINKEDIN_URL, PERSON_ID, STUDIO_SOCIALS, whatsappLink } from "@/lib/seo/site";

const COPY = {
  en: {
    metaTitle: "About Moamen Kazamel: Video Editor & AI Filmmaker in Egypt",
    description: "Moamen Kazamel is a freelance video editor and AI filmmaker based in Egypt, founder of MK Studio, working remotely in Arabic and English.",
    home: "Home", name: "About",
    title: "Moamen Kazamel, video editor and AI filmmaker",
    lead: "I'm a freelance video editor based in Egypt. I edit YouTube series, documentaries, real estate content, courses and reels in Arabic and English, I direct AI-generated films, and I run my own content brand, MK Studio.",
    hire: "Hire me",
    facts: "Quick facts",
    list: [
      ["Full name", "Moamen Shawky Kazamel (مؤمن قزامل)"],
      ["Based in", "Egypt, working remotely"],
      ["Main service", "Freelance video editing"],
      ["Also", "Motion graphics, AI video production, documentary production"],
      ["Languages", "Arabic (native), English (professional)"],
      ["Clients from", "Egypt, Saudi Arabia, the UAE, Lebanon, the UK, France, Sweden, India"],
      ["Studio", "MK Studio, founder"],
      ["Software", "Premiere Pro, After Effects, Photoshop"],
    ],
    sections: [
      { t: "How I got here", p: ["I graduated in civil engineering in 2024, and I still plan a video the way an engineer plans a building: structure first, finish last.", "From September 2025 to July 2026 I worked remotely as AI media creator at AiBrush Studio, a Swedish startup. I was the only media specialist, so I did the concept, script, AI generation, edit, publishing and client notes. I made around 150 videos there, and one AI coffee commercial passed 7 million organic views. The company's Instagram grew from 300 to more than 17,000 followers in two months.", "Today I work as a freelancer. My regular work is long Arabic episodes and weekly reels for brands."] },
      { t: "How I think about editing", p: ["Every shot has to earn its place in the sentence being said. If it doesn't explain, prove or move the story, it goes.", "I use AI where it adds something a camera couldn't record. I don't use it for logos, brand titles or facts."] },
      { t: "Moamen Kazamel and MK Studio", p: ["Moamen Kazamel is the person you hire. MK Studio is my content brand, where I publish short documentaries and experiments every week. When you work with either, you work with me directly."] },
    ],
    cases: "Selected case studies",
    profiles: "Profiles",
    msg: "Hi Moamen, I read about you on your website and I'd like to talk about a project: ",
  },
  ar: {
    metaTitle: "عن مؤمن قزامل: مونتير فيديو وصانع أفلام بالذكاء الاصطناعي",
    description: "مؤمن قزامل مونتير فيديو فريلانسر وصانع أفلام بالذكاء الاصطناعي من مصر، ومؤسس MK Studio، يعمل عن بُعد بالعربية والإنجليزية.",
    home: "الرئيسية", name: "عني",
    title: "مؤمن قزامل، مونتير فيديو وصانع أفلام بالذكاء الاصطناعي",
    lead: "أنا مونتير فيديو فريلانسر مقيم في مصر. أمنتج سلاسل يوتيوب ووثائقيات ومحتوى عقاريًا ودورات وريلز بالعربية والإنجليزية، وأخرج أفلامًا بالذكاء الاصطناعي، وأدير براند المحتوى الخاص بي MK Studio.",
    hire: "اطلب عرض سعر",
    facts: "معلومات سريعة",
    list: [
      ["الاسم", "مؤمن قزامل (Moamen Shawky Kazamel)"],
      ["المكان", "مصر، والعمل عن بُعد"],
      ["الخدمة الأساسية", "مونتاج الفيديو كفريلانسر"],
      ["وأيضًا", "موشن جرافيك، وإنتاج فيديو بالذكاء الاصطناعي، وإنتاج وثائقيات"],
      ["اللغات", "العربية (اللغة الأم)، والإنجليزية (مستوى مهني)"],
      ["عملاء من", "مصر والسعودية والإمارات ولبنان وبريطانيا وفرنسا والسويد والهند"],
      ["الاستوديو", "مؤسس MK Studio"],
      ["البرامج", "Premiere Pro وAfter Effects وPhotoshop"],
    ],
    sections: [
      { t: "كيف وصلت إلى هنا", p: ["تخرجت في الهندسة المدنية سنة 2024، وما زلت أخطط الفيديو كما يخطط المهندس مبنى: الهيكل أولًا والتشطيب أخيرًا.", "من سبتمبر 2025 إلى يوليو 2026 عملت عن بُعد صانع محتوى بالذكاء الاصطناعي في AiBrush Studio، وهي شركة ناشئة سويدية. كنت مسؤول الميديا الوحيد: الفكرة والسكريبت والتوليد والمونتاج والنشر وملاحظات العملاء. أنتجت هناك نحو 150 فيديو، وتخطى أحد إعلانات القهوة 7 ملايين مشاهدة من غير إعلان ممول، وكبر حساب الشركة على إنستجرام من 300 إلى أكثر من 17 ألف متابع في شهرين.", "واليوم أعمل فريلانسر. أغلب عملي المنتظم حلقات عربية طويلة وريلز أسبوعية للبراندات."] },
      { t: "كيف أفكر في المونتاج", p: ["كل لقطة يجب أن تستحق مكانها في الجملة التي تُقال. إذا لم تشرح أو تثبت أو تحرّك القصة، أحذفها.", "أستخدم الذكاء الاصطناعي حين يضيف ما لا تستطيع الكاميرا تسجيله، ولا أستخدمه في اللوجو أو عناوين البراند أو المعلومات."] },
      { t: "مؤمن قزامل وMK Studio", p: ["مؤمن قزامل هو الشخص الذي تتعاقد معه. أما MK Studio فهو براند المحتوى الخاص بي، أنشر فيه وثائقيات قصيرة وتجارب كل أسبوع. وفي الحالتين تتعامل معي مباشرة."] },
    ],
    cases: "دراسات حالة مختارة",
    profiles: "الحسابات",
    msg: "أهلًا مؤمن، قرأت عنك في موقعك وأريد الكلام عن مشروع: ",
  },
} as const;

export const aboutMetadata = (locale: Locale) =>
  pageMetadata({ locale, path: "/about", title: COPY[locale].metaTitle, description: COPY[locale].description, type: "profile" });

export function AboutView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const crumbs = [{ name: t.home, path: "/" }, { name: t.name, path: "/about" }];
  const profiles = [["LinkedIn", LINKEDIN_URL], ["Instagram", STUDIO_SOCIALS.instagram], ["YouTube", STUDIO_SOCIALS.youtube], ["TikTok", STUDIO_SOCIALS.tiktok], ["Facebook", STUDIO_SOCIALS.facebook]];
  return (
    <PageShell
      locale={locale}
      eyebrow="MK"
      title={t.title}
      lead={t.lead}
      crumbs={crumbs}
      schema={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale, path: "/about", name: t.metaTitle, description: t.description, type: "ProfilePage", mainEntity: PERSON_ID }), breadcrumbNode(locale, crumbs))}
      actions={
        <>
          <CtaButton href={whatsappLink(t.msg)} external>WhatsApp</CtaButton>
          <Link href={localePath(locale, "/hire")} className="text-link">{t.hire}</Link>
        </>
      }
    >
      <Band>
        <div className="grid gap-14 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <div className="prose-mk">
            {t.sections.map((s, i) => (
              <section key={s.t}>
                <h2 className={`font-display ${i === 0 ? "!mt-0" : ""}`}>{s.t}</h2>
                {s.p.map((p) => <p key={p} className="mt-4">{p}</p>)}
              </section>
            ))}
          </div>
          <div>
            <h2 className="font-display text-[1.7rem]">{t.facts}</h2>
            <dl className="mt-5 border-t border-cream/10">
              {t.list.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-cream/10 py-3">
                  <dt className="timecode text-[0.74rem] leading-7 text-cream/50">{k}</dt>
                  <dd className="leading-7 text-cream/85">{v}</dd>
                </div>
              ))}
            </dl>
            <h2 className="font-display mt-12 text-[1.7rem]">{t.profiles}</h2>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {profiles.map(([label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="me noopener noreferrer" className="text-link">{label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </Band>
      <Band title={t.cases}>
        <CaseCards locale={locale} slugs={["before-the-first-sip-ai-commercial", "abu-dhabi-real-estate-investigation", "medical-lab-offer-reel"]} />
      </Band>
    </PageShell>
  );
}
