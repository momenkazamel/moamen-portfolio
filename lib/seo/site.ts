/**
 * One source of truth for the facts search engines and AI assistants read
 * about Moamen. Anything here must also be true on the visible page.
 *
 * SITE_URL is the host that really answers 200. Vercel redirects the bare
 * domain (moamenkazamel.com) to www, so canonicals, sitemap and hreflang must
 * use www. If the primary domain is ever flipped in Vercel, change this line.
 */
export const SITE_URL = "https://www.moamenkazamel.com";

export const PERSON_NAME = "Moamen Kazamel";
export const PERSON_FULL_NAME = "Moamen Shawky Kazamel";
export const PERSON_NAME_AR = "مؤمن قزامل";
export const EMAIL = "momenkazamel@gmail.com";
export const WHATSAPP_NUMBER = "201010431278";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const LINKEDIN_URL = "https://www.linkedin.com/in/moamen-kazamel-352144346/";

export const STUDIO_SOCIALS = {
  instagram: "https://www.instagram.com/mk.studio.creative.eg/",
  tiktok: "https://www.tiktok.com/@mk.studio.creative",
  facebook: "https://www.facebook.com/profile.php?id=61596304396125",
  youtube: "https://www.youtube.com/channel/UCEk7Y9s6b9DxNE6snqK7usQ",
} as const;

export const PERSON_ID = `${SITE_URL}/#moamen-kazamel`;
export const STUDIO_ID = `${SITE_URL}/#mk-studio`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function whatsappLink(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
