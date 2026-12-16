import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Calm, cinematic transition between the playful "Kids Universe" showcase
 * and the more technical "Creative Stack" breakdown. Full-bleed environment
 * photo anchored toward the right (overshooting past the right edge so the
 * left stays clean negative space), with a lighter dark-to-transparent
 * gradient over it (left to right) than a typical hero scrim — the image
 * should read as recognizable atmosphere, not disappear entirely.
 *
 * BACKGROUND: /public/images/about-background.jpg (from the .png, 0.14 MB instead of 1.67) is the real photo
 * (the workspace/editing-suite shot). The CSS gradient beneath it is a
 * fallback in case the file is ever removed — with the real photo in
 * place, it's fully covered and invisible.
 */
const COPY = {
  en: {
    eyebrow: "Reel 02 · Who's cutting",
    name: ["Moamen", "Shawky Kazamel."],
    body: "Freelance video editor and AI filmmaker from Egypt. I've been cutting since 2021 for YouTube hosts, teachers, real-estate and interior brands, and agencies in more than ten countries. One editor from raw footage to final export, so the style stays consistent from episode one.",
    role: "Video Editor · AI Filmmaker · Founder of MK Studio",
    more: "More about me",
  },
  ar: {
    eyebrow: "Reel 02 · من يقف خلف المونتاج",
    name: ["مؤمن", "قزامل."],
    body: "مونتير فيديو فريلانسر وصانع أفلام بالذكاء الاصطناعي من مصر. أعمل في المونتاج منذ 2021 مع مقدّمي يوتيوب ومدرّسين وشركات عقارات وتصميم داخلي ووكالات في أكثر من عشر دول. مونتير واحد من الخام إلى التسليم، ليبقى الأسلوب ثابتًا من أول حلقة.",
    role: "مونتير فيديو · صانع أفلام AI · مؤسس MK Studio",
    more: "المزيد عني",
  },
} as const;

export function About({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section id="about" className="relative isolate overflow-hidden bg-charcoal text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_78%_55%,rgba(var(--signal-rgb),0.22),transparent_60%),linear-gradient(120deg,#171310_0%,#0d0b09_55%,#080706_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -inset-2 bg-cover bg-no-repeat blur-[1.5px] lg:blur-[3px]"
        style={{ backgroundImage: 'url("/images/about-background.jpg")', backgroundPosition: "120% center" }}
      />
      {/* Below lg the text spans most of the width and lands on the photo's
          bright shelf lights, so the whole image gets an extra dark scrim
          there (same approach as the hero's stronger phone scrim). */}
      <div aria-hidden="true" className="absolute inset-0 bg-charcoal/60 lg:bg-charcoal/15" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            `linear-gradient(${locale === "ar" ? "270deg" : "90deg"}, rgba(15,15,15,.64) 0%, rgba(15,15,15,.57) 35%, rgba(15,15,15,.32) 65%, rgba(15,15,15,.1) 100%)`,
        }}
      />

      <div className="shell relative grid min-h-[62vh] content-center py-20 sm:min-h-[85vh] sm:py-24 lg:grid-cols-2 lg:pb-0 lg:pt-16">
        {/* Capped at every breakpoint, not just `lg:` — the scrim gradient
            fades from dark (left) to almost transparent (right), tuned for
            text staying in the left half. Without a width cap, text on
            mobile/tablet would span the full section and drift into the
            barely-obscured right portion of the photo. */}
        <div className="max-w-sm lg:max-w-md">
          <p
            className="eyebrow hero-eyebrow mb-6 flex items-center gap-4"
            style={{ letterSpacing: "0.28em", fontWeight: 400 }}
          >
            <span aria-hidden="true" className="h-px w-11 bg-signal" />
            {t.eyebrow}
          </p>

          <h2 className="font-display max-w-lg text-[clamp(1.9rem,3.75vw,3.2rem)] leading-[1.05] tracking-[-0.005em]">
            <span className="block">{t.name[0]}</span>
            <span className="block">{t.name[1]}</span>
          </h2>

          <p className="mt-5 max-w-[26rem] text-[0.95rem] leading-[1.75] text-cream/65 sm:mt-6 sm:max-w-[30rem] sm:text-[0.98rem] sm:leading-7 lg:text-lg lg:leading-8">
            {t.body}
          </p>

          <div className="mt-8 flex flex-col gap-2 sm:mt-10">
            <p className="text-[0.68rem] font-normal uppercase tracking-[0.22em] text-cream/50">{t.role}</p>
            <Link href={localePath(locale, "/about")} className="text-link mt-4 self-start text-[0.95rem]">
              {t.more}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
