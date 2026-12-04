import Link from "next/link";
import { T } from "@/components/i18n/T";
import { ArrowRight, Bookmark, Clapperboard, Mail, Users } from "lucide-react";

/** The three launch benefits approved in the brief (§06). Nothing else is promised. */
export const clubBenefits = [
  { icon: Bookmark, title: "Saved stories", text: "Keep news and videos to read or watch later, on any device." },
  { icon: Clapperboard, title: "Personal watchlist", text: "Build your own list from our weekly movie picks." },
  { icon: Mail, title: "Weekly digest", text: "An optional email with the week’s best stories. Only if you ask for it." },
];

/**
 * Dot Punjab Club: a dark panel with red glows. The pitch and Join Free sit on
 * the left; the three approved free benefits (brief §06) are staggered glass
 * tiles on the right. Free only: nothing else is promised.
 */
export function ClubBanner() {
  return (
    <section aria-labelledby="club-title" className="container-site pt-4 pb-12 lg:pb-16">
      <div data-animate="zoom" className="on-dark relative isolate overflow-hidden rounded-2xl bg-ink px-6 py-10 text-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] sm:px-10 lg:px-14 lg:py-14">
        <span aria-hidden className="pointer-events-none absolute -top-32 -left-24 -z-10 size-[420px] rounded-full bg-brand/45 blur-[90px]" />
        <span aria-hidden className="pointer-events-none absolute -right-20 -bottom-40 -z-10 size-[380px] rounded-full bg-brand-deep/50 blur-[90px]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_1.2px)] [background-size:22px_22px]" />

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-3.5 pl-2 text-[12.5px] font-bold ring-1 ring-white/15">
              <span className="grid size-6 place-items-center rounded-full bg-brand">
                <Users className="size-3.5" aria-hidden />
              </span>
              <T>Free membership</T>
            </span>
            <h2 id="club-title" className="font-display mt-5 text-[2.2rem] leading-[1.02] font-extrabold tracking-[-0.015em] sm:text-[3rem] lg:text-[3.4rem]">
              <T
                en={
                  <>
                    Join the <span className="bg-gradient-to-r from-[#ff6a73] to-brand-bright bg-clip-text text-transparent">Dot Punjab</span> Club
                  </>
                }
              >
                Join the Dot Punjab Club
              </T>
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/80 sm:text-[17px]">
              <T>Save stories. Build your watchlist. Get the weekly digest. Always free.</T>
            </p>
            <Link href="/membership" className="btn btn-red-grad group mt-7 h-13 rounded-full px-8 text-[17px]">
              <T>Join Free</T>
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <ul data-animate="stagger-x" className="grid gap-3.5">
            {clubBenefits.map((b, i) => (
              <li
                key={b.title}
                className={`club-tile flex items-start gap-4 rounded-xl bg-white/[0.06] p-4 ring-1 ring-white/10 backdrop-blur-sm transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-white/[0.1] sm:p-5 ${
                  i === 1 ? "lg:ml-10" : i === 2 ? "lg:ml-20" : ""
                }`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-lg btn-red-grad">
                  <b.icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[16px] font-bold"><T>{b.title}</T></span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-white/70"><T>{b.text}</T></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
