import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Movie, WeeklyPicks } from "@/types/content";
import { T } from "@/components/i18n/T";
import { Rating } from "@/components/common/Rating";
import { SaveButton } from "@/components/membership/SaveButton";
import { AdSlot } from "@/components/advertisements/AdSlot";

const glossRed =
  "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_10px_24px_-10px_rgb(215_25_32/0.8)]";

/** Velvet curtain folds framing the section edges (wide screens only). */
function Curtain({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 hidden w-20 bg-[repeating-linear-gradient(90deg,#8f0d14_0_10px,#d0232b_10px_22px,#a3121a_22px_30px,#e0353c_30px_36px,#8f0d14_36px_44px)] opacity-80 2xl:block ${
        side === "left"
          ? "left-0 [mask-image:linear-gradient(90deg,#000_20%,transparent)]"
          : "right-0 [mask-image:linear-gradient(270deg,#000_20%,transparent)]"
      }`}
    />
  );
}

/**
 * "Top Movies This Week" (brief §02) — "Now Showing" redesign (Tailwind only).
 *  - Light cinema lobby (velvet curtain edges on extra-wide screens).
 *  - Left: a lit marquee sign (white letter-board ringed with glowing bulbs)
 *    carrying the heading and the week, with the A3 sponsor beneath it.
 *  - Right: three picks (Punjabi · Hindi · English) as standing posters in a
 *    fan — the outer two angled in 3D, the centre one raised; hover turns a
 *    poster to face you and sweeps a gloss across it. Falls back to two
 *    posters when there is no Punjabi pick.
 *  - Tablet/laptop: sign + A3 side by side above the posters.
 *  - Mobile: sign → swipeable posters → A3.
 */
/** Weekly picks; `punjabi` stays optional here so the banner still renders two posters if a week has none. */
type Picks = Omit<WeeklyPicks, "punjabi"> & { punjabi?: Movie };
type Chart = "punjabi" | "hindi" | "english";
const LABEL: Record<Chart, string> = { punjabi: "Punjabi Pick", hindi: "Hindi Pick", english: "English Pick" };
const CTA: Record<Chart, string> = { punjabi: "View Punjabi Top 5", hindi: "View Hindi Top 5", english: "View English Top 5" };

export function MovieBanner({
  picks,
  page = "home",
  headingLevel = "h2",
}: {
  picks: Picks;
  page?: "home" | "entertainment";
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  const list = (
    [
      ["punjabi", picks.punjabi],
      ["hindi", picks.hindi],
      ["english", picks.english],
    ] as [Chart, Movie | undefined][]
  ).filter((x): x is [Chart, Movie] => !!x[1]);
  const three = list.length === 3;
  return (
    <section aria-labelledby="top-movies" className="relative isolate overflow-hidden bg-gradient-to-b from-white to-[#f4f4f7]">
      <Curtain side="left" />
      <Curtain side="right" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_60%_at_65%_100%,rgb(215_25_32/0.08),transparent_70%),radial-gradient(30%_50%_at_30%_0%,rgb(255_190_110/0.12),transparent_70%)]"
      />

      <div className="container-site py-12 lg:py-14">
        <div data-animate="stagger" className="grid gap-8 md:grid-cols-[minmax(0,1fr)_300px] md:gap-x-8 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-x-12">
          {/* ── Marquee sign ─────────────────────────────────────── */}
          <div className="w-full md:col-start-1 md:row-start-1 md:self-center xl:self-auto">
            <div className="rounded-[26px] bg-ink bg-[radial-gradient(circle,rgb(255_214_150)_2.5px,transparent_3px)] bg-[length:16px_16px] bg-center p-3 shadow-[0_0_0_1px_rgb(0_0_0/0.6),0_0_40px_-6px_rgb(255_180_90/0.55),0_30px_60px_-30px_rgb(20_20_40/0.6)]">
              <div className="relative overflow-hidden rounded-[16px] bg-[#fbfaf7] px-5 py-5 shadow-[inset_0_2px_10px_rgb(0_0_0/0.12)]">
                {/* letter-board tracks */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_33px,rgb(12_12_16/0.06)_33px_35px)]"
                />
                {/* lightbox glow */}
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgb(255_255_255),transparent)]" />
                <p className="relative flex items-center justify-between gap-3 text-[11px] font-extrabold tracking-[0.2em] whitespace-nowrap text-brand uppercase">
                  <span className="flex items-center gap-2">
                    <span className="relative flex size-2" aria-hidden>
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70" />
                      <span className="relative inline-flex size-2 rounded-full bg-brand" />
                    </span>
                    <T>Now Showing</T>
                  </span>
                  <span className="text-ink/40 xl:hidden">
                    <T>Weekly Picks</T>
                  </span>
                </p>
                {headingLevel === "h1" && <span className="sr-only">Dot Punjab Weekly Picks: </span>}
                <Heading
                  id="top-movies"
                  className="relative mt-3 font-display text-[2.6rem] leading-[0.95] font-black tracking-[0.02em] text-ink uppercase xl:text-[2.4rem]"
                >
                  <T
                    en={
                      <>
                        Top Movies
                        <br />
                        <span className="text-brand">This Week</span>
                      </>
                    }
                  >
                    Top Movies This Week
                  </T>
                </Heading>
                <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-dashed border-ink/15 pt-3">
                  <time dateTime={picks.weekStart} className="text-[13px] font-bold text-ink/70">
                    {picks.weekLabel}
                  </time>
                  <span className="font-display text-[13px] font-extrabold tracking-[0.18em] text-ink/35 uppercase">Dot Punjab</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Posters ──────────────────────────────────────────── */}
          <div className="min-w-0 md:col-span-2 md:row-start-2 xl:col-span-1 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:self-center">
            {headingLevel === "h1" && <h2 className="sr-only">This week&apos;s featured movies</h2>}
            <ul
              aria-label="This week's featured movies"
              className={`-mx-4 grid snap-x snap-mandatory auto-cols-[70%] grid-flow-col gap-5 overflow-x-auto px-4 pt-6 pb-4 [scrollbar-width:none] sm:auto-cols-[44%] md:mx-0 md:grid-flow-row md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden ${
                three ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {list.map(([chart, movie], i) => (
                <li key={chart} className="snap-start">
                  <Poster
                    movie={movie}
                    chart={chart}
                    lean={three ? (i === 0 ? "left" : i === 1 ? "center" : "right") : i === 0 ? "left" : "right"}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* ── A3 sponsor: under the sign on desktop, last on mobile ─ */}
          <AdSlot
            slot="A3"
            page={page}
            variant="card"
            className="mx-auto w-full max-w-[420px] md:col-start-2 md:row-start-1 md:max-w-none xl:col-start-1 xl:row-start-2 xl:self-start"
          />
        </div>
      </div>
    </section>
  );
}

/**
 * A pick as a standing poster, angled in 3D towards the centre. Hover turns it
 * to face you, lifts it and sweeps a gloss across. Details sit below on the
 * light floor, unclipped, so the save pop-up is never cut off.
 */
function Poster({ movie, chart, lean }: { movie: Movie; chart: Chart; lean: "left" | "center" | "right" }) {
  const href = `/entertainment/movies/${movie.slug}`;
  const tilt = {
    left: "md:[transform:rotateY(14deg)_rotateZ(-0.5deg)] md:origin-right",
    center: "md:[transform:translateY(-14px)_scale(1.04)]",
    right: "md:[transform:rotateY(-14deg)_rotateZ(0.5deg)] md:origin-left",
  }[lean];
  return (
    <article className="group mx-auto flex h-full w-full max-w-[280px] flex-col [perspective:1400px]">
      <div
        className={`relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${tilt} group-hover:[transform:rotateY(0deg)_translateY(-20px)_scale(1.04)]`}
      >
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          className="relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-ink shadow-[0_30px_50px_-24px_rgb(20_20_40/0.6),0_0_0_5px_rgb(255_255_255),0_0_0_6px_rgb(0_0_0/0.06)]"
        >
          <Image
            src={movie.poster.src}
            alt=""
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 40vw, 72vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
          {/* gloss sweep */}
          <span className="absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgb(255_255_255/0.35)_45%,transparent_55%)] bg-[length:250%_100%] bg-[position:100%_0] transition-[background-position] duration-1000 ease-out group-hover:bg-[position:0%_0]" />
          <span className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white/20 to-transparent" />
          <span className={`absolute top-3.5 left-3.5 inline-flex h-8 items-center rounded-full px-3.5 text-[12.5px] font-extrabold ${glossRed}`}>
            <T>{LABEL[chart]}</T>
          </span>
          {movie.editorialRating != null && (
            <span className="absolute top-3.5 right-3.5 inline-flex h-8 items-center gap-1 rounded-full bg-white/90 px-3 text-[13px] font-extrabold text-ink tabular-nums shadow-[0_6px_14px_-8px_rgb(0_0_0/0.5)]">
              <span className="text-[#f5a623]">★</span>
              {movie.editorialRating.toFixed(1)}
            </span>
          )}
        </Link>
      </div>

      {/* floor shadow */}
      <span
        aria-hidden
        className="mx-auto -mt-1 h-5 w-4/5 rounded-[50%] bg-ink/25 blur-xl transition-[width,opacity] duration-700 group-hover:w-3/5 group-hover:opacity-60"
      />

      {/* details */}
      <div className="mt-2 flex flex-1 flex-col items-center text-center">
        <h3 className="flex min-h-[2.5em] items-center justify-center font-display text-[1.45rem] leading-tight font-black tracking-[-0.005em] text-ink uppercase sm:text-[1.6rem]">
          <Link
            href={href}
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_3px] bg-[position:50%_100%] bg-no-repeat transition-[background-size] duration-500 hover:bg-[length:100%_3px]"
          >
            {movie.title}
          </Link>
        </h3>
        <div className="mt-1 mb-4 flex items-center gap-3">
          <Rating value={movie.editorialRating} size="size-[17px]" />
          <SaveButton kind="watchlist" title={movie.title} />
        </div>
        <Link
          href={`/entertainment#top-5-${chart}`}
          className={`group/cta relative mt-auto inline-flex h-11 items-center gap-2 overflow-hidden rounded-full pr-1.5 pl-5 text-[14px] font-extrabold ${glossRed}`}
        >
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
          <span className="relative">
            <T>{CTA[chart]}</T>
          </span>
          <span className="relative grid size-8 place-items-center rounded-full bg-white/20" aria-hidden>
            <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </article>
  );
}