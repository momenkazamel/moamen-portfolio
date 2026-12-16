import Link from "next/link";
import { ServiceRows } from "@/components/site/cards";
import { Band, PageShell } from "@/components/site/page-shell";
import type { Article } from "@/lib/content/articles";
import { breadcrumbNode, graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { absoluteUrl, PERSON_ID, SITE_URL } from "@/lib/seo/site";
import { localePath } from "@/lib/i18n";

/** **bold** and [text](url) inside a line. */
function inline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return link[2].startsWith("/") ? <Link key={i} href={link[2]}>{link[1]}</Link> : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
  });
}

function Markdown({ source }: { source: string }) {
  return source.split(/\n{2,}/).map((block, i) => {
    const lines = block.trim().split("\n");
    if (block.startsWith("### ")) return <h3 key={i} className="font-display">{block.slice(4)}</h3>;
    if (block.startsWith("## ")) return <h2 key={i} className="font-display">{block.slice(3)}</h2>;
    if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
    if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={i}>{lines.map((l) => <li key={l}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
    return <p key={i}>{inline(lines.join(" "))}</p>;
  });
}

export function ArticleView({ article }: { article: Article }) {
  const ar = article.locale === "ar";
  const path = `/articles/${article.slug}`;
  const url = absoluteUrl(localePath(article.locale, path));
  const crumbs = [{ name: ar ? "الرئيسية" : "Home", path: "/" }, { name: article.title, path }];
  return (
    <PageShell
      locale={article.locale}
      eyebrow={ar ? "مقال · مؤمن قزامل" : "Article · Moamen Kazamel"}
      title={article.title}
      lead={article.description}
      crumbs={crumbs}
      schema={graph(websiteNode(), personNode(), studioNode(), webPageNode({ locale: article.locale, path, name: article.metaTitle, description: article.description }),
        { "@type": "Article", "@id": `${url}#article`, headline: article.title, description: article.description, datePublished: article.date, inLanguage: article.locale, image: `${SITE_URL}/og-image.png`, author: { "@id": PERSON_ID }, publisher: { "@id": PERSON_ID }, mainEntityOfPage: { "@id": `${url}#webpage` } },
        breadcrumbNode(article.locale, crumbs))}
    >
      <Band>
        <article className="prose-mk max-w-3xl"><Markdown source={article.body} /></article>
      </Band>
      <Band title={ar ? "الخدمة المرتبطة" : "Related service"}>
        <ServiceRows locale={article.locale} slugs={[article.service]} />
      </Band>
    </PageShell>
  );
}
