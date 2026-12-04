import Link from "next/link";
import { LogoMark } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { LanguageLinks } from "@/components/header/SiteHeader";
import { footerColumns, footerSocial } from "@/lib/site";
import { T } from "@/components/i18n/T";

/**
 * Black footer: brand block (logo, tagline, languages, socials), four link
 * columns, a giant outlined wordmark, and the legal line. Official contact
 * details are still pending from Dot Punjab TV.
 */
export function SiteFooter() {
  return (
    <footer data-site-chrome className="on-dark relative mt-auto overflow-hidden bg-ink text-white">
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-deep via-brand-bright to-brand-deep" />
      <span aria-hidden className="pointer-events-none absolute -top-40 left-1/4 size-[420px] rounded-full bg-brand/15 blur-[100px]" />

      <div data-animate="stagger" className="container-site relative grid gap-10 pt-14 pb-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <Link href="/" aria-label="Dot Punjab TV — home" className="inline-block">
            <LogoMark className="h-16 w-auto" />
          </Link>
          <p className="font-display mt-5 text-[1.6rem] leading-[1.1] font-extrabold tracking-[-0.01em] uppercase">
            <T>News. Culture.</T>
            <br />
            <span className="text-brand-bright">
              <T>Entertainment.</T>
            </span>
          </p>
          <div className="mt-5 text-[14px]">
            <LanguageLinks tone="dark" label="Footer: website language" />
          </div>
          <SocialLinks
            platforms={footerSocial}
            className="mt-5 gap-2"
            itemClassName="size-10 rounded-full bg-white/[0.07] text-white ring-1 ring-white/15 transition-colors hover:bg-brand hover:ring-brand"
            iconClassName="size-[18px]"
          />
        </div>

        <div data-animate="stagger" className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={`Footer: ${col.title}`}>
              <h2 className="kicker text-white/55">
                <T>{col.title}</T>
              </h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group inline-flex items-center text-[14.5px] font-semibold text-white/85 transition-colors hover:text-white">
                      <span aria-hidden className="h-px w-0 bg-brand-bright transition-[width,margin] duration-300 group-hover:mr-1.5 group-hover:w-3" />
                      <T>{l.label}</T>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Giant outlined wordmark (decorative) */}
      <div aria-hidden data-animate="up" className="footer-wordmark font-display container-site relative -mb-[0.18em] text-center leading-none font-black uppercase select-none">
        Dot Punjab TV
      </div>

      <div className="relative border-t border-white/10 bg-black/40">
        <div className="container-site flex flex-col gap-1.5 py-4 text-[12.5px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            <T>© 2026 Dot Punjab TV. All rights reserved.</T> <T>Official contact details to be supplied by Dot Punjab TV.</T>
          </p>
          <p>
            <T>Advertisements and sponsored content are always labelled.</T>
          </p>
        </div>
      </div>
    </footer>
  );
}
