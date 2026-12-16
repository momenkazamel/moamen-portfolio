import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // English and Arabic have separate root layouts (different <html lang/dir>),
  // so the 404 for unmatched URLs is its own document: app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  // /admin reads its private HTML from lib/admin/pages at request time, so
  // make sure those files ship inside the serverless function.
  outputFileTracingIncludes: {
    "/admin": ["./lib/admin/pages/**"],
  },
  // The www/bare-domain redirect is handled entirely by Vercel's domain
  // settings. Today the bare domain redirects to www, so www is the canonical
  // host (SITE_URL in lib/seo/site.ts). Do not add a host redirect here: a
  // duplicate one caused ERR_TOO_MANY_REDIRECTS before.
};

export default nextConfig;
