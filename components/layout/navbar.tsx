"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MonogramMark } from "@/components/ui/monogram-mark";
import { easeEditorial } from "@/components/home/hero.motion";
import { useLocale } from "@/components/use-locale";
import { localePath, otherLocalePath, type Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/seo/site";
import { trackEvent } from "@/lib/analytics";
import { smoothScrollToId } from "@/lib/smooth-scroll";

const NAVIGATION: Record<Locale, { href: string; label: string }[]> = {
  en: [
    { href: "#editing", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "#work", label: "AI Films" },
    { href: "#about", label: "About" },
    { href: "#kids-universe", label: "Kids" },
    { href: "#contact", label: "Contact" },
    { href: "/mk-studio", label: "MK Studio" },
  ],
  ar: [
    { href: "#editing", label: "الأعمال" },
    { href: "/ar/services", label: "الخدمات" },
    { href: "#work", label: "أفلام AI" },
    { href: "#about", label: "عني" },
    { href: "#kids-universe", label: "أطفال" },
    { href: "#contact", label: "تواصل" },
    { href: "/mk-studio", label: "MK Studio" },
  ],
};

const COPY = {
  en: { name: "Moamen Shawky Kazamel", role: "Video Editor", start: "Start a project", home: "Moamen Shawky Kazamel, home", menu: "Menu", open: "Open menu", close: "Close menu", primary: "Primary navigation", mobile: "Mobile navigation", other: "العربية", otherLang: "ar", message: "Hi Moamen, I'd like to start a project." },
  ar: { name: "مؤمن قزامل", role: "مونتير فيديو", start: "ابدأ مشروعك", home: "مؤمن قزامل، الرئيسية", menu: "القائمة", open: "افتح القائمة", close: "أغلق القائمة", primary: "القائمة الرئيسية", mobile: "قائمة الموبايل", other: "English", otherLang: "en", message: "أهلًا مؤمن، أريد بدء مشروع فيديو." },
} as const;

const isPageLink = (href: string) => href.startsWith("/");

/**
 * Fixed header — transparent over the hero, gaining a soft cream ground,
 * blur, and hairline border once the page scrolls past ~60px. Nav-link and
 * nav-cta colors flip between cream (on the dark hero) and ink (on the
 * solid ground) via the .navbar-transparent CSS hook in globals.css. Active
 * section is tracked with an IntersectionObserver and surfaced as a quiet
 * signal tint on the matching link — no bold weight, no underline.
 *
 * Below `lg:`, the inline nav/CTA are replaced by a fullscreen takeover menu
 * (charcoal ground, the same uppercase-tracked nav typography scaled up)
 * triggered by the hamburger button, which morphs into an X while it's open.
 */
/** "Kids" in the nav, one playful colour per letter (each hops on hover). */
const KIDS_COLORS = ["#ff5a5f", "#ffc93c", "#3ddc97", "#4cc9f0"];
function NavLabel({ label }: { label: string }) {
  if (label !== "Kids") return <>{label}</>;
  return (
    <span className="nav-kids" aria-label="Kids">
      {label.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ color: KIDS_COLORS[i % KIDS_COLORS.length], animationDelay: `${i * 60}ms` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const locale = useLocale();
  const t = COPY[locale];
  const navigation = NAVIGATION[locale];
  const homeHref = localePath(locale, "/");
  const isHome = pathname === homeHref;
  // Header CTA: straight to WhatsApp with the brief started.
  const projectUrl = whatsappLink(t.message);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 60);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navigation
      .filter((item) => !isPageLink(item.href))
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navigation]);

  // Lock body scroll while the fullscreen menu is open. Plain
  // `overflow: hidden` on <body> is well known not to actually stop touch
  // scrolling on iOS Safari — pinning the body with `position: fixed` (and
  // restoring the exact scroll offset afterwards) is the reliable
  // cross-browser fix.
  useEffect(() => {
    if (!isMenuOpen) return;

    const scrollY = window.scrollY;
    const { body } = document;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      // Object form + "instant": same reasoning as smoothScrollToId — the
      // legacy two-arg call would respect the global `scroll-behavior: smooth`
      // and visibly animate back to the stored offset instead of restoring
      // it instantly, producing a jarring "scroll jump" every time the menu closes.
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [isMenuOpen]);

  // Hide the rest of the page from screen readers / keyboard tab order
  // while the fullscreen menu covers it, so Tab can't "escape" into content
  // that's visually hidden behind an opaque overlay.
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    if (isMenuOpen) {
      main.setAttribute("inert", "");
    } else {
      main.removeAttribute("inert");
    }
    return () => main.removeAttribute("inert");
  }, [isMenuOpen]);

  // Escape closes the menu; resizing past the `lg:` breakpoint (e.g. a
  // developer resizing the window, or a tablet rotating) auto-closes it so
  // it can never get stuck open with scroll still locked once the
  // fullscreen menu's trigger is no longer even visible.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu();
    }
    function handleResize() {
      if (window.innerWidth >= 1024) closeMenu();
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  // Move focus into the panel when it opens so keyboard/screen-reader users
  // land somewhere sensible instead of on now-inert background content.
  useEffect(() => {
    if (isMenuOpen) panelRef.current?.focus();
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
    toggleButtonRef.current?.focus();
  }

  // Section links scroll in place on the home page; from any other page
  // (and for page links like /mk-studio) they navigate normally.
  function linkHref(href: string) {
    return isPageLink(href) || isHome ? href : `${homeHref}${href}`;
  }

  function isActive(href: string) {
    return isPageLink(href) ? pathname === href || (href !== "/mk-studio" && pathname.startsWith(`${href}/`)) : isHome && activeSection === href.slice(1);
  }

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (isPageLink(href) || !isHome) {
      setIsMenuOpen(false);
      return;
    }
    event.preventDefault();
    closeMenu();
    smoothScrollToId(href.slice(1));
  }

  function trackStartProject(location: "desktop" | "mobile") {
    trackEvent("whatsapp_click", { link_url: "https://wa.me/201010431278", location, cta: "start_project" });
  }

  // Every page but the privacy policy is a dark screening room, so the bar
  // stays dark when scrolled.
  const darkScrolled = isScrolled && pathname !== "/privacy";
  const isDarkGround = (!isScrolled || darkScrolled) && !isMenuOpen;
  const logoTextClass = isDarkGround ? "text-cream" : "text-ink";
  const menuButtonClass = isMenuOpen
    ? "border-cream/40 text-cream"
    : isScrolled && !darkScrolled
      ? "border-ink/15 text-ink"
      : "border-cream/40 text-cream";

  return (
    <header
      // No backdrop-blur while the menu is open: backdrop-filter makes the
      // header the containing block for its position:fixed children, which
      // would trap the fullscreen menu inside the 4.75rem-tall header bar.
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ease-out ${
        isMenuOpen
          ? "navbar-solid border-b border-transparent bg-charcoal"
          : darkScrolled
            ? "navbar-transparent border-b border-cream/10 bg-charcoal/80 backdrop-blur-md"
            : isScrolled
            ? "navbar-solid border-b border-ink/15 bg-cream/85 backdrop-blur-md"
            : "navbar-transparent border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[4.75rem] items-center justify-between lg:h-[5.75rem]">
        <Link
          href={homeHref}
          aria-label={t.home}
          aria-hidden={isMenuOpen}
          tabIndex={isMenuOpen ? -1 : undefined}
          className={`group flex items-center gap-4 transition-colors duration-500 ${logoTextClass} hover:opacity-70`}
        >
          <MonogramMark
            className={`h-9 w-[1.875rem] transition-colors duration-300 ${logoTextClass} group-hover:text-signal`}
          />
          <span aria-hidden="true" className="hidden h-8 w-px bg-signal/40 sm:block" />
          <span className="hidden flex-col gap-[6px] sm:flex">
            <span className="text-[0.64rem] font-medium uppercase leading-none tracking-[0.38em]">
              {t.name}
            </span>
            <span
              className={`text-[0.56rem] font-medium uppercase leading-none tracking-[0.24em] ${
                isDarkGround ? "text-cream/55" : "text-ink/45"
              }`}
            >
              {t.role}
            </span>
          </span>
        </Link>

        <nav aria-label={t.primary} className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={linkHref(item.href)}
              onClick={(event) => handleNavClick(event, item.href)}
              aria-current={isPageLink(item.href) && pathname === item.href ? "page" : undefined}
              className={`nav-link ${isActive(item.href) ? "text-signal" : ""}`}
            >
              <NavLabel label={item.label} />
            </Link>
          ))}
          <a href={otherLocalePath(pathname)} hrefLang={t.otherLang} lang={t.otherLang} className="nav-link nav-lang">
            {t.other}
          </a>
        </nav>

        <Link
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackStartProject("desktop")}
          className="nav-cta hidden items-center gap-2 lg:inline-flex"
        >
          {t.start}
          <span aria-hidden="true" className="text-[0.6rem]">
            ↗
          </span>
        </Link>

        {/* Hamburger / close toggle — visible below `lg:` only. */}
        <button
          ref={toggleButtonRef}
          type="button"
          aria-label={isMenuOpen ? t.close : t.open}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`relative z-[70] flex h-11 w-11 items-center justify-center border transition-colors duration-500 lg:hidden ${menuButtonClass}`}
        >
          <span className="relative block h-3 w-5">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-all duration-300 ease-out ${
                isMenuOpen ? "top-1/2 rotate-45" : ""
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-0 bottom-0 h-px w-5 bg-current transition-all duration-300 ease-out ${
                isMenuOpen ? "bottom-1/2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t.mobile}
            className="navbar-transparent fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-charcoal text-cream outline-none lg:hidden"
            style={{
              paddingTop: "calc(env(safe-area-inset-top) + 4.75rem)",
              paddingBottom: "env(safe-area-inset-bottom)",
              paddingLeft: "env(safe-area-inset-left)",
              paddingRight: "env(safe-area-inset-right)",
            }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, ease: easeEditorial }}
          >
            <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 opacity-40" />

            {/* Structured top-to-bottom composition (label → links → CTA)
                rather than one vertically-centered blob — reads as a
                deliberate, editorial "table of contents" instead of a
                generic enlarged dropdown. The small tracked index numbers
                beside each link echo the ghost numerals used in Featured
                Work, tying the fullscreen menu back into the site's own
                visual language. */}
            <nav aria-label={t.mobile} className="shell relative flex flex-1 flex-col py-8">
              <p className="eyebrow hero-eyebrow mb-2 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-signal" />
                {t.menu}
              </p>

              <div className="flex flex-1 flex-col justify-center gap-1">
                {navigation.map((item, index) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.45,
                        delay: prefersReducedMotion ? 0 : 0.08 + index * 0.05,
                        ease: easeEditorial,
                      }}
                    >
                      <Link
                        href={linkHref(item.href)}
                        onClick={(event) => handleNavClick(event, item.href)}
                        className={`group flex items-baseline gap-4 border-b border-cream/10 py-4 transition-colors duration-300 hover:text-signal focus-visible:text-signal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal ${
                          active ? "text-signal" : "text-cream"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 group-hover:text-signal group-focus-visible:text-signal ${
                            active ? "text-signal" : "text-cream/30"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[clamp(2.1rem,9vw,2.75rem)] leading-[1.05] tracking-[-0.02em]">
                          <NavLabel label={item.label} />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.45,
                  delay: prefersReducedMotion ? 0 : 0.08 + navigation.length * 0.05,
                  ease: easeEditorial,
                }}
              >
                <Link
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackStartProject("mobile");
                    closeMenu();
                  }}
                  className="nav-cta mt-8 inline-block"
                >
                  {t.start}
                  <span aria-hidden="true" className="text-[0.6rem]">
                    ↗
                  </span>
                </Link>
                <a
                  href={otherLocalePath(pathname)}
                  hrefLang={t.otherLang}
                  lang={t.otherLang}
                  className="text-link ms-6 inline-block py-3 text-[1rem]"
                >
                  {t.other}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
