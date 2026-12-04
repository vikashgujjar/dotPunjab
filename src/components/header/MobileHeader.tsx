"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { categories, footerSocial, mainNav, quickLinks } from "@/lib/site";
import { tr } from "@/lib/i18n";
import { T } from "@/components/i18n/T";
import { useLocale } from "@/components/i18n/locale";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { isActive } from "./MainNav";

const topicAnchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Topic links shown under each section in the drawer (existing anchors only). */
function topicsFor(href: string): { label: string; href: string }[] | null {
  if (href === "/entertainment") return [{ label: "Weekly Top 5", href: "/entertainment#top-5" }];
  const slug = href.replace("/", "") as keyof typeof categories;
  const subs = categories[slug]?.subcategories;
  return subs?.length ? subs.map((s) => ({ label: s, href: `${href}#${topicAnchor(s)}` })) : null;
}

/** Compact, sticky header for screens below 1024px. */
export function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const t = (x: string) => tr(x, locale);
  const searchRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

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
      <header className="border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-site flex h-16 items-center gap-2">
          <button
            ref={menuButtonRef}
            type="button"
            className="icon-btn -ml-2 rounded-full text-ink hover:bg-mist"
            aria-label={t("Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-6" aria-hidden />
          </button>
          <Logo className="h-11" />
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              className={`icon-btn ${searchOpen ? "bg-mist text-brand" : "text-ink hover:bg-mist"}`}
              aria-label={searchOpen ? t("Close search") : t("Search")}
              aria-expanded={searchOpen}
              aria-controls="mobile-search"
              onClick={() => setSearchOpen((v) => !v)}
            >
              {searchOpen ? <X className="size-5" aria-hidden /> : <Search className="size-5" aria-hidden />}
            </button>
            <Link href="/membership" className="btn btn-primary btn-sm rounded-sm">
              <T>Join Free</T>
            </Link>
          </div>
        </div>

        {/* Expanding search */}
        <div
          id="mobile-search"
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${
            searchOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden" inert={!searchOpen}>
            <form action="/search" role="search" aria-label="Site search" className="container-site flex gap-2 pb-3">
              <label htmlFor="mobile-search-input" className="sr-only">
                {t("Search stories and videos")}
              </label>
              <input
                ref={searchRef}
                id="mobile-search-input"
                name="q"
                type="search"
                placeholder={t("Search stories, videos…")}
                className="field"
              />
              <button type="submit" className="btn btn-dark">
                <T>Search</T>
              </button>
            </form>
          </div>
        </div>

        {/* Section strip: one-thumb access to the main sections */}
        <nav aria-label="Section shortcuts" className="bg-ink [mask-image:linear-gradient(90deg,#000_85%,transparent)]">
          <ul className="scroller container-site gap-1 text-[13.5px] font-bold">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`on-dark block border-b-[3px] px-3 pt-2.5 pb-2 whitespace-nowrap transition-colors ${
                      active ? "border-brand text-white" : "border-transparent text-white/85 hover:text-white"
                    }`}
                  >
                    <T>{item.label}</T>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden
      />
      <div
        ref={drawerRef}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t("Menu")}
        inert={!menuOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col bg-white text-ink shadow-2xl transition-transform duration-300 ease-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <Logo className="h-10" />
          <button
            type="button"
            className="icon-btn -mr-2 rounded-full text-ink hover:bg-mist"
            aria-label={t("Close menu")}
            onClick={() => {
              setMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <X className="size-6" aria-hidden />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-3">
          <ul>
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              const subs = topicsFor(item.href);
              return (
                <li key={item.href} className="border-b border-line/70 last:border-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-sm px-3 py-3.5 text-[1.0625rem] font-bold transition-colors ${
                      active ? "text-brand" : "text-ink hover:bg-soft"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={`h-5 w-[3px] rounded-full ${active ? "bg-brand" : "bg-transparent"}`} aria-hidden />
                      <T>{item.label}</T>
                    </span>
                    <ChevronRight className="size-5 text-muted" aria-hidden />
                  </Link>
                  {subs && (
                    <ul className="flex flex-wrap gap-1.5 px-3 pb-3.5" aria-label={`${item.label} topics`}>
                      {subs.map((sub) => (
                        <li key={sub.href}>
                          <Link href={sub.href} className="inline-flex h-8 items-center rounded-full bg-soft px-3 text-[13px] font-semibold text-graphite hover:bg-mist hover:text-brand">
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
                    className="flex items-center justify-between rounded-sm px-3 py-3.5 text-[1.0625rem] font-bold text-ink hover:bg-soft"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="live-dot size-2 rounded-full bg-brand" aria-hidden />
                      <T>{q.label === "Breaking" ? "Breaking News" : q.label}</T>
                    </span>
                    <ChevronRight className="size-5 text-muted" aria-hidden />
                  </Link>
                </li>
              ))}
          </ul>
          <div className="mt-4 px-3">
            <p className="kicker mb-2.5 text-muted">
              <T>Website language</T>
            </p>
            <LanguageSwitcher variant="pills" label={t("Website language")} />
          </div>
        </nav>
        <div className="border-t border-line bg-soft p-4">
          <Link href="/membership" className="btn btn-primary w-full">
            <T>Join the Dot Punjab Club — Free</T>
          </Link>
          <Link href="/membership#sign-in" className="btn mt-2 w-full text-ink hover:bg-white">
            <T>Sign in</T>
          </Link>
          <SocialLinks
            platforms={footerSocial}
            className="mt-3 justify-center gap-1"
            itemClassName="size-10 rounded-full text-graphite hover:bg-white hover:text-brand"
            iconClassName="size-5"
          />
        </div>
      </div>
    </div>
  );
}
