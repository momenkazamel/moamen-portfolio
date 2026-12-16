import Link from "next/link";
import { PageBackdrop } from "@/components/home/page-backdrop";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { JsonLd } from "@/components/seo/json-ld";
import { localePath, type Locale } from "@/lib/i18n";

export type Crumb = { name: string; path: string };

type PageShellProps = {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  schema: object;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

/** Text page over the home page's film: navbar, breadcrumb, heading block, content, footer. */
export function PageShell({ locale, eyebrow, title, lead, crumbs, schema, actions, children }: PageShellProps) {
  return (
    <>
      <JsonLd data={schema} />
      <Navbar />
      <PageBackdrop />
      <main className="relative z-[1] text-cream">
        <header className="section-dark relative border-b border-cream/10">
          <div className="shell relative pb-14 pt-32 sm:pb-20 lg:pt-40">
            <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
              <ol className="timecode flex flex-wrap gap-x-2 gap-y-1 text-[0.72rem] text-cream/55">
                {crumbs.map((c, i) => (
                  <li key={c.path} className="flex gap-x-2">
                    {i > 0 ? <span aria-hidden="true">/</span> : null}
                    {i < crumbs.length - 1 ? (
                      <Link href={localePath(locale, c.path)} className="hover:text-cream">
                        {c.name}
                      </Link>
                    ) : (
                      <span aria-current="page">{c.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="eyebrow hero-eyebrow mt-10 flex items-center gap-3">
              <span aria-hidden="true" className="rec-lamp" />
              {eyebrow}
            </p>
            <h1 className="font-display mt-5 max-w-5xl text-balance text-[clamp(2.3rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.01em]">
              {title}
            </h1>
            {lead ? <p className="mt-7 max-w-2xl text-[1.08rem] leading-8 text-cream/78 lg:text-[1.18rem]">{lead}</p> : null}
            {actions ? <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">{actions}</div> : null}
          </div>
        </header>
        {children}
        <Footer />
      </main>
    </>
  );
}

/** One titled band of a page. */
export function Band({ title, children, id }: { title?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="section-dark border-b border-cream/10 py-14 sm:py-20">
      <div className="shell">
        {title ? (
          <h2 className="font-display mb-8 max-w-3xl text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.1] text-cream lg:mb-10">{title}</h2>
        ) : null}
        {children}
      </div>
    </section>
  );
}
