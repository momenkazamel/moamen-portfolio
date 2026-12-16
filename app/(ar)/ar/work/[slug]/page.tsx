import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseView } from "@/components/pages/case-view";
import { posterFor } from "@/components/site/cards";
import { cases, getCase } from "@/lib/content/cases";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getCase((await params).slug);
  if (!item) return {};
  const copy = item.copy.ar;
  return pageMetadata({
    locale: "ar",
    path: `/work/${item.slug}`,
    title: copy.metaTitle,
    description: copy.description,
    type: "article",
    image: { url: posterFor(item.work), alt: copy.title },
  });
}

export default async function Page({ params }: Props) {
  const item = getCase((await params).slug);
  if (!item) notFound();
  return <CaseView item={item} locale="ar" />;
}
