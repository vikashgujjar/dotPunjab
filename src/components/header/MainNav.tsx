"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { categories, headerSocial, mainNav } from "@/lib/site";
import { glossRed } from "@/components/homepage/gloss";
import { PunjabMap } from "./PunjabMap";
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
 *  - When stuck (client correction 08, the final sticky-header spec): the bar
 *    turns black and slims from 64 to 56px. The logo drops in on the far left
 *    of the screen, the items gather in the centre, and the social icons sit
 *    on the far right with Search and (from 1360px) Join Free beside them.
 *    The 8px it loses is kept as margin, so the page never jumps.
 */
const stickyIcon =
  "size-10 rounded-full bg-white/[0.12] text-white ring-1 ring-white/20 transition hover:-translate-y-px hover:bg-brand hover:ring-brand";

export function MainNav() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const activeIdx = mainNav.findIndex((i) => isActive(pathname, i.href));
  const target = hover ?? (activeIdx >= 0 ? activeIdx : null);

  // Compact black bar when the masthead scrolls away.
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
    const list = nav.querySelector("ul");
    if (list) ro.observe(list);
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
      className={`sticky top-0 z-40 hidden transition-[margin,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
        stuck ? "mb-2 shadow-[0_14px_30px_-16px_rgb(0_0_0/0.7)]" : ""
      }`}
    >
      {/* ── Full-width bar: white at rest, black while scrolling ── */}
      <div aria-hidden className="absolute inset-0 border-y border-ink/[0.06] bg-white" />
      <div aria-hidden className={`absolute inset-0 bg-ink transition-opacity duration-300 ${stuck ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-brand via-brand-bright to-brand" />
      </div>

      {/* ── Logo, far left (only when stuck): drops in from the masthead ── */}
      <div inert={!stuck} className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div className={`container-site relative h-full transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stuck ? "max-w-[2400px]" : ""}`}>
          <div
            className={`on-dark relative h-full w-[112px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              stuck ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
            }`}
          >
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 -left-[100vw] overflow-hidden [clip-path:polygon(0_0,100%_0,calc(100%_-_24px)_100%,0_100%)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(220px_100px_at_100%_100%,rgb(215_25_32/0.45),transparent_70%)]" />
              <PunjabMap className="top-0.5 left-[100vw] h-[52px] [--pb-from:-34px] [--pb-to:34px]" />
            </div>
            <span
              aria-hidden
              className="absolute inset-y-0 -right-2 w-8 bg-gradient-to-b from-[#ff4a4f] to-brand [clip-path:polygon(24px_0,100%_0,8px_100%,0_100%)]"
            />
            <div className={`relative flex h-full origin-left items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stuck ? "scale-100" : "scale-[1.6]"}`}>
              <Logo className="pointer-events-auto relative h-11 drop-shadow-[0_6px_12px_rgb(215_25_32/0.45)]" />
            </div>
          </div>
        </div>
      </div>

      <nav
        ref={navRef}
        aria-label="Main"
        onMouseLeave={() => setHover(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHover(null);
        }}
        className={`container-site relative flex items-center transition-[height,max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stuck ? "h-14 max-w-[2400px]" : "h-16"}`}
      >
        {/* ── Liquid pill ─────────────────────────────────────── */}
        <span
          aria-hidden
          style={{ left: pill.left, width: pill.width, opacity: pill.show ? 1 : 0 }}
          className="pointer-events-none absolute top-2.5 bottom-2.5 rounded-full bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.2),0_6px_20px_-4px_rgb(215_25_32/0.8)] transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        >
          <span className="absolute inset-x-3 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/40 to-transparent" />
        </span>

        {/* Left side: room for the logo. Both sides grow equally, which centres the items. */}
        <span
          aria-hidden
          className={`basis-0 transition-[flex-grow,min-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stuck ? "min-w-[128px] grow" : "min-w-0 grow-0"}`}
        />

        {/* ── Items ───────────────────────────────────────────── */}
        <ul className={`flex shrink-0 items-center justify-between transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stuck ? "grow-0 2xl:gap-1" : "grow"}`}>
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
                  className={`relative z-10 flex h-11 items-center gap-1 rounded-full font-bold whitespace-nowrap transition-[color,padding,font-size] duration-300 ${
                    stuck ? "on-dark px-2 text-[13.5px] xl:px-2.5 xl:text-[14px] min-[1440px]:px-3" : "px-3.5 text-[15px] xl:px-4"
                  } ${
                    lit ? "text-white" : stuck ? "text-white/85 hover:text-white" : "text-ink/70 hover:text-ink"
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
                  <div className="invisible absolute inset-x-0 top-full z-20 translate-y-2 pt-2 mx-auto max-w-[1320px] px-3 opacity-0 transition-[opacity,visibility,transform] duration-300 group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100">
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

        {/* ── Far right (only when stuck): Search, Join Free, social icons ── */}
        <div
          inert={!stuck}
          className={`on-dark relative flex basis-0 items-center justify-end gap-2 transition-[flex-grow,min-width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            stuck ? "min-w-[236px] grow opacity-100 min-[1360px]:min-w-[352px]" : "min-w-0 grow-0 overflow-hidden opacity-0"
          }`}
        >
          <Link href="/search" aria-label="Search" className="grid size-10 shrink-0 place-items-center rounded-full text-white transition hover:bg-white/15">
            <Search className="size-5" strokeWidth={2.4} aria-hidden />
          </Link>
          <Link
            href="/membership"
            className={`hidden h-10 shrink-0 items-center rounded-full px-4 text-[13.5px] font-extrabold whitespace-nowrap min-[1360px]:inline-flex ${glossRed}`}
          >
            <T>Join Free</T>
          </Link>
          <span aria-hidden className="h-6 w-px shrink-0 bg-white/20" />
          <SocialLinks platforms={headerSocial} className="shrink-0 gap-1" itemClassName={stickyIcon} iconClassName="size-[21px]" />
        </div>
      </nav>

    </div>
  );
}