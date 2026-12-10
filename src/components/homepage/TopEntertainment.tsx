import type { ChartLanguage, Movie, MusicRelease, Song } from "@/types/content";
import { T } from "@/components/i18n/T";
import { AdCreative } from "@/components/advertisements/AdSlot";
import { getAd } from "@/services/content";
import { EntertainmentRail, type RailColumn } from "./EntertainmentRail";

type Charts = Record<ChartLanguage, { movies: { rank: number; item: Movie }[]; songs: { rank: number; item: Song }[] }>;

const LANGS: { key: ChartLanguage; label: string }[] = [
  { key: "punjabi", label: "Punjabi" },
  { key: "hindi", label: "Hindi" },
  { key: "english", label: "English" },
];

/** The seven columns: three cinema charts, three music charts, then the newest Punjabi releases. */
function toColumns(charts: Charts, releases: MusicRelease[]): RailColumn[] {
  const image = (p: { src: string; portraitSrc?: string }) => p.portraitSrc ?? p.src;
  const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
  return [
    ...LANGS.map(
      ({ key, label }): RailColumn => ({
        key: `${key}-cinema`,
        title: `${label} Cinema`,
        cta: { href: `/entertainment#top-5-${key}`, label: `View ${label} Top 5` },
        entries: charts[key].movies.map(({ rank, item }) => ({
          kind: "movie",
          id: item.id,
          rank,
          title: item.title,
          image: image(item.poster),
          href: `/entertainment/movies/${item.slug}`,
          rating: item.editorialRating,
        })),
      }),
    ),
    ...LANGS.map(
      ({ key, label }): RailColumn => ({
        key: `${key}-music`,
        title: `${label} Music`,
        cta: { href: `/entertainment#top-5-${key}`, label: `View ${label} Top 5` },
        entries: charts[key].songs.map(({ rank, item }) => ({
          kind: "song",
          id: item.id,
          rank,
          title: item.title,
          image: image(item.artwork),
          href: `/entertainment/songs/${item.slug}`,
          artist: item.artist,
          listenUrl: item.listenUrl,
        })),
      }),
    ),
    {
      key: "punjabi-releases",
      title: "Latest Punjabi Music Releases This Week",
      entries: releases.map((r) => ({
        kind: "release",
        id: r.id,
        title: r.title,
        image: image(r.artwork),
        href: r.videoUrl,
        artist: r.artist,
        released: day.format(new Date(r.releasedAt)),
      })),
    },
  ].filter((c) => c.entries.length > 0) as RailColumn[];
}

/**
 * DOT Punjab's Top Movies This Week (client correction 03), homepage only.
 *  - Left column, split 50:50: the lit marquee title above, the A3 banner below.
 *    The banner is booked on its own; with no booking only the title shows.
 *  - Right: seven equal, horizontally scrollable columns that rotate by themselves.
 *  - Tablet: title and banner side by side above the columns.
 *  - Phone: title, columns, banner.
 */
export async function TopEntertainment({ charts, releases }: { charts: Charts; releases: MusicRelease[] }) {
  const ad = await getAd("A3", "home");
  return (
    <section aria-labelledby="top-movies" className="relative isolate overflow-hidden bg-gradient-to-b from-white to-[#f4f4f7]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_60%_at_65%_100%,rgb(215_25_32/0.08),transparent_70%),radial-gradient(30%_50%_at_30%_0%,rgb(255_190_110/0.14),transparent_70%)]"
      />
      <div className="container-site py-12 lg:py-14">
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-[290px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)_auto] xl:grid-cols-[310px_minmax(0,1fr)]">
          <div className={`lg:col-span-1 lg:col-start-1 lg:row-start-1 ${ad ? "" : "md:col-span-2 lg:row-span-2 lg:self-center"}`}>
            <Marquee />
          </div>

          <EntertainmentRail
            columns={toColumns(charts, releases)}
            railClass="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            controlsClass="md:col-span-2 md:row-start-3 lg:col-span-1 lg:col-start-2"
          />

          {ad && (
            <AdCreative
              ad={ad}
              variant="fill"
              className="min-w-0 md:col-start-2 md:row-start-1 lg:col-start-1 lg:row-start-2"
            />
          )}
        </div>
      </div>
    </section>
  );
}

/** Lit marquee sign: a white letter-board ringed with glowing bulbs. */
function Marquee() {
  return (
    <div className="h-full rounded-[26px] bg-ink bg-[radial-gradient(circle,rgb(255_214_150)_2.5px,transparent_3px)] bg-[length:16px_16px] bg-center p-3 shadow-[0_0_0_1px_rgb(0_0_0/0.6),0_0_40px_-6px_rgb(255_180_90/0.55),0_30px_60px_-30px_rgb(20_20_40/0.6)]">
      <div className="relative flex h-full min-h-[210px] flex-col justify-center overflow-hidden rounded-[16px] bg-[#fbfaf7] px-5 py-5 shadow-[inset_0_2px_10px_rgb(0_0_0/0.12)]">
        {/* letter-board tracks and lightbox glow */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_33px,rgb(12_12_16/0.06)_33px_35px)]"
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgb(255_255_255),transparent)]" />
        <p className="relative flex items-center gap-2 text-[11px] font-extrabold tracking-[0.2em] whitespace-nowrap text-brand uppercase">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          <T>Now Showing</T>
        </p>
        <h2
          id="top-movies"
          className="relative mt-3 font-display text-[2.3rem] leading-[0.98] font-black tracking-[0.01em] text-ink uppercase lg:text-[2.15rem] xl:text-[2.35rem]"
        >
          <T
            en={
              <>
                <span className="block text-[0.62em] leading-[1.25] tracking-[0.03em]">DOT Punjab&rsquo;s</span>
                Top Movies <span className="block text-brand">This Week</span>
              </>
            }
          >
            DOT Punjab’s Top Movies This Week
          </T>
        </h2>
      </div>
    </div>
  );
}
