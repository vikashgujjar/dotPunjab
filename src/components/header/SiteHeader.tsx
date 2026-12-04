import Link from "next/link";
import { Search } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { headerSocial, quickLinks } from "@/lib/site";
import { T } from "@/components/i18n/T";
import { TrInput } from "@/components/i18n/TrInput";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { MainNav } from "./MainNav";
import { MobileHeader } from "./MobileHeader";

/**
 * Shared header (client design, December 2026): a slim utility bar (quick
 * links · languages · socials), a masthead with the logo, the brand line,
 * search and Join Free, then the black sticky navigation bar (MainNav).
 * Mobile uses the compact MobileHeader.
 */
export function SiteHeader() {
  return (
    <>
      <MobileHeader />
      <header data-site-chrome className="hidden bg-white lg:block">
        {/* Utility bar */}
        <div className="on-dark bg-ink text-[12.5px] text-white">
          <div className="container-site flex h-9 items-center justify-between gap-6">
            <nav aria-label="Quick links">
              <ul className="flex items-center font-semibold">
                {quickLinks.filter((l) => l.href !== "/breaking-news").map((l, i) => (
                  <li key={l.href} className="flex items-center">
                    {i > 0 && <span className="mx-2.5 size-1 rounded-full bg-white/70" aria-hidden />}
                    <Link href={l.href} className="py-1 text-white transition-colors hover:text-brand-bright">
                      <T>{l.label}</T>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-4">
              <LanguageLinks tone="dark" />
              <span className="h-4 w-px bg-white/40" aria-hidden />
              <SocialLinks platforms={headerSocial} className="gap-0" itemClassName="size-8 text-white hover:text-brand-bright" />
            </div>
          </div>
        </div>

        {/* Masthead: logo · brand line · search · account */}
        <div className="load-down container-site flex h-[116px] items-center gap-7">
          <Logo className="h-[80px] drop-shadow-[0_8px_14px_rgb(215_25_32/0.28)]" />
          <span className="h-14 w-px bg-ink/20" aria-hidden />
          <p className="font-display text-[1.55rem] leading-[1.08] font-extrabold tracking-[-0.01em] text-ink uppercase xl:text-[1.75rem]">
            <T>News. Culture.</T>
            <br />
            <T>Entertainment.</T>
          </p>

          <div className="ml-auto flex items-center gap-3">
            <form action="/search" role="search" aria-label="Site search" className="group relative w-[240px] xl:w-[280px]">
              <label htmlFor="desktop-search" className="sr-only">
                Search stories and videos
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-[17px] -translate-y-1/2 text-muted transition-colors group-focus-within:text-brand"
                aria-hidden
              />
              <TrInput
                id="desktop-search"
                name="q"
                type="search"
                placeholder="Search stories, videos…"
                className="h-11 w-full rounded-md border border-ink/25 bg-white pr-3 pl-10 text-sm shadow-[inset_0_1px_2px_rgb(0_0_0/0.06)] transition-colors placeholder:text-muted focus:border-ink focus:outline-none"
              />
              <button type="submit" className="sr-only">
                Search
              </button>
            </form>
            <Link href="/membership" className="btn btn-red-grad h-11 rounded-md px-6">
              <T>Join Free</T>
            </Link>
          </div>
        </div>
      </header>
      {/* Sentinel: when it scrolls out of view, the sticky nav shows its compact logo */}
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
