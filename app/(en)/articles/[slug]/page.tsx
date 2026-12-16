import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/pages/article-view";
import { getArticles } from "@/lib/content/articles";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

// Only published articles are built; a draft URL answers 404.
export const dynamicParams = false;
export const generateStaticParams = () => getArticles("en").map((a) => ({ slug: a.slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return getArticles("en").find((a) => a.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  if (!article) return {};
  return pageMetadata({
    locale: "en",
    path: `/articles/${article.slug}`,
    title: article.metaTitle,
    description: article.description,
    paired: false,
    type: "article",
  });
}

export default async function Page({ params }: Props) {
  const article = await find(params);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
