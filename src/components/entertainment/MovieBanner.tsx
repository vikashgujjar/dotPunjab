import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Movie, WeeklyPicks } from "@/types/content";
import { T } from "@/components/i18n/T";
import { Rating } from "@/components/common/Rating";
import { SaveButton } from "@/components/membership/SaveButton";
import { AdSlot } from "@/components/advertisements/AdSlot";


/**
 * "Top Movies This Week" (brief §02): a cinematic black-and-red banner (client
 * design). One Hindi and one English pick, Save to Watchlist, View Top 5, and
 * the A3 Movie-of-the-Week sponsor beside them (below them on mobile, where
 * the picks become swipeable cards).
 */
export function MovieBanner({
  picks,
  page = "home",
  headingLevel = "h2",
}: {
  picks: WeeklyPicks;
  page?: "home" | "entertainment";
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby="top-movies" className="relative overflow-hidden bg-[#09090a] text-white">
      {/* Cinema dressing (decorative only): film-strip edges, two slow
          spotlight beams, and a red glow along the floor. */}
      <span aria-hidden className="film-strip absolute inset-x-0 top-0 z-10" />
      <span aria-hidden className="film-strip absolute inset-x-0 bottom-0 z-10" />
      <span aria-hidden className="spotlight spotlight-a pointer-events-none absolute top-0 left-[8%] h-full w-[520px]" />
      <span aria-hidden className="spotlight spotlight-b pointer-events-none absolute top-0 right-[6%] h-full w-[520px]" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_110%,rgb(215_25_32/0.45),transparent_70%),radial-gradient(40%_40%_at_95%_0%,rgb(215_25_32/0.28),transparent_70%)]"
      />
      <div className="container-site relative pt-14 pb-14 lg:pt-16 lg:pb-[4.5rem]">
        <div data-animate="up" className="mb-8 lg:mb-10">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-extrabold tracking-[0.12em] text-white/90 uppercase">
            <span className="h-[3px] w-8 rounded-full bg-brand" aria-hidden />
            <T>Dot Punjab Weekly Picks</T>
            <span className="h-3.5 w-px bg-white/40" aria-hidden />
            <time dateTime={picks.weekStart} className="font-semibold tracking-[0.04em] text-white/75 normal-case">
              {picks.weekLabel}
            </time>
          </p>
          <Heading id="top-movies" className="font-display mt-3 text-[2.3rem] leading-none font-black tracking-[-0.015em] uppercase sm:text-[3.2rem] lg:text-[3.9rem]">
            <T
              en={
                <>
                  Top Movies <span className="bg-gradient-to-r from-[#ff4b55] to-brand-bright bg-clip-text text-transparent">This Week</span>
                </>
              }
            >
              Top Movies This Week
            </T>
          </Heading>
        </div>

        <div data-animate="stagger" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px] xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
          {headingLevel === "h1" && <h2 className="sr-only">This week&apos;s featured movies</h2>}
          {/* Picks: swipeable on mobile, two columns from md */}
          <ul
            className="scroller -mx-4 gap-4 px-4 pt-2 pb-6 md:pt-0 [grid-auto-columns:86%] sm:[grid-auto-columns:60%] md:mx-0 md:grid md:grid-flow-row md:grid-cols-2 md:gap-7 md:overflow-visible md:px-0 md:pb-0"
            aria-label="This week's featured movies"
          >
            <li>
              <PickCard movie={picks.hindi} badge="Hindi Pick" chart="hindi" />
            </li>
            <li>
              <PickCard movie={picks.english} badge="English Pick" chart="english" />
            </li>
          </ul>

          {/* A3 sponsor: follows the picks on mobile, beside them on desktop */}
          <AdSlot slot="A3" page={page} variant="card" tone="dark" className="mx-auto w-full max-w-[420px] md:max-w-[340px] lg:max-w-none" />
        </div>
      </div>
    </section>
  );
}

/**
 * Pick card as a cinema ticket: the still is the top half, then cut-out
 * notches and a dashed tear line, then the stub with title, rating, save and
 * the Top 5 button.
 */
function PickCard({ movie, badge, chart }: { movie: Movie; badge: string; chart: "hindi" | "english" }) {
  const href = `/entertainment/movies/${movie.slug}`;
  return (
    <article className="ticket group flex h-full flex-col">
      <Link
        href={href}
        className="ticket-top relative block aspect-[16/10] overflow-hidden rounded-t-xl bg-night"
        tabIndex={-1}
        aria-hidden
      >
        <Image src={movie.poster.src} alt="" fill sizes="(min-width: 1280px) 440px, (min-width: 768px) 40vw, 86vw" className="img-zoom object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <span className="hero-sweep absolute inset-0" />
        <span className="btn-red-grad absolute top-3 left-3 rounded-md px-3 py-1 text-[13px] font-bold"><T>{badge}</T></span>
      </Link>
      <div className="relative isolate flex flex-1 flex-col px-5 pt-5 pb-5">
        {/* Notched stub background on its own layer, so the save pop-up is never clipped */}
        <span className="ticket-stub absolute inset-0 -z-10 rounded-b-xl" aria-hidden />
        <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-white/20" aria-hidden />
        <h3 className="font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.01em] sm:text-[1.8rem]">
          <Link href={href} className="link-headline">
            {movie.title}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5">
            <Rating value={movie.editorialRating} size="size-[18px]" />
            {movie.editorialRating != null && (
              <span className="rounded-sm bg-white/10 px-1.5 py-0.5 text-[12px] font-bold tabular-nums text-white/90" aria-hidden>
                {movie.editorialRating.toFixed(1)}
              </span>
            )}
          </span>
          <SaveButton kind="watchlist" title={movie.title} tone="dark" className="-mr-1.5" />
        </div>
        <div className="mt-auto pt-4">
          <Link href={`/entertainment#top-5-${chart}`} className="btn btn-red-grad on-dark w-full rounded-full text-[15px]">
            <T>{chart === "hindi" ? "View Hindi Top 5" : "View English Top 5"}</T>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
