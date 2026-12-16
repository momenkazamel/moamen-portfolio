import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/site/root-document";
import { plexArabicPreloaded } from "@/lib/fonts-ar";
import { baseMetadata } from "@/lib/seo/metadata";
import "../../globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0d0c",
  viewportFit: "cover",
};

export const metadata: Metadata = baseMetadata;

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="ar" className={plexArabicPreloaded.variable}>{children}</RootDocument>;
}
