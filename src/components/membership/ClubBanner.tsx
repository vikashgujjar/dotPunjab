import Link from "next/link";
import { T } from "@/components/i18n/T";
import { ArrowUpRight, Bookmark, Clapperboard, Mail, Users } from "lucide-react";
import { glossRed } from "@/components/homepage/gloss";

/** The three launch benefits approved in the brief (§06). Nothing else is promised. */
export const clubBenefits = [
  { icon: Bookmark, title: "Saved stories", text: "Keep news and videos to read or watch later, on any device." },
  { icon: Clapperboard, title: "Personal watchlist", text: "Build your own list from our weekly movie picks." },
  { icon: Mail, title: "Weekly digest", text: "Major news, entertainment, videos and reels, what’s coming up, and Punjabi, Hindi and English movie picks. Only if you opt in; unsubscribe any time." },
];

/** Fan angles for the three benefit cards (they straighten on hover). */
const tilt = ["lg:-rotate-[1.5deg]", "lg:ml-12 lg:rotate-[1deg]", "lg:ml-4 lg:-rotate-[0.75deg]"];

/**
 * DOT Punjab TV Club (client correction 06), in the glossy homepage style: a dark board (slanted red
 * stripe, red glow, top gloss) with the pitch and a glossy Join Free pill on
 * the left, and the three approved free benefits (brief §06) as white cards
 * fanned like the movie posters on the right. Free only: nothing else is promised.
 */
export function ClubBanner() {
  return (
    <section aria-labelledby="club-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white to-[#f4f4f7]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_50%_at_20%_100%,rgb(215_25_32/0.08),transparent_70%),radial-gradient(30%_45%_at_90%_0%,rgb(70_90_255/0.06),transparent_70%)]"
      />
      <div className="container-site py-12 lg:py-16">
        <div
          data-animate="zoom"
          className="on-dark relative isolate overflow-hidden rounded-[30px] bg-ink px-6 py-10 text-white shadow-[0_0_0_5px_#fff,0_0_0_6px_rgb(0_0_0/0.06),0_44px_80px_-40px_rgb(20_20_40/0.7)] sm:px-10 lg:py-14 lg:pr-14 lg:pl-20"
        >
          <span aria-hidden className="pointer-events-none absolute -top-32 -left-24 -z-10 size-[420px] rounded-full bg-brand/40 blur-[90px]" />
          <span aria-hidden className="pointer-events-none absolute -right-24 -bottom-40 -z-10 size-[380px] rounded-full bg-[rgb(70_90_255/0.22)] blur-[90px]" />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-white/[0.07] to-transparent" />
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_80%_at_70%_50%,#000,transparent)]" />
          <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-6 hidden w-14 -skew-x-[14deg] bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_30px_rgb(215_25_32/0.6)] lg:block" />

          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
            <div>
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-white/10 pr-3.5 pl-1 text-[11px] font-extrabold tracking-[0.14em] uppercase ring-1 ring-white/15 backdrop-blur-md">
                <span className={`grid size-6 place-items-center rounded-full ${glossRed}`}>
                  <Users className="size-3.5" aria-hidden />
                </span>
                <T>Free membership</T>
              </span>
              <h2 id="club-title" className="mt-5 font-display text-[2.2rem] leading-[1.02] font-extrabold tracking-[-0.02em] uppercase sm:text-[3rem] lg:text-[3.4rem]">
                <T
                  en={
                    <>
                      Join the <span className="bg-gradient-to-r from-[#ff6a73] to-brand-bright bg-clip-text text-transparent">DOT Punjab TV</span> Club
                    </>
                  }
                >
                  Join the DOT Punjab TV Club
                </T>
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/80 sm:text-[17px]">
                <T>Stay connected with DOT Punjab TV. Save your favourite stories, build your movie watchlist and receive weekly news, entertainment and movie updates directly in your inbox. Always free.</T>
              </p>
              <Link href="/membership" className={`group mt-7 inline-flex h-12 items-center gap-2.5 rounded-full pr-1.5 pl-6 text-[16px] font-extrabold ${glossRed}`}>
                <T>Join Free</T>
                <span className="grid size-9 place-items-center rounded-full bg-white/20" aria-hidden>
                  <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </div>

            <ul data-animate="stagger-x" className="grid gap-4">
              {clubBenefits.map((b, i) => (
                <li
                  key={b.title}
                  className={`group relative flex items-start gap-4 overflow-hidden rounded-[22px] bg-white p-4 text-ink shadow-[inset_0_1px_0_#fff,0_24px_40px_-22px_rgb(0_0_0/0.8)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-5 lg:hover:rotate-0 ${tilt[i] ?? ""}`}
                >
                  <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${glossRed}`}>
                    <b.icon className="size-5" aria-hidden />
                  </span>
                  <span className="relative min-w-0 pr-10">
                    <span className="block font-display text-[1.1rem] leading-tight font-extrabold"><T>{b.title}</T></span>
                    <span className="mt-1 block text-[14px] leading-snug text-ink/75"><T>{b.text}</T></span>
                  </span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-2 right-4 font-display text-[2.6rem] leading-none font-black text-transparent opacity-90 select-none [-webkit-text-stroke:1.5px_var(--color-brand)]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
