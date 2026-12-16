import type { Metadata } from "next";
import { localePath, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo/site";

type PageMetaInput = {
  locale: Locale;
  /** Path without the language prefix, e.g. "/services/motion-graphics". */
  path: string;
  title: string;
  description: string;
  /** false when the page exists in one language only (no hreflang pair). */
  paired?: boolean;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article" | "profile";
  noindex?: boolean;
};

const DEFAULT_IMAGE = { url: "/og-image.png?v=3", width: 1200, height: 630, alt: "Moamen Kazamel, video editor" };

/**
 * Full metadata for one page: self-canonical, reciprocal hreflang, Open Graph
 * and Twitter. Next replaces nested objects (openGraph, twitter) instead of
 * merging them, so every page states them in full.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  paired = true,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
}: PageMetaInput): Metadata {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(paired && !noindex
        ? { languages: { en: path, ar: localePath("ar", path), "x-default": path } }
        : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: "Moamen Kazamel",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      ...(paired ? { alternateLocale: locale === "ar" ? "en_US" : "ar_EG" } : {}),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Shared by both root layouts. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
};
