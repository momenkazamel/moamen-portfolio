import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";


/**
 * Everyone may crawl the public pages. That covers the search crawlers
 * (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot) and, as before, the
 * training ones (GPTBot and others): search and training are separate
 * choices, so to opt out of training add a rule for GPTBot alone.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
