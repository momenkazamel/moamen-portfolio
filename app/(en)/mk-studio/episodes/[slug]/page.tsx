import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EpisodeView } from "@/components/pages/episode-view";
import { getEpisode, getEpisodes } from "@/lib/content/episodes";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getEpisodes().map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const episode = getEpisode((await params).slug);
  if (!episode) return {};
  const copy = episode.copy.en;
  return pageMetadata({
    locale: "en",
    path: `/mk-studio/episodes/${episode.slug}`,
    title: copy.metaTitle,
    description: copy.description,
    type: "article",
    image: { url: episode.thumbnail, alt: copy.title },
  });
}

export default async function Page({ params }: Props) {
  const episode = getEpisode((await params).slug);
  if (!episode) notFound();
  return <EpisodeView episode={episode} locale="en" />;
}
