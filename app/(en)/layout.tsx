import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/site/root-document";
import { baseMetadata } from "@/lib/seo/metadata";
import "../globals.css";

// viewportFit: "cover" is what makes the various env(safe-area-inset-*)
// values used across the site (navbar, footer, fullscreen mobile menu)
// actually resolve to real values instead of always being 0.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0d0c",
  viewportFit: "cover",
};

export const metadata: Metadata = baseMetadata;

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
