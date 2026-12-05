"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { LogoMark } from "@/components/common/Logo";
import { categories, mainNav } from "@/lib/site";
import { glossRed } from "@/components/homepage/gloss";
import { T } from "@/components/i18n/T";

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Same anchor ids the section pages use for their topic blocks. */
const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Dropdown entries: existing destinations only (section topic anchors / chart anchors). */
function dropdownFor(href: string): { label: string; href: string }[] | null {
  if (href === "/entertainment") {
    return [
      { label: "Weekly Top 5", href: "/entertainment#top-5" },
      { label: "Punjabi charts", href: "/entertainment#top-5-punjabi" },
      { label: "Hindi charts", href: "/entertainment#top-5-hindi" },
      { label: "English charts", href: "/entertainment#top-5-english" },
    ];
  }
  const slug = href.replace("/", "") as keyof typeof categories;
  const subs = categories[slug]?.subcategories;
  return subs?.length ? subs.map((s) => ({ label: s, href: `${href}#${anchor(s)}` })) : null;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Sticky desktop navigation — "Liquid Bar", light theme (Tailwind only).
 *  - Full-width frosted white bar; items spread across the container.
 *  - A glossy red "liquid" pill glides (with a springy overshoot) behind
 *    whichever item you hover, and settles back on the current page.
 *  - Dropdowns are full-width frosted mega-panels: a blush title tile with the
 *    section name + View all, and the topics as numbered tiles.
 *  - When stuck: the items gather in the centre, the logo (white mount)
 *    slides in on the left, and Search + a glossy Join Free slide in on the right.
 */
export function MainNav() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const activeIdx = mainNav.findIndex((i) => isActive(pathname, i.href));
  const target = hover ?? (activeIdx >= 0 ? activeIdx : null);

  // Compact logo + Join Free when the masthead scrolls away.
  useEffect(() => {
    const sentinel = document.getElementById("masthead-end");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  // Move the liquid pill under the target item.
  const placePill = useCallback(() => {
    const nav = navRef.current;
    const el = target != null ? itemRefs.current[target] : null;
    if (!nav || !el) return setPill((p) => ({ ...p, show: false }));
    const n = nav.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setPill({ left: r.left - n.left, width: r.width, show: true });
  }, [target]);

  useEffect(() => {
    placePill();
    const nav = navRef.current;
    if (!nav) return;
    // Re-measure when the capsule resizes (stuck slots, language switch, fonts).
    const ro = new ResizeObserver(placePill);
    ro.observe(nav);
    nav.addEventListener("transitionend", placePill);
    return () => {
      ro.disconnect();
      nav.removeEventListener("transitionend", placePill);
    };
  }, [placePill, stuck]);

  return (
    <div
      data-site-chrome
      data-stuck={stuck}
      className={`sticky top-0 z-40 hidden transition-shadow duration-300 lg:block ${
        stuck ? "shadow-[0_1px_0_rgb(0_0_0/0.04),0_10px_24px_-16px_rgb(20_20_40/0.28)]" : ""
      }`}
    >
      {/* ── Full-width frosted bar ──────────────────────────────── */}
      <div
        aria-hidden
        className={`absolute inset-0 transition-colors duration-300 ${
          stuck
            ? "border-b border-ink/[0.07] bg-white/90 backdrop-blur-xl backdrop-saturate-150"
            : "border-y border-ink/[0.06] bg-white"
        }`}
      />

      <nav
        ref={navRef}
        aria-label="Main"
        onMouseLeave={() => setHover(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHover(null);
        }}
        className="container-site relative flex h-16 items-center"
      >
        {/* ── Liquid pill ─────────────────────────────────────── */}
        <span
          aria-hidden
          style={{ left: pill.left, width: pill.width, opacity: pill.show ? 1 : 0 }}
          className="pointer-events-none absolute top-2.5 bottom-2.5 rounded-full bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.2),0_6px_20px_-4px_rgb(215_25_32/0.8)] transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        >
          <span className="absolute inset-x-3 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/40 to-transparent" />
        </span>

        {/* ── Logo badge (only when stuck) ────────────────────── */}
        <div
          className={`relative flex shrink-0 items-center overflow-hidden transition-[max-width,margin,opacity] duration-300 ease-out ${
            stuck ? "mr-3 max-w-[90px] py-1 pl-1 opacity-100 xl:mr-5" : "max-w-0 opacity-0"
          }`}
        >
          <Link
            href="/"
            aria-label="Dot Punjab TV — home"
            tabIndex={stuck ? 0 : -1}
            aria-hidden={!stuck}
            className="block rounded-[5px] shadow-[0_0_0_2px_#fff,0_0_0_3px_rgb(0_0_0/0.06),0_8px_18px_-8px_rgb(215_25_32/0.6)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <LogoMark className="block h-10 w-auto" />
          </Link>
        </div>

        {/* ── Items ───────────────────────────────────────────── */}
        <ul className={`flex min-w-0 flex-1 items-center ${stuck ? "justify-center gap-0.5 xl:gap-1.5" : "justify-between"}`}>
          {mainNav.map((item, idx) => {
            const active = idx === activeIdx;
            const lit = idx === target;
            const items = dropdownFor(item.href);

            return (
              <li key={item.href} className="group/item" onMouseEnter={() => setHover(idx)} onFocus={() => setHover(idx)}>
                <Link
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative z-10 flex h-11 items-center gap-1 rounded-full font-bold whitespace-nowrap transition-colors duration-300 xl:px-4 xl:text-[15px] ${
                    stuck ? "px-2.5 text-[14px]" : "px-3.5 text-[15px]"
                  } ${
                    lit ? "text-white" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  <T>{item.label}</T>
                  {items && (
                    <ChevronDown
                      aria-hidden
                      className="size-3.5 opacity-60 transition-transform duration-300 group-focus-within/item:rotate-180 group-hover/item:rotate-180"
                    />
                  )}
                  {/* current page marker while the pill is elsewhere */}
                  {active && !lit && (
                    <span
                      aria-hidden
                      className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand-bright shadow-[0_0_8px_rgb(255_60_60/0.9)]"
                    />
                  )}
                </Link>

                {/* ── Mega panel (positioned to the whole capsule) ── */}
                {items && (
                  <div className="invisible absolute inset-x-0 top-full z-20 translate-y-2 pt-2 opacity-0 transition-[opacity,visibility,transform] duration-300 group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100">
                    <div className="flex gap-3 rounded-[28px] border border-white/80 bg-white/90 p-3 shadow-[inset_0_1px_0_#fff,0_30px_60px_-20px_rgb(10_10_20/0.45),0_0_0_1px_rgb(0_0_0/0.05)] backdrop-blur-2xl backdrop-saturate-150">
                      {/* title tile */}
                      <div className="relative flex w-64 shrink-0 flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#fff0f0] to-white p-5 text-ink shadow-[inset_0_1px_0_#fff] ring-1 ring-brand/10">
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-[radial-gradient(80%_70%_at_100%_100%,rgb(215_25_32/0.18),transparent_70%),radial-gradient(60%_60%_at_0%_0%,rgb(255_170_60/0.12),transparent_70%)]"
                        />
                        <div aria-hidden className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/80 to-transparent" />
                        <div className="relative">
                          <p className="text-[11px] font-extrabold tracking-[0.16em] text-brand uppercase">
                            <T>Explore</T>
                          </p>
                          <p
                            className={`mt-1 font-display leading-none font-extrabold break-words uppercase ${
                              item.label.length > 10 ? "text-[1.35rem]" : "text-[1.75rem]"
                            }`}
                          >
                            <T>{item.label}</T>
                          </p>
                          <p className="mt-2 text-xs text-ink/50">
                            {items.length} <T>topics</T>
                          </p>
                        </div>
                        <Link
                          href={item.href}
                          className="group/all relative mt-6 inline-flex items-center justify-between overflow-hidden rounded-full bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] px-4 py-2.5 text-sm font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_8px_18px_-8px_rgb(215_25_32/0.8)]"
                        >
                          <T>View all</T>
                          <ArrowUpRight
                            aria-hidden
                            className="size-4 transition-transform group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
                          />
                        </Link>
                      </div>

                      {/* topic tiles */}
                      <ul className="grid flex-1 grid-cols-3 content-start gap-2 p-1 xl:grid-cols-4">
                        {items.map((sub, i) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className="group/sub flex items-center gap-3 rounded-2xl border border-ink/5 bg-white/70 px-3.5 py-3 text-sm font-semibold text-ink shadow-[inset_0_1px_0_#fff] transition duration-200 hover:-translate-y-0.5 hover:border-brand/20 hover:bg-white hover:text-brand hover:shadow-[0_14px_26px_-14px_rgb(215_25_32/0.45)]"
                            >
                              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand/10 font-display text-xs font-extrabold text-brand transition-colors group-hover/sub:bg-brand group-hover/sub:text-white">
                                {pad(i + 1)}
                              </span>
                              <span className="flex-1">
                                <T>{sub.label}</T>
                              </span>
                              <ArrowRight
                                aria-hidden
                                className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover/sub:translate-x-0 group-hover/sub:opacity-100"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* ── Search + Join Free (only when stuck) ────────────── */}
        <div
          className={`relative flex shrink-0 items-center gap-2 overflow-hidden transition-[max-width,margin,opacity] duration-300 ease-out ${
            stuck ? "ml-3 max-w-[240px] py-1 pr-1 opacity-100 xl:ml-4" : "max-w-0 opacity-0"
          }`}
          aria-hidden={!stuck}
        >
          <Link
            href="/search"
            tabIndex={stuck ? 0 : -1}
            aria-label="Search"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-[inset_0_-2px_0_rgb(0_0_0/0.04),0_6px_16px_-8px_rgb(20_20_40/0.35)] ring-1 ring-black/[0.07] transition hover:bg-ink hover:text-white"
          >
            <Search className="size-[18px]" aria-hidden />
          </Link>
          <Link
            href="/membership"
            tabIndex={stuck ? 0 : -1}
            className={`group/join inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full pr-4 pl-4 xl:pr-1.5 text-[14px] font-extrabold whitespace-nowrap ${glossRed}`}
          >
            <T>Join Free</T>
            <span className="hidden size-7 place-items-center rounded-full bg-white/20 xl:grid" aria-hidden>
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/join:rotate-45" />
            </span>
          </Link>
        </div>
      </nav>

    </div>
  );
}