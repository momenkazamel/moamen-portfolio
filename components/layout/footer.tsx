"use client";

import Link from "next/link";
import { getLeadEvent, trackEvent } from "@/lib/analytics";
import { MonogramMark } from "@/components/ui/monogram-mark";

import { useLocale } from "@/components/use-locale";
import { localePath, type Locale } from "@/lib/i18n";
import { SERVICE_LINKS } from "@/lib/content/service-links";

const TOOL_CATEGORIES = [
  { label: "Edit", tools: "Premiere Pro" },
  { label: "Motion", tools: "After Effects · Photoshop" },
  { label: "AI B-roll", tools: "Kling · Google Flow · Seedance" },
  { label: "Delivery", tools: "YouTube · Reels · TikTok · Ads" },
];

const COPY = {
  en: {
    line1: "Got footage?",
    line2: "Send it over.",
    body: "One-off edits and monthly packages, in Arabic and English. Send a raw clip and you get a quote within 24 hours.",
    contact: "Contact",
    labels: { WhatsApp: "WhatsApp", Email: "Email", LinkedIn: "LinkedIn", Resume: "Resume" } as Record<string, string>,
    notes: {} as Record<string, string>,
    suite: "The suite.",
    services: "Services",
    site: "Site",
    pages: [
      { label: "All services", path: "/services" },
      { label: "Case studies", path: "/work" },
      { label: "MK Studio episodes", path: "/mk-studio/episodes" },
      { label: "About", path: "/about" },
      { label: "Hire me", path: "/hire" },
    ],
    privacy: "Privacy",
  },
  ar: {
    line1: "عندك تصوير خام؟",
    line2: "أرسله.",
    body: "مونتاج بالقطعة وباقات شهرية، بالعربية والإنجليزية. أرسل مقطعًا خامًا ويصلك عرض السعر خلال 24 ساعة.",
    contact: "التواصل",
    labels: { WhatsApp: "واتساب", Email: "الإيميل", LinkedIn: "لينكدإن", Resume: "السيرة الذاتية" } as Record<string, string>,
    notes: { WhatsApp: "الأسرع ردًا", Email: "التفاصيل والملفات", LinkedIn: "الحساب", Resume: "2026" } as Record<string, string>,
    suite: "الأدوات.",
    services: "الخدمات",
    site: "الموقع",
    pages: [
      { label: "كل الخدمات", path: "/services" },
      { label: "دراسات الحالة", path: "/work" },
      { label: "حلقات MK Studio", path: "/mk-studio/episodes" },
      { label: "عني", path: "/about" },
      { label: "اطلب عرض سعر", path: "/hire" },
    ],
    privacy: "الخصوصية",
  },
} as const;

const EMAIL = "momenkazamel@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/moamen-kazamel-352144346/";
const WHATSAPP_URL = "https://wa.me/201010431278";
const RESUME_URL = "/documents/Moamen_Kazamel_CV.pdf";

/** Contact rows, most direct first. */
const CONTACTS = [
  { label: "WhatsApp", value: "+20 101 043 1278", note: "Fastest reply", href: WHATSAPP_URL },
  { label: "Email", value: EMAIL, note: "Briefs & files", href: `mailto:${EMAIL}` },
  { label: "LinkedIn", value: "in/moamen-kazamel", note: "Profile", href: LINKEDIN_URL },
  { label: "Resume", value: "Download PDF", note: "2026", href: RESUME_URL },
];

/**
 * The site's final section — quiet closing chapter rather than a
 * traditional multi-column footer. CTA on the left; the right column
 * stacks "Tools of the craft." (what used to be the standalone "Creative
 * Stack" section, now a single editorial line) above Contact, so Contact —
 * the last interactive thing on the page — sits at the very bottom of the
 * column, after the creative toolkit has been shown. Only a single
 * full-width divider before the closing copyright line. Same dark ground
 * as the hero, hairline dividers instead of any card/border treatment.
 */
export function Footer() {
  const locale: Locale = useLocale();
  const t = COPY[locale];
  return (
    <footer id="contact" className="section-dark relative isolate overflow-hidden text-cream">

      {/* pb adds the home-indicator/gesture-nav safe-area inset on top of
          the existing 5rem/6rem bottom padding — resolves to exactly the
          original value on devices with no inset (env() = 0 there). */}
      <div className="shell relative pt-20 pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pt-24 lg:pb-[calc(6rem+env(safe-area-inset-bottom))]">
        <div className="grid gap-16 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-x-10">
          <div>
            <h2 className="font-display text-[clamp(1.65rem,4.07vw,3.7rem)] leading-[1.1] tracking-[-0.005em]">
              <span className="block">{t.line1}</span>
              <span className="block text-burgundy-metal">{t.line2}</span>
            </h2>
            <p className="mt-6 max-w-lg text-[0.98rem] leading-7 text-cream/60 lg:text-lg lg:leading-8">
              {t.body}
            </p>

            <ul className="mt-10 border-t border-cream/10 lg:mt-14" aria-label={t.contact}>
              {CONTACTS.map((item, i) => (
                <li key={item.label} className="border-b border-cream/10">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      const lead = getLeadEvent(item.href);
                      if (lead) trackEvent(lead.name, lead.params);
                    }}
                    className="contact-row group relative grid grid-cols-[2.25rem_1fr_auto] items-center gap-3 overflow-hidden py-5 sm:grid-cols-[3rem_9rem_1fr_auto] sm:gap-6 sm:py-6"
                  >
                    <span aria-hidden="true" className="contact-sweep absolute inset-0" />
                    <span className="timecode relative text-[0.66rem] text-cream/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display relative text-[1.35rem] leading-none sm:text-[1.6rem]">{t.labels[item.label]}</span>
                    <span className="timecode relative col-start-2 truncate text-[0.72rem] text-cream/55 sm:col-start-auto">
                      <bdi>{item.value}</bdi>
                      <span className="ms-3 hidden text-cream/30 xl:inline">· {t.notes[item.label] ?? item.note}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="contact-arrow relative row-span-2 flex h-10 w-10 items-center justify-center self-center rounded-full border border-cream/20 sm:row-span-1"
                    >
                      <span className="flip-rtl">↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[1.15rem] text-cream/55">{t.suite}</p>
            <div className="mt-5 flex flex-col gap-4">
              {TOOL_CATEGORIES.map((category) => (
                <div key={category.label}>
                  <p className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-cream/35">
                    {category.label}
                  </p>
                  <p className="mt-1.5 text-[0.85rem] text-cream/50">{category.tools}</p>
                </div>
              ))}
            </div>

            <nav aria-label={t.services} className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <p className="font-display text-[1.15rem] text-cream/55">{t.services}</p>
                <ul className="mt-4 space-y-2.5 text-[0.85rem] text-cream/60">
                  {SERVICE_LINKS.filter((s) => s[locale]).map((s) => (
                    <li key={s.slug}>
                      <Link href={localePath(locale, `/services/${s.slug}`)} className="transition-colors hover:text-cream">
                        {s[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-display text-[1.15rem] text-cream/55">{t.site}</p>
                <ul className="mt-4 space-y-2.5 text-[0.85rem] text-cream/60">
                  {t.pages.map((p) => (
                    <li key={p.path}>
                      <Link href={localePath(locale, p.path)} className="transition-colors hover:text-cream">
                        {p.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/privacy" className="transition-colors hover:text-cream">
                      {t.privacy}
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-cream/10 lg:mt-20" />

        {/* Copyright on the left, "Powered by MK" centred on the page; on
            phones they stack, both centred. */}
        <div className="mt-10 flex flex-col items-center gap-5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-cream/35 sm:justify-self-start">
            © 2026 Moamen Shawky Kazamel
          </p>
          <Link
            href="/mk-studio"
            aria-label="Powered by MK Studio"
            dir="ltr"
            className="group flex items-center justify-self-center gap-3 text-[0.74rem] font-medium uppercase tracking-[0.22em] text-cream/45 transition-colors duration-300 hover:text-cream/70"
          >
            Powered by
            <MonogramMark className="h-7 w-[1.45rem] text-cream/70 transition-colors duration-300 group-hover:text-[var(--signal-lift)]" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
