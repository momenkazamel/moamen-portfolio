import { localePath, type Locale } from "@/lib/i18n";
import {
  EMAIL,
  LINKEDIN_URL,
  PERSON_FULL_NAME,
  PERSON_ID,
  PERSON_NAME,
  PERSON_NAME_AR,
  SITE_URL,
  STUDIO_ID,
  STUDIO_SOCIALS,
  WEBSITE_ID,
  absoluteUrl,
} from "@/lib/seo/site";

/**
 * JSON-LD builders. Every node points at the same @ids so the person, the
 * site, MK Studio and the services read as one connected entity. No ratings,
 * reviews, street address or business registration: none of those exist.
 */
type Node = Record<string, unknown>;

const COUNTRIES = ["EG", "SA", "AE", "QA", "KW", "OM", "BH"];

export function personNode(): Node {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    alternateName: [PERSON_FULL_NAME, PERSON_NAME_AR, "MK"],
    url: absoluteUrl("/about"),
    jobTitle: ["Freelance Video Editor", "AI Filmmaker", "Motion Graphics Artist"],
    description:
      "Freelance video editor and AI filmmaker based in Egypt, working remotely in Arabic and English. Founder of MK Studio.",
    email: `mailto:${EMAIL}`,
    address: { "@type": "PostalAddress", addressCountry: "EG" },
    knowsLanguage: ["ar", "en"],
    knowsAbout: [
      "Video editing",
      "Arabic video editing",
      "AI video production",
      "Documentary editing",
      "Real estate video editing",
      "Motion graphics",
      "Short-form video",
      "Adobe Premiere Pro",
      "Adobe After Effects",
    ],
    worksFor: { "@id": STUDIO_ID },
    sameAs: [LINKEDIN_URL],
  };
}

export function studioNode(): Node {
  return {
    "@type": "Organization",
    "@id": STUDIO_ID,
    name: "MK Studio",
    url: absoluteUrl("/mk-studio"),
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    description: "Content brand and video studio of Moamen Kazamel: Arabic short documentaries, AI video and client edits.",
    founder: { "@id": PERSON_ID },
    sameAs: Object.values(STUDIO_SOCIALS),
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: PERSON_NAME,
    alternateName: [PERSON_FULL_NAME, "moamenkazamel.com"],
    inLanguage: ["en", "ar"],
    publisher: { "@id": PERSON_ID },
  };
}

export function webPageNode(opts: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage";
  mainEntity?: string;
}): Node {
  const url = absoluteUrl(localePath(opts.locale, opts.path));
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    ...(opts.mainEntity ? { mainEntity: { "@id": opts.mainEntity } } : {}),
  };
}

export function breadcrumbNode(locale: Locale, items: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  };
}

export function serviceNode(opts: { locale: Locale; path: string; name: string; description: string }): Node {
  const url = absoluteUrl(localePath(opts.locale, opts.path));
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url,
    provider: { "@id": PERSON_ID },
    areaServed: COUNTRIES.map((code) => ({ "@type": "Country", name: code })),
    availableChannel: { "@type": "ServiceChannel", availableLanguage: ["ar", "en"] },
  };
}

export function graph(...nodes: Node[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
