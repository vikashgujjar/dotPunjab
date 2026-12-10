import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { headerSocial, quickLinks } from "@/lib/site";
import { T } from "@/components/i18n/T";
import { TrInput } from "@/components/i18n/TrInput";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { MainNav } from "./MainNav";
import { MobileHeader } from "./MobileHeader";
import { PunjabMap } from "./PunjabMap";

/**
 * Shared header — "Nameplate + Command Bar" layout (Tailwind only).
 *
 *  ┌──────────────────────────╲──────────────────────────────────────────┐
 *  │  DARK NAMEPLATE           ╲  ● BREAKING  01 Link  02 Link …  ਪੰ|हि|En  ◎◎◎ │
 *  │  [LOGO]  Story Behind      ╲ ─────────────────────────────────────── │
 *  │          Every DOT          ╲ (🔍 Search stories…        [Search])  [Join Free ↗] │
 *  └──────────────────────────────╲──────────────────────────────────────┘
 *
 *  - Left: a dark glossy nameplate tile with a slanted edge and a red
 *    accent stripe; it bleeds to the left edge of the screen.
 *  - Right (light): a slim "live rail" (Breaking chip, numbered quick
 *    links, languages, socials) over a big glass command bar for search,
 *    plus a glossy Join Free button.
 * Then the sticky MainNav. Mobile still uses MobileHeader.
 */

const railLink =
  "group/link relative inline-flex items-baseline gap-1 py-1 text-ink/80 transition-colors hover:text-ink " +
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-right after:scale-x-0 after:rounded-full " +
  "after:bg-gradient-to-r after:from-brand after:to-orange-400 after:transition-transform after:duration-300 " +
  "hover:after:origin-left hover:after:scale-x-100";

export function SiteHeader() {
  return (
    <>
      <MobileHeader />
      <header data-site-chrome className="relative hidden overflow-hidden bg-white lg:block">

        <div className="container-site relative flex h-[148px]">
          {/* ── Nameplate (dark, slanted, bleeds left) ─────────────── */}
          <div className="on-dark load-down relative z-10 flex w-[400px] shrink-0 items-center gap-5 pr-16 text-white xl:w-[440px]">
            {/* dark slanted plate */}
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 -left-[100vw] -z-10 overflow-hidden bg-ink [clip-path:polygon(0_0,100%_0,calc(100%_-_52px)_100%,0_100%)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(40%_120%_at_88%_100%,rgb(215_25_32/0.45),transparent_70%),radial-gradient(30%_90%_at_70%_0%,rgb(70_90_255/0.20),transparent_70%)]" />
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
            </div>
            {/* red accent stripe running along the slant */}
            <span
              aria-hidden
              className="absolute inset-y-0 -right-3 -z-10 w-16 bg-gradient-to-b from-[#ff4a4f] to-brand [clip-path:polygon(52px_0,100%_0,12px_100%,0_100%)]"
            />

            {/* looping Punjab map behind the logo; it stops before the slogan so "DOT" stays readable */}
            <PunjabMap className="top-1 left-0 -z-10 h-[140px] [--pb-from:-72px] [--pb-to:42px]" />

            <Logo className="relative h-[84px] shrink-0 drop-shadow-[0_10px_22px_rgb(215_25_32/0.55)]" />
            {/* Brand slogan: kept in English in every interface language */}
            <p lang="en" className="relative font-display text-[1.55rem] leading-[1.05] font-extrabold tracking-[-0.01em] whitespace-nowrap text-white xl:text-[1.75rem]">
              Story Behind
              <br />
              Every <span className="text-brand">DOT</span>
            </p>
          </div>

          {/* ── Light side ─────────────────────────────────────────── */}
          <div className="flex min-w-0 flex-1 flex-col pl-6">
            {/* Live rail */}
            <div className="flex h-12 items-center justify-between gap-6 border-b border-ink/10 text-[12.5px]">
              <div className="flex min-w-0 items-center gap-5">
                <Link
                  href="/breaking-news"
                  className="inline-flex h-6 shrink-0 items-center gap-2 rounded-full bg-gradient-to-b from-[#ff5a5a] to-brand px-3 text-[11px] font-extrabold tracking-[0.08em] text-white uppercase shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_4px_14px_rgb(215_25_32/0.45)]"
                >
                  <span className="relative flex size-[7px]" aria-hidden>
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex size-[7px] rounded-full bg-white" />
                  </span>
                  <T>Breaking</T>
                </Link>

                {/* Below 1280px there is no room beside the languages; the same links are in the main menu */}
                <nav aria-label="Quick links" className="hidden min-w-0 xl:block">
                  <ul className="flex items-center gap-5 font-semibold">
                    {quickLinks
                      .filter((l) => l.href !== "/breaking-news")
                      .map((l, i) => (
                        <li key={l.href}>
                          <Link href={l.href} className={railLink}>
                            <span className="font-display text-[11px] font-extrabold text-brand/70 transition-colors group-hover/link:text-brand">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <T>{l.label}</T>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </nav>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <LanguageLinks tone="light" />
                <span className="h-4 w-px bg-ink/15" aria-hidden />
                <SocialLinks
                  platforms={headerSocial}
                  className="gap-0"
                  itemClassName="size-8 rounded-full text-ink/70 transition hover:bg-brand/10 hover:text-brand"
                />
              </div>
            </div>

            {/* Command bar */}
            <div className="flex flex-1 items-center gap-3">
              <form
                action="/search"
                role="search"
                aria-label="Site search"
                className="group relative flex h-14 flex-1 items-center rounded-full border border-white bg-gradient-to-b from-white/90 to-white/60 pr-1.5 pl-5 shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(0_0_0/0.06),0_6px_18px_-10px_rgb(20_20_40/0.2)] backdrop-blur-xl transition focus-within:shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(215_25_32/0.45),0_0_0_6px_rgb(215_25_32/0.10),0_6px_18px_-10px_rgb(20_20_40/0.2)]"
              >
                <label htmlFor="desktop-search" className="sr-only">
                  Search stories and videos
                </label>
                <Search
                  className="pointer-events-none size-[18px] shrink-0 text-muted transition-colors group-focus-within:text-brand"
                  aria-hidden
                />
                <TrInput
                  id="desktop-search"
                  name="q"
                  type="search"
                  placeholder="Search stories, videos, topics…"
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-11 shrink-0 rounded-full bg-ink px-5 text-[13px] font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition hover:bg-black"
                >
                  <T>Search</T>
                </button>
              </form>

              <Link
                href="/membership"
                className="group/btn relative inline-flex h-14 shrink-0 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] px-7 text-[0.95rem] font-extrabold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_6px_14px_-6px_rgb(215_25_32/0.5)] transition hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_8px_18px_-6px_rgb(215_25_32/0.6)]"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-[60%] w-2/5 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/55 to-transparent transition-all duration-700 group-hover/btn:left-[120%]"
                />
                <span className="relative">
                  <T>Join Free</T>
                </span>
                <ArrowUpRight
                  className="relative size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Sentinel: when it scrolls out of view, the nav turns into the compact black bar */}
      <div id="masthead-end" data-site-chrome aria-hidden className="hidden h-px lg:block" />
      <MainNav />
    </>
  );
}

/** Website language switch (ਪੰਜਾਬੀ | हिंदी | English): changes the interface in place. */
export function LanguageLinks({
  tone = "light",
  label = "Website language",
}: {
  tone?: "light" | "dark";
  label?: string;
}) {
  return <LanguageSwitcher tone={tone} label={label} />;
}