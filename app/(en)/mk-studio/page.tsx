import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, personNode, studioNode, webPageNode, websiteNode } from "@/lib/seo/schema";
import { STUDIO_ID } from "@/lib/seo/site";
import { pageMetadata } from "@/lib/seo/metadata";
import { Navbar } from "@/components/layout/navbar";
import { StudioPage } from "@/components/studio/studio-page";

const TITLE = "MK Studio by Moamen Kazamel: Social Links & Episodes";
const DESCRIPTION =
  "MK Studio: follow @mk.studio.creative.eg on Instagram, and the studio on TikTok, Facebook and YouTube, or hire it for a portfolio website or a video edit.";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/mk-studio",
  title: TITLE,
  description: DESCRIPTION,
  paired: false,
});

export default function MkStudio() {
  return (
    <>
      <JsonLd
        data={graph(
          websiteNode(),
          personNode(),
          studioNode(),
          webPageNode({ locale: "en", path: "/mk-studio", name: TITLE, description: DESCRIPTION, mainEntity: STUDIO_ID }),
        )}
      />
      <Navbar />
      <main>
        <StudioPage />
      </main>
    </>
  );
}
