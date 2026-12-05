"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Search, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { categories, footerSocial, mainNav, quickLinks } from "@/lib/site";
import { tr } from "@/lib/i18n";
import { T } from "@/components/i18n/T";
import { useLocale } from "@/components/i18n/locale";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { isActive } from "./MainNav";

const topicAnchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const pad = (n: number) => String(n).padStart(2, "0");

/** Topic links shown under each section in the drawer (existing anchors only). */
function topicsFor(href: string): { label: string; href: string }[] | null {
  if (href === "/entertainment") return [{ label: "Weekly Top 5", href: "/entertainment#top-5" }];
  const slug = href.replace("/", "") as keyof typeof categories;
  const subs = categories[slug]?.subcategories;
  return subs?.length ? subs.map((s) => ({ label: s, href: `${href}#${topicAnchor(s)}` })) : null;
}

/* Shared Tailwind pieces */
const glossRed =
  "relative overflow-hidden bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_6px_14px_-6px_rgb(215_25_32/0.6)]";
const roundBtn = "grid size-10 shrink-0 place-items-center rounded-full transition";

/** Two-bar menu icon (wider top bar), more distinctive than the stock hamburger. */
function MenuGlyph() {
  return (
    <span className="flex w-[18px] flex-col items-start gap-[5px]" aria-hidden>
      <span className="h-[2px] w-full rounded-full bg-current" />
      <span className="h-[2px] w-2/3 rounded-full bg-current" />
    </span>
  );
}

/**
 * Compact sticky header for screens below 1024px — "Liquid Glass" light theme
 * (Tailwind only).
 *  - Top bar: a dark slanted nameplate (menu + logo) echoing the desktop
 *    masthead, then search and a glossy Join Free on frosted white.
 *  - Expanding glass search bar.
 *  - Section strip: swipeable chips; the current section is a glossy red pill
 *    and is scrolled into view automatically.
 *  - Drawer: frosted panel with a dark nameplate header, numbered sections,
 *    topic chips, Breaking with a live pulse, languages, and a glossy CTA.
 */
export function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const t = (x: string) => tr(x, locale);
  const searchRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);

  // Close everything on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Keep the current section chip visible in the strip (horizontal only, no page jump).
  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!strip || !active) return;
    strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" });
  }, [pathname]);

  // Lock scroll, close on Escape, keep focus inside the drawer.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const drawer = drawerRef.current;
    drawer?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
      if (e.key === "Tab" && drawer) {
        const items = drawer.querySelectorAll<HTMLElement>("a, button, input");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <div data-site-chrome className="sticky top-0 z-50 lg:hidden">
      <header className="relative border-b border-ink/[0.06] bg-white/85 shadow-[0_10px_24px_-18px_rgb(20_20_40/0.4)] backdrop-blur-xl backdrop-saturate-150">
        {/* ── Top bar ─────────────────────────────────────────── */}
        <div className="container-site relative flex h-16 items-center gap-2">
          {/* dark slanted nameplate behind menu + logo (bleeds to the left edge) */}
          <div
            aria-hidden
            className="absolute inset-y-0 -left-[100vw] w-[calc(100vw+11rem)] overflow-hidden bg-ink [clip-path:polygon(0_0,100%_0,calc(100%_-_26px)_100%,0_100%)] sm:w-[calc(100vw+12.5rem)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(40%_140%_at_96%_100%,rgb(215_25_32/0.5),transparent_70%)]" />
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
          </div>
          <span
            aria-hidden
            className="absolute inset-y-0 left-[calc(11rem-26px)] w-[34px] bg-gradient-to-b from-[#ff4a4f] to-brand [clip-path:polygon(26px_0,100%_0,8px_100%,0_100%)] sm:left-[calc(12.5rem-26px)]"
          />

          <button
            ref={menuButtonRef}
            type="button"
            className={`${roundBtn} on-dark relative -ml-1 text-white hover:bg-white/10`}
            aria-label={t("Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <MenuGlyph />
          </button>
          <Logo className="relative h-11 drop-shadow-[0_6px_12px_rgb(215_25_32/0.45)]" />

          <div className="relative ml-auto flex items-center gap-1.5">
            <button
              type="button"
              className={`${roundBtn} ${
                searchOpen
                  ? "bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]"
                  : "bg-white text-ink shadow-[inset_0_-2px_0_rgb(0_0_0/0.04),0_4px_10px_-4px_rgb(20_20_40/0.25)] ring-1 ring-black/5"
              }`}
              aria-label={searchOpen ? t("Close search") : t("Search")}
              aria-expanded={searchOpen}
              aria-controls="mobile-search"
              onClick={() => setSearchOpen((v) => !v)}
            >
              {searchOpen ? <X className="size-[18px]" aria-hidden /> : <Search className="size-[18px]" aria-hidden />}
            </button>
            <Link href="/membership" className={`${glossRed} inline-flex h-10 items-center gap-1 rounded-full px-4 text-[13px] font-extrabold`}>
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent" />
              <span className="relative">
                <T>Join Free</T>
              </span>
            </Link>
          </div>
        </div>

        {/* ── Expanding search ────────────────────────────────── */}
        <div
          id="mobile-search"
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${searchOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden" inert={!searchOpen}>
            <form action="/search" role="search" aria-label="Site search" className="container-site pt-3 pb-3">
              <div className="group flex h-12 items-center rounded-full border border-white bg-white pr-1 pl-4 shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(0_0_0/0.07),0_8px_20px_-12px_rgb(20_20_40/0.3)] transition focus-within:shadow-[0_0_0_1px_rgb(215_25_32/0.45),0_0_0_5px_rgb(215_25_32/0.10)]">
                <Search className="size-[17px] shrink-0 text-muted transition-colors group-focus-within:text-brand" aria-hidden />
                <label htmlFor="mobile-search-input" className="sr-only">
                  {t("Search stories and videos")}
                </label>
                <input
                  ref={searchRef}
                  id="mobile-search-input"
                  name="q"
                  type="search"
                  placeholder={t("Search stories, videos…")}
                  className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[15px] text-ink placeholder:text-muted focus:outline-none"
                />
                <button type="submit" className="h-10 shrink-0 rounded-full bg-ink px-4 text-[13px] font-bold text-white">
                  <T>Search</T>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ── Section strip ───────────────────────────────────── */}
        <nav
          aria-label="Section shortcuts"
          className="border-t border-ink/[0.06] [mask-image:linear-gradient(90deg,transparent,#000_16px,#000_85%,transparent)]"
        >
          <ul
            ref={stripRef}
            className="container-site flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex h-8 items-center rounded-full px-3.5 text-[13.5px] font-bold whitespace-nowrap transition-colors ${
                      active ? glossRed : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                    }`}
                  >
                    {active && <span aria-hidden className="pointer-events-none absolute inset-x-2 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/35 to-transparent" />}
                    <span className="relative">
                      <T>{item.label}</T>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {/* ── Drawer overlay ────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden
      />

      {/* ── Drawer ────────────────────────────────────────────── */}
      <div
        ref={drawerRef}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t("Menu")}
        inert={!menuOpen}
        className={`fixed inset-y-2 left-2 z-50 flex w-[86%] max-w-sm flex-col overflow-hidden rounded-[28px] bg-white/90 text-ink shadow-[0_30px_60px_-20px_rgb(10_10_20/0.6),0_0_0_1px_rgb(255_255_255/0.6)] backdrop-blur-2xl backdrop-saturate-150 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? "translate-x-0" : "-translate-x-[110%]"
        }`}
      >
        {/* nameplate header */}
        <div className="relative flex h-[76px] shrink-0 items-center justify-between overflow-hidden bg-ink px-4 text-white">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_140%_at_100%_100%,rgb(215_25_32/0.55),transparent_70%),radial-gradient(40%_120%_at_0%_0%,rgb(70_90_255/0.2),transparent_70%)]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-brand via-brand-bright to-transparent" />
          <Logo className="relative h-11 drop-shadow-[0_6px_12px_rgb(215_25_32/0.45)]" />
          <button
            type="button"
            className={`${roundBtn} on-dark relative bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20`}
            aria-label={t("Close menu")}
            onClick={() => {
              setMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-3">
          <ul className="space-y-1">
            {mainNav.map((item, i) => {
              const active = isActive(pathname, item.href);
              const subs = topicsFor(item.href);
              return (
                <li key={item.href} className={`rounded-2xl transition-colors ${active ? "bg-brand/[0.06] ring-1 ring-brand/15" : ""}`}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-[1.0625rem] font-bold transition-colors ${
                      active ? "text-brand" : "text-ink hover:bg-ink/[0.04]"
                    }`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-xl font-display text-xs font-extrabold ${
                        active ? glossRed : "bg-ink/5 text-ink/40"
                      }`}
                    >
                      <span className="relative">{pad(i + 1)}</span>
                    </span>
                    <span className="flex-1">
                      <T>{item.label}</T>
                    </span>
                    <ChevronRight className="size-5 text-ink/30 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                  {subs && (
                    <ul className="flex flex-wrap gap-1.5 pr-3 pb-3 pl-14" aria-label={`${item.label} topics`}>
                      {subs.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className="inline-flex h-8 items-center rounded-full bg-white px-3 text-[13px] font-semibold text-ink/70 shadow-[inset_0_-1px_0_rgb(0_0_0/0.04)] ring-1 ring-black/[0.06] transition hover:text-brand hover:ring-brand/30"
                          >
                            <T>{sub.label}</T>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            {quickLinks
              .filter((q) => !mainNav.some((m) => m.href === q.href))
              .map((q) => (
                <li key={q.href}>
                  <Link
                    href={q.href}
                    className="group flex items-center gap-3 rounded-2xl px-3 py-3 text-[1.0625rem] font-bold text-ink hover:bg-ink/[0.04]"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand/10" aria-hidden>
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
                        <span className="relative inline-flex size-2 rounded-full bg-brand" />
                      </span>
                    </span>
                    <span className="flex-1">
                      <T>{q.label === "Breaking" ? "Breaking News" : q.label}</T>
                    </span>
                    <ChevronRight className="size-5 text-ink/30 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
          </ul>

          <div className="mt-4 rounded-2xl bg-ink/[0.03] p-3 ring-1 ring-black/[0.04]">
            <p className="mb-2.5 text-[11px] font-extrabold tracking-[0.14em] text-ink/50 uppercase">
              <T>Website language</T>
            </p>
            <LanguageSwitcher variant="pills" label={t("Website language")} />
          </div>
        </nav>

        {/* footer */}
        <div className="shrink-0 border-t border-ink/[0.06] bg-white/70 p-4">
          <Link
            href="/membership"
            className={`${glossRed} flex h-12 w-full items-center justify-center gap-1.5 rounded-full px-4 text-sm font-extrabold`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent" />
            <span className="relative">
              <T>Join the Dot Punjab Club — Free</T>
            </span>
            <ArrowUpRight className="relative size-4" aria-hidden />
          </Link>
          <Link
            href="/membership#sign-in"
            className="mt-2 flex h-11 w-full items-center justify-center rounded-full text-sm font-bold text-ink ring-1 ring-black/10 transition hover:bg-ink hover:text-white"
          >
            <T>Sign in</T>
          </Link>
          <SocialLinks
            platforms={footerSocial}
            className="mt-3 justify-center gap-1"
            itemClassName="size-10 rounded-full text-ink/60 transition hover:bg-brand/10 hover:text-brand"
            iconClassName="size-5"
          />
        </div>
      </div>
    </div>
  );
}