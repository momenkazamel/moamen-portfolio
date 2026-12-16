/**
 * GA4 setup. GA_MEASUREMENT_ID is public by design (it ships in client JS
 * on every page load regardless — GA4 measurement IDs are not secrets), so
 * it's hardcoded here rather than pulled from an env var. That also means
 * shipping it just requires a normal git push — no separate Vercel
 * dashboard env var to keep in sync.
 *
 * Property: "Moamen Kazamel" (GA4), Web data stream: moamenkazamel.com.
 */
export const GA_MEASUREMENT_ID = "G-E8T6YWC0C9";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires a GA4 event via the global gtag() installed in app/layout.tsx.
 * Safe to call from anywhere (SSR, before the tag has loaded, ad blockers,
 * etc.) — it's a no-op rather than a throw when gtag isn't available.
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  const isLead = LEAD_EVENTS.has(eventName);
  window.gtag("event", eventName, isLead ? { lead_source: getLeadSource(), page_path: window.location.pathname, ...params } : params);
}

/**
 * Events that mean someone moved towards hiring. They carry `lead_source`
 * (register it as an event-scoped custom dimension in GA4). A click on
 * WhatsApp is an intent, not a won client: real leads are logged in the
 * weekly report, see docs/seo/SEO-WEEKLY-CHECKLIST.md.
 */
const LEAD_EVENTS = new Set(["whatsapp_click", "email_click", "brief_sent_to_whatsapp"]);

const LEAD_SOURCE_KEY = "mk_lead_source";

/** Known referrers, matched on the hostname (exact or subdomain). */
const SOURCE_HOSTS: [string, string[]][] = [
  ["chatgpt", ["chatgpt.com", "chat.openai.com"]],
  ["gemini", ["gemini.google.com", "bard.google.com"]],
  ["perplexity", ["perplexity.ai"]],
  ["claude", ["claude.ai"]],
  ["copilot", ["copilot.microsoft.com", "copilot.cloud.microsoft"]],
  ["instagram", ["instagram.com"]],
  ["facebook", ["facebook.com", "fb.com", "fb.me"]],
  ["tiktok", ["tiktok.com"]],
  ["youtube", ["youtube.com", "youtu.be"]],
  ["linkedin", ["linkedin.com", "lnkd.in"]],
  ["bing", ["bing.com"]],
];

/** "chatgpt", "google", "other:example.com", or "unknown" when nothing says. */
export function classifySource(referrer: string, search: string, ownHost: string): string {
  const utm = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
  const match = (host: string) =>
    SOURCE_HOSTS.find(([, hosts]) => hosts.some((h) => host === h || host.endsWith(`.${h}`)))?.[0];
  if (utm) {
    return match(utm) ?? SOURCE_HOSTS.find(([name]) => name === utm)?.[0] ?? `utm:${utm.slice(0, 40)}`;
  }
  let host = "";
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return "unknown"; // direct visit, app, or a browser that hides the referrer
  }
  const bare = (h: string) => h.replace(/^www\./, "");
  if (bare(host) === bare(ownHost)) return "unknown";
  const known = match(host);
  if (known) return known;
  if (/(^|\.)google\.[a-z.]+$/.test(host)) return "google";
  return `other:${host}`;
}

/** First page of the visit decides the source; later pages keep it. */
export function rememberLeadSource() {
  try {
    if (sessionStorage.getItem(LEAD_SOURCE_KEY)) return;
    sessionStorage.setItem(
      LEAD_SOURCE_KEY,
      classifySource(document.referrer, window.location.search, window.location.hostname),
    );
  } catch {
    // storage blocked: the event just says "unknown"
  }
}

function getLeadSource() {
  try {
    return sessionStorage.getItem(LEAD_SOURCE_KEY) ?? "unknown";
  } catch {
    return "unknown";
  }
}

type LeadEvent = { name: string; params: Record<string, unknown> };

/**
 * Infers a lead-relevant GA4 event from a link's destination, for the
 * shared CTA components (ArrowLink / CtaButton / PillButton) that get
 * reused for many different destinations across the site. Returns null for
 * hrefs that aren't a tracked lead action (internal anchors like "#work",
 * the case-study placeholder "#coming-soon", etc.) — those intentionally
 * don't fire anything.
 *
 * Order matters: mailto/whatsapp/linkedin/resume are checked before the
 * generic instagram/youtube checks since they're all more specific.
 */
export function getLeadEvent(href: string): LeadEvent | null {
  if (!href) return null;

  if (href.startsWith("mailto:")) {
    return { name: "email_click", params: { link_url: href } };
  }
  if (href.startsWith("https://wa.me/") || href.includes("api.whatsapp.com")) {
    return { name: "whatsapp_click", params: { link_url: href } };
  }
  if (href.includes("linkedin.com")) {
    return { name: "linkedin_click", params: { link_url: href } };
  }
  if (href.endsWith(".pdf") || href.includes("/documents/")) {
    return { name: "cv_download", params: { link_url: href, file_name: href.split("/").pop() ?? href } };
  }
  if (href.includes("instagram.com")) {
    return { name: "instagram_click", params: { link_url: href } };
  }
  if (href.includes("youtube.com") || href.includes("youtu.be")) {
    return { name: "youtube_click", params: { link_url: href } };
  }
  return null;
}
