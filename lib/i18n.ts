export type Locale = "en" | "ar";

/** English lives at the root (existing URLs stay put), Arabic under /ar. */
export function localePath(locale: Locale, path: string) {
  if (locale === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

/** Pages that exist in one language only: the switcher sends them home. */
const UNPAIRED = [/^\/mk-studio$/, /^\/privacy$/, /^\/services\/arabic-video-editing$/, /^\/articles\//];

/** The same page in the other language, or that language's home page. */
export function otherLocalePath(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === "ar") {
    const base = pathname.slice(3) || "/";
    return UNPAIRED.some((re) => re.test(base)) ? "/" : base;
  }
  return UNPAIRED.some((re) => re.test(pathname)) ? "/ar" : localePath("ar", pathname);
}
