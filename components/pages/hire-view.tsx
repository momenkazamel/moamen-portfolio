import { Faq, ServiceRows } from "@/components/site/cards";
import { BriefForm } from "@/components/site/brief-form";
import { Band, PageShell } from "@/components/site/page-shell";
import { CtaButton } from "@/components/ui/cta-button";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbNode, graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { EMAIL, PERSON_ID, whatsappLink } from "@/lib/seo/site";

const COPY = {
  en: {
    metaTitle: "Hire a Video Editor in Egypt: Pricing & Process | Moamen Kazamel",
    description: "How to hire Moamen Kazamel for video editing: what to send, what affects the price, how delivery works, and a short brief you can send on WhatsApp.",
    home: "Home", name: "Hire me", eyebrow: "Hire me",
    title: "Hire a freelance video editor, step by step",
    lead: "Send one raw clip and a few lines about the project. You get a price and a delivery date within 24 hours.",
    direct: "Message me on WhatsApp", email: "Or email me",
    brief: "Write a short brief",
    briefNote: "Fill in what you know. The button opens WhatsApp with your message ready, and nothing is sent or stored until you press send there.",
    price: "What affects the price",
    priceList: [
      ["Raw footage", "An hour of recording takes longer to watch and cut than five clean minutes, even when both become a one-minute video."],
      ["Graphics", "Simple titles and captions are quick. Maps, data and designed scenes are most of the work in some videos."],
      ["AI scenes", "Each usable shot takes several attempts and generation credits."],
      ["Volume", "A monthly package costs less per video than separate orders, because the style is already built."],
      ["Deadline", "Rush work moves other projects, so it costs more."],
    ],
    faqTitle: "Before you hire",
    faq: [
      { q: "How much does a video cost?", a: "It depends on the points above, so I price each project from a real clip instead of publishing one number. You'll see the full price before any work starts." },
      { q: "How long does it take?", a: "The delivery date is agreed in the quote. A captioned reel and a 15-minute documentary are very different jobs, and I'd rather give you a date I can keep." },
      { q: "How do I send large files?", a: "A Google Drive link works best. Keep the original files from the camera, because clips sent through WhatsApp lose quality." },
      { q: "Which countries do you work with?", a: "Any, since the work is remote. My focus is Egypt, Saudi Arabia, the UAE, Qatar, Kuwait, Oman and Bahrain, and I also work with English-speaking clients." },
      { q: "Will my project stay private?", a: "Yes, if you ask. Tell me before we start if you don't want the finished video shown in my portfolio, and the privacy page explains how files are handled." },
      { q: "Is it one person or an agency?", a: "One person. You talk to the same editor who makes your video." },
    ],
    services: "Pick a service",
    msg: "Hi Moamen, I'd like a quote for a video project: ",
  },
  ar: {
    metaTitle: "اطلب مونتير فيديو من مصر: السعر وطريقة العمل | مؤمن قزامل",
    description: "كيف تطلب مونتاج فيديو من مؤمن قزامل: ماذا ترسل، وما الذي يحدد السعر، وكيف يتم التسليم، ونموذج قصير ترسله على واتساب.",
    home: "الرئيسية", name: "اطلب عرض سعر", eyebrow: "ابدأ مشروعك",
    title: "كيف تطلب مونتاج فيديو، خطوة بخطوة",
    lead: "أرسل مقطعًا خامًا واحدًا وسطورًا قليلة عن المشروع، ويصلك السعر وموعد التسليم خلال 24 ساعة.",
    direct: "راسلني على واتساب", email: "أو بالإيميل",
    brief: "اكتب بريفًا قصيرًا",
    briefNote: "املأ ما تعرفه. الزر يفتح واتساب ورسالتك جاهزة، ولا يُرسل أو يُحفظ أي شيء حتى تضغط إرسال هناك.",
    price: "ما الذي يحدد السعر",
    priceList: [
      ["التصوير الخام", "ساعة تسجيل تحتاج وقتًا أطول من خمس دقائق مرتبة، حتى لو كانت مدة الفيديو النهائي دقيقة واحدة في الحالتين."],
      ["الجرافيك", "العناوين والكابشن البسيط أسرع. أما الخرائط والبيانات والمشاهد المصممة فقد تكون أغلب العمل."],
      ["مشاهد الذكاء الاصطناعي", "كل لقطة صالحة تحتاج عدة محاولات ورصيد توليد."],
      ["عدد الفيديوهات", "الباقة الشهرية أقل تكلفة للفيديو الواحد، لأن أسلوب المونتاج تحدد في أول فيديو."],
      ["الموعد", "العمل المستعجل يعني تأجيل مشاريع أخرى، لذلك تكلفته أعلى."],
    ],
    faqTitle: "قبل أن تتعاقد",
    faq: [
      { q: "كم تكلفة مونتاج الفيديو؟", a: "تعتمد على النقاط السابقة، لذلك أسعّر كل مشروع من مقطع حقيقي بدل نشر رقم واحد للجميع. ترى السعر كاملًا قبل بدء أي عمل." },
      { q: "كم يستغرق التسليم؟", a: "نتفق على الموعد في عرض السعر. ريل بكابشن ووثائقي من 15 دقيقة عملان مختلفان تمامًا، وأفضّل أن أعطيك موعدًا أستطيع الالتزام به." },
      { q: "كيف أرسل الملفات الكبيرة؟", a: "رابط Google Drive هو الأفضل. أرسل الملفات الأصلية من الكاميرا، لأن الفيديوهات المرسلة على واتساب تفقد جودتها." },
      { q: "مع أي دول تعمل؟", a: "مع أي دولة لأن العمل عن بُعد. وتركيزي على مصر والسعودية والإمارات وقطر والكويت وعُمان والبحرين، وأعمل أيضًا مع عملاء يتحدثون الإنجليزية." },
      { q: "هل يبقى مشروعي خاصًا؟", a: "نعم إذا طلبت ذلك. أخبرني قبل البدء إن كنت لا تريد ظهور الفيديو في البورتفوليو، وصفحة الخصوصية تشرح كيف أتعامل مع الملفات." },
      { q: "هل أتعامل مع شخص أم وكالة؟", a: "شخص واحد. تتحدث مع المونتير الذي يعمل الفيديو بنفسه." },
    ],
    services: "اختر الخدمة",
    msg: "أهلًا مؤمن، أريد عرض سعر لمشروع فيديو: ",
  },
} as const;

export const hireMetadata = (locale: Locale) =>
  pageMetadata({ locale, path: "/hire", title: COPY[locale].metaTitle, description: COPY[locale].description });

export function HireView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const crumbs = [{ name: t.home, path: "/" }, { name: t.name, path: "/hire" }];
  return (
    <PageShell
      locale={locale}
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      crumbs={crumbs}
      schema={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale, path: "/hire", name: t.metaTitle, description: t.description, type: "ContactPage", mainEntity: PERSON_ID }), breadcrumbNode(locale, crumbs))}
      actions={
        <>
          <CtaButton href={whatsappLink(t.msg)} external>{t.direct}</CtaButton>
          <CtaButton href={`mailto:${EMAIL}`} className="!border-cream/30">{t.email}</CtaButton>
        </>
      }
    >
      <Band title={t.brief} id="brief">
        <p className="mb-8 max-w-2xl leading-7 text-cream/70">{t.briefNote}</p>
        <BriefForm locale={locale} />
      </Band>
      <Band title={t.price}>
        <dl className="max-w-4xl border-t border-cream/10">
          {t.priceList.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-cream/10 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-display text-[1.3rem] leading-tight">{k}</dt>
              <dd className="leading-7 text-cream/72">{v}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band title={t.faqTitle}>
        <Faq items={[...t.faq]} />
      </Band>
      <Band title={t.services}>
        <ServiceRows locale={locale} />
      </Band>
    </PageShell>
  );
}
