import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";

const TITLE = "Privacy Policy · MK Studio";
const DESCRIPTION =
  "How MK Studio (Moamen Shawky Kazamel) handles the messages, files and contact details clients share over WhatsApp, email and Google Drive.";

const UPDATED = "10 December 2026";
const EMAIL = "momenkazamel@gmail.com";
const WHATSAPP_LINE = "+20 15 0831 3201";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: TITLE, description: DESCRIPTION },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const SECTIONS: { id?: string; title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        MK Studio is the video editing and creative studio of Moamen Shawky Kazamel, based in Egypt
        (moamenkazamel.com). This policy covers the studio website, the studio WhatsApp Business line
        ({WHATSAPP_LINE}), email, and the tools we use to receive and deliver client work.
      </p>
    ),
  },
  {
    title: "What we collect",
    body: (
      <ul>
        <li>Your name, phone number and WhatsApp profile name when you message the studio line.</li>
        <li>The content of the messages you send us, including links to files or folders you share.</li>
        <li>
          Files you choose to share for a project (footage, audio, images, scripts, brand assets), for
          example through a Google Drive link.
        </li>
        <li>Your email address and messages if you contact us by email.</li>
        <li>
          Basic, anonymous usage statistics of this website (pages visited), which do not identify you.
        </li>
      </ul>
    ),
  },
  {
    title: "How we use it",
    body: (
      <ul>
        <li>To reply to you and manage your project.</li>
        <li>
          To download the files you share to the studio&apos;s own computers and edit them into the work you
          asked for.
        </li>
        <li>To send you drafts, notes and finished deliveries, and project updates on WhatsApp.</li>
      </ul>
    ),
  },
  {
    title: "Automation and AI tools",
    body: (
      <p>
        Messages to the studio line are received by an automation running on the studio&apos;s own computer.
        To speed up editing, your project files may be processed by AI services (such as OpenAI and Google
        Gemini) to transcribe audio, find the best moments in footage and draft edit plans. They are used
        only for your project. We never use your brand elements to generate AI imagery without your request.
      </p>
    ),
  },
  {
    title: "Sharing",
    body: (
      <p>
        We do not sell or rent your data. It is only shared with the services needed to run the studio:
        Meta (WhatsApp Business Platform), Google (Drive and email), and the AI services named above. Each
        handles data under its own privacy policy.
      </p>
    ),
  },
  {
    title: "Storage and retention",
    body: (
      <p>
        Project files are stored on the studio&apos;s own drives. We keep messages and project files for as
        long as the project and any follow-up work need them, and delete them on request.
      </p>
    ),
  },
  {
    id: "data-deletion",
    title: "Your rights and data deletion",
    body: (
      <p>
        You can ask at any time to see, correct or delete the data we hold about you, or to stop receiving
        messages. Send the word <strong>DELETE</strong> on WhatsApp to {WHATSAPP_LINE}, or email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We confirm and complete deletion within 30 days.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        Moamen Shawky Kazamel, MK Studio · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · WhatsApp {WHATSAPP_LINE}.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main className="min-h-svh bg-charcoal text-cream">
        <article className="mx-auto max-w-2xl px-6 pb-24 pt-32 leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/60">MK Studio</p>
          <h1 className="font-display mt-3 text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-cream/60">Last updated: {UPDATED}</p>

          {SECTIONS.map((s) => (
            <section key={s.title} id={s.id} className="mt-10 scroll-mt-28">
              <h2 className="font-display text-2xl">{s.title}</h2>
              <div className="mt-3 text-cream/85">{s.body}</div>
            </section>
          ))}

          <section dir="rtl" lang="ar" className="mt-16 border-t border-cream/15 pt-10 font-[family-name:var(--font-arabic)]">
            <h2 className="text-2xl font-semibold">سياسة الخصوصية (ملخص)</h2>
            <div className="mt-3 space-y-3 text-cream/85">
              <p>
                نستخدم اسمك ورقمك ورسائلك والملفات التي تشاركها معنا (مثل روابط Google Drive) فقط للتواصل معك
                وتنفيذ مشروعك وتسليمه. قد تُعالَج ملفات المشروع بأدوات ذكاء اصطناعي لتسريع المونتاج، ولمشروعك فقط.
              </p>
              <p>
                لا نبيع بياناتك ولا نشاركها إلا مع الخدمات اللازمة للعمل (ميتا/واتساب، جوجل، وأدوات الذكاء
                الاصطناعي). لطلب حذف بياناتك أرسل كلمة «حذف» على واتساب {WHATSAPP_LINE} أو راسلنا على{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>، ويتم الحذف خلال 30 يومًا.
              </p>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
