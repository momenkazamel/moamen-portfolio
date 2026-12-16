"use client";

import type { FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/seo/site";

const T = {
  en: {
    name: "Your name", type: "Type of video", choose: "Choose one",
    types: ["YouTube episode", "Reels / Shorts", "Real estate video", "Documentary", "AI video or ad", "Motion graphics", "Something else"],
    details: "About the project", detailsHint: "Length, language, how many videos, when you need it, and a link to a clip if you have one.",
    heard: "How did you hear about me? (optional)",
    sources: ["ChatGPT", "Gemini", "Perplexity", "Claude", "Copilot", "Google", "Bing", "Instagram", "Facebook", "TikTok", "YouTube", "LinkedIn", "A friend or client", "Other"],
    send: "Open in WhatsApp", hello: "Hi Moamen, I'm", labels: { type: "Video", details: "Details", heard: "Heard about you from" },
  },
  ar: {
    name: "اسمك", type: "نوع الفيديو", choose: "اختر",
    types: ["حلقة يوتيوب", "ريلز / شورتس", "فيديو عقاري", "وثائقي", "فيديو أو إعلان بالذكاء الاصطناعي", "موشن جرافيك", "شيء آخر"],
    details: "عن المشروع", detailsHint: "المدة واللغة وعدد الفيديوهات والموعد المطلوب، ورابط لمقطع إن وُجد.",
    heard: "كيف عرفت عني؟ (اختياري)",
    sources: ["ChatGPT", "Gemini", "Perplexity", "Claude", "Copilot", "Google", "Bing", "Instagram", "Facebook", "TikTok", "YouTube", "LinkedIn", "صديق أو عميل", "أخرى"],
    send: "افتح في واتساب", hello: "أهلًا مؤمن، أنا", labels: { type: "الفيديو", details: "التفاصيل", heard: "عرفتك من" },
  },
} as const;

/**
 * Builds a WhatsApp message in the browser. There is no server and nothing is
 * stored; analytics only gets the chosen video type and the "heard from"
 * option, never the name or the details.
 */
export function BriefForm({ locale }: { locale: Locale }) {
  const t = T[locale];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const typeIndex = t.types.indexOf(get("type") as never);
    const heardIndex = t.sources.indexOf(get("heard") as never);
    const message = [
      `${t.hello} ${get("name")}.`,
      `${t.labels.type}: ${get("type")}`,
      `${t.labels.details}: ${get("details")}`,
      get("heard") ? `${t.labels.heard}: ${get("heard")}` : "",
    ].filter(Boolean).join("\n");
    // English labels in reports, whatever language the form was in.
    trackEvent("brief_sent_to_whatsapp", {
      video_type: T.en.types[typeIndex] ?? "unknown",
      heard_from: T.en.sources[heardIndex] ?? "not_answered",
    });
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  const label = "mb-2 block text-[0.92rem] text-cream/80";
  return (
    <form onSubmit={handleSubmit} className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="brief-name" className={label}>{t.name}</label>
        <input id="brief-name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="brief-type" className={label}>{t.type}</label>
        <select id="brief-type" name="type" required defaultValue="" className="field">
          <option value="" disabled>{t.choose}</option>
          {t.types.map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="brief-details" className={label}>{t.details}</label>
        <textarea id="brief-details" name="details" required rows={5} aria-describedby="brief-hint" className="field" />
        <p id="brief-hint" className="mt-2 text-[0.86rem] text-cream/60">{t.detailsHint}</p>
      </div>
      <div>
        <label htmlFor="brief-heard" className={label}>{t.heard}</label>
        <select id="brief-heard" name="heard" defaultValue="" className="field">
          <option value="">{t.choose}</option>
          {t.sources.map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>
      <div className="flex items-end">
        <button type="submit" className="cta-button w-full cursor-pointer justify-center">
          <span>{t.send}</span>
          <span aria-hidden="true" className="cta-arrow flip-rtl">↗</span>
        </button>
      </div>
    </form>
  );
}
