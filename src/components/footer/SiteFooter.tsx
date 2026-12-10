import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { LogoMark } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialIcon";
import { LanguageLinks } from "@/components/header/SiteHeader";
import { footerColumns, footerSocial } from "@/lib/site";
import { T } from "@/components/i18n/T";
import { glossRed } from "@/components/homepage/gloss";

/** Slanted red mark used before headings (same as the homepage section headings). */
function Mark({ small = false }: { small?: boolean }) {
  const h = small ? "h-3.5" : "h-6";
  return (
    <span aria-hidden className="flex items-center">
      <span className={`${h} w-1.5 -skew-x-[14deg] rounded-sm bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_12px_rgb(215_25_32/0.6)]`} />
      <span className={`${h} ml-0.5 w-[3px] -skew-x-[14deg] rounded-sm bg-brand/40`} />
    </span>
  );
}

/**
 * Footer in the glossy homepage style: a dark board with red / blue glows and
 * a top gloss; the brand sits in a glass card (logo with a white mount,
 * slogan, languages, socials with glossy red hover); four link columns with
 * slanted red marks; the outlined wordmark; and a legal bar with a glossy
 * "Back to top" pill. Official contact details are still pending from Dot Punjab TV.
 */
export function SiteFooter() {
  return (
    <footer data-site-chrome className="on-dark relative isolate mt-auto overflow-hidden bg-ink text-white">
      {/* top rule, glows, gloss, dot texture */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-deep via-brand-bright to-brand-deep" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_55%_at_0%_0%,rgb(215_25_32/0.26),transparent_70%),radial-gradient(35%_50%_at_100%_100%,rgb(70_90_255/0.16),transparent_70%)]"
      />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-white/[0.06] to-transparent" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.06)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(60%_70%_at_70%_30%,#000,transparent)]"
      />

      <div className="container-site relative grid gap-10 pt-14 pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14 lg:pt-16">
        {/* Brand card */}
        <div className="relative overflow-hidden rounded-[26px] bg-white/[0.05] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_30px_60px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10 backdrop-blur-md sm:p-7">
          <span aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-brand/25 blur-3xl" />
          <Link href="/" aria-label="Dot Punjab TV — home" className="relative inline-block rounded-[6px] shadow-[0_0_0_3px_#fff,0_14px_30px_-12px_rgb(215_25_32/0.7)] transition-transform duration-300 hover:-translate-y-0.5">
            <LogoMark className="block h-16 w-auto" />
          </Link>
          {/* Brand slogan (client correction 07): same as the header, kept in English in every interface language */}
          <p lang="en" className="relative mt-6 font-display text-[1.75rem] leading-[1.05] font-extrabold tracking-[-0.01em] text-white">
            Story Behind
            <br />
            Every <span className="text-brand">DOT</span>
          </p>
          <span aria-hidden className="relative my-5 block h-px bg-gradient-to-r from-white/20 to-transparent" />
          <div className="relative text-[14px]">
            <LanguageLinks tone="dark" label="Footer: website language" />
          </div>
          <SocialLinks
            platforms={footerSocial}
            className="relative mt-5 flex-wrap gap-2"
            itemClassName="size-10 rounded-full bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-brand hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_10px_24px_-10px_rgb(215_25_32/0.9)] hover:ring-brand"
            iconClassName="size-[18px]"
          />
        </div>

        {/* Link columns */}
        <div data-animate="stagger" className="grid grid-cols-2 gap-x-6 gap-y-10 self-center sm:grid-cols-4">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={`Footer: ${col.title}`}>
              <h2 className="flex items-center gap-2.5 text-[12px] font-extrabold tracking-[0.16em] text-white/75 uppercase">
                <Mark small />
                <T>{col.title}</T>
              </h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-white/85 transition-colors hover:text-white">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_2px]">
                        <T>{l.label}</T>
                      </span>
                      <ArrowRight aria-hidden className="size-3.5 -translate-x-1 text-brand-bright opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Giant outlined wordmark (decorative) 
      <div aria-hidden data-animate="up" className="footer-wordmark font-display container-site relative -mb-[0.18em] text-center leading-none font-black uppercase select-none">
        Dot Punjab TV
      </div>*/}

      {/* Legal bar */}
      <div className="relative border-t border-white/10 bg-black/40 backdrop-blur-md">
        <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="container-site flex flex-col gap-4 py-5 text-[12.5px] text-white/70 md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-2.5">
            <Mark small />
            <span>
              <T>© 2026 Dot Punjab TV. All rights reserved.</T> <T>Official contact details to be supplied by Dot Punjab TV.</T>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 ring-1 ring-white/10">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-bright shadow-[0_0_8px_rgb(255_92_104/0.9)]" />
              <T>Advertisements and sponsored content are always labelled.</T>
            </p>
            <a href="#main" className={`group inline-flex h-9 items-center gap-2 rounded-full pr-1 pl-4 text-[13px] font-extrabold ${glossRed}`}>
              <T>Back to top</T>
              <span aria-hidden className="grid size-7 place-items-center rounded-full bg-white/20">
                <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
