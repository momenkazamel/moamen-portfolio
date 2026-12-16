import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/pages/service-view";
import { posterFor } from "@/components/site/cards";
import { getService, servicesFor } from "@/lib/content/services";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => servicesFor("ar").map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  const copy = service?.copy.ar;
  if (!service || !copy) return {};
  return pageMetadata({
    locale: "ar",
    path: `/services/${service.slug}`,
    title: copy.title,
    description: copy.description,
    paired: Boolean(service.copy.ar),
    image: { url: posterFor(service.work[0]), alt: copy.h1 },
  });
}

export default async function Page({ params }: Props) {
  const service = getService((await params).slug);
  if (!service?.copy.ar) notFound();
  return <ServiceView service={service} locale="ar" />;
}
