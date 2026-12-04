"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/common/Logo";
import { categories, mainNav } from "@/lib/site";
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

/** Sticky desktop navigation with CSS dropdowns and a compact logo when stuck. */
export function MainNav() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("masthead-end");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  return (
    <div
      data-site-chrome
      data-stuck={stuck}
      className={`sticky top-0 z-40 hidden bg-ink transition-shadow duration-300 lg:block ${
        stuck ? "shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)]" : ""
      }`}
    >
      <nav aria-label="Main" className="container-site relative flex items-center">
        {/* Logo slot: takes no space until the bar sticks, then slides in. */}
        <div
          className={`nav-slot flex shrink-0 items-center overflow-hidden transition-[max-width,margin] duration-300 ease-out ${
            stuck ? "mr-3 max-w-[90px] xl:mr-5" : "max-w-0"
          }`}
        >
          <Link href="/" aria-label="Dot Punjab TV — home" tabIndex={stuck ? 0 : -1} aria-hidden={!stuck} className="nav-logo on-dark block py-1">
            <LogoMark className="h-9 w-auto" />
          </Link>
          <span className="ml-3 h-7 w-px bg-white/20 xl:ml-5" aria-hidden />
        </div>
        <ul className={`nav-ripple flex h-[54px] min-w-0 flex-1 items-stretch justify-between transition-[padding] duration-300 ${stuck ? "px-1" : "xl:px-2"}`}>
          {mainNav.map((item, idx) => {
            const active = isActive(pathname, item.href);
            const items = dropdownFor(item.href);
            return (
              <li key={item.href} className="nav-item relative flex">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`on-dark group relative flex items-center gap-1 text-[16px] font-bold transition-[color,padding] duration-300 ${stuck ? "px-2.5 xl:px-3" : "px-3 xl:px-4"} ${
                    active ? "text-white" : "text-white/85 hover:text-white"
                  }`}
                >
                  <T>{item.label}</T>
                  <span
                    aria-hidden
                    className={`absolute inset-x-1 bottom-0 h-[4px] origin-left bg-brand transition-transform duration-300 ease-out ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
                {items && (
                  <div
                    className={`nav-dropdown absolute top-full z-50 w-60 pt-2 ${
                      idx >= mainNav.length - 2 ? "right-0" : idx <= 1 ? "left-0" : "left-1/2 -translate-x-1/2"
                    }`}
                  >
                    <ul className="rounded-card border border-line bg-white p-2 shadow-lift">
                      {items.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className="block rounded-sm px-3 py-2 text-sm font-medium text-graphite transition-colors hover:bg-soft hover:text-brand"
                          >
                            <T>{sub.label}</T>
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-line pt-1">
                        <Link
                          href={item.href}
                          className="block rounded-sm px-3 py-2 text-sm font-bold text-ink hover:bg-soft hover:text-brand"
                        >
                          <T>View all</T> →
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div
          className={`flex shrink-0 items-center overflow-hidden transition-[max-width,margin] duration-300 ease-out ${
            stuck ? "ml-3 max-w-[140px] xl:ml-5" : "max-w-0"
          }`}
        >
          <Link
            href="/membership"
            tabIndex={stuck ? 0 : -1}
            aria-hidden={!stuck}
            className="nav-logo btn btn-red-grad btn-sm my-1 rounded-md whitespace-nowrap"
          >
            <T>Join Free</T>
          </Link>
        </div>
      </nav>
      {/* Thin red rule that draws in when the bar sticks. */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-brand via-brand-bright to-brand transition-transform duration-500 ease-out ${
          stuck ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </div>
  );
}
