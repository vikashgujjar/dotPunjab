import Image from "next/image";
import Link from "next/link";
import { Headphones, Play, Trophy } from "lucide-react";
import type { ChartLanguage, Movie, MusicRelease, Song } from "@/types/content";
import { SaveButton } from "@/components/membership/SaveButton";
import { T } from "@/components/i18n/T";
import { formatDate, formatDuration } from "@/lib/format";
import { glossRed, glossSweep, photoChip, sweep, zoom } from "@/components/homepage/gloss";
import { Top5Rail } from "./Top5Rail";

export type Charts = Record<
  ChartLanguage,
  { movies: { rank: number; item: Movie }[]; songs: { rank: number; item: Song }[] }
>;

const LANGS: { key: ChartLanguage; label: string }[] = [
  { key: "punjabi", label: "Punjabi" },
  { key: "hindi", label: "Hindi" },
  { key: "english", label: "English" },
];

type Entry = {
  id: number;
  title: string;
  sub: string;
  img: string;
  /** Page on this site; a release has none and its title opens the video. */
  href?: string;
  /** Trailer, song or music video on another site. */
  media?: { href: string; label: string; aria: string; listen?: boolean };
  rating?: number;
  savable?: boolean;
};
type ChartCard = { key: string; title: string; ranked: boolean; entries: Entry[] };

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

const movieEntry = (m: Movie): Entry => ({
  id: m.id,
  title: m.title,
  sub: m.genres.join(", "),
  img: m.poster.src,
  href: `/entertainment/movies/${m.slug}`,
  media: m.watchUrl
    ? { href: m.watchUrl, label: "Watch now", aria: `Watch ${m.title} (opens in a new tab)` }
    : m.trailerUrl
      ? { href: m.trailerUrl, label: "Watch trailer", aria: `Watch trailer: ${m.title} (opens in a new tab)` }
      : undefined,
  rating: m.editorialRating,
  savable: true,
});

const songEntry = (s: Song): Entry => ({
  id: s.id,
  title: s.title,
  sub: `${s.artist} · ${formatDuration(s.durationSeconds)}`,
  img: s.artwork.src,
  href: `/entertainment/songs/${s.slug}`,
  media: s.listenUrl
    ? { href: s.listenUrl, label: "Listen", aria: `Listen to ${s.title} by ${s.artist} (opens in a new tab)`, listen: true }
    : undefined,
});

const releaseEntry = (r: MusicRelease): Entry => ({
  id: r.id,
  title: r.title,
  sub: `${r.artist} · ${formatDate(r.releasedAt)}`,
  img: r.artwork.src,
  media: { href: r.videoUrl, label: "Watch on YouTube", aria: `Watch on YouTube: ${r.title} by ${r.artist} (opens in a new tab)` },
});

/**
 * Entertainment Top 5 (client correction 10): three cinema charts, three music
 * charts and the five newest Punjabi songs, side by side in one scrolling row.
 * It reads the same charts and releases as "Top Movies This Week" (correction
 * 03), so the two sections can never show different rankings.
 */
export function Top5Charts({ charts, releases }: { charts: Charts; releases: MusicRelease[] }) {
  const cinema = LANGS.map(
    ({ key, label }): ChartCard => ({
      key: `${key}-movies`,
      title: `${label} Cinema`,
      ranked: true,
      entries: charts[key].movies.map((e) => movieEntry(e.item)),
    }),
  ).filter((c) => c.entries.length);
  const music = LANGS.map(
    ({ key, label }): ChartCard => ({
      key: `${key}-songs`,
      title: `${label} Music`,
      ranked: true,
      entries: charts[key].songs.map((e) => songEntry(e.item)),
    }),
  ).filter((c) => c.entries.length);
  const fresh: ChartCard[] = releases.length
    ? [{ key: "punjabi-releases", title: "Latest 5 Punjabi Song Releases", ranked: false, entries: releases.map(releaseEntry) }]
    : [];
  const groups = [
    { label: "Cinema", index: 0, size: cinema.length },
    { label: "Music", index: cinema.length, size: music.length },
    { label: "New releases", index: cinema.length + music.length, size: fresh.length },
  ].filter((g) => g.size);

  return (
    <Top5Rail groups={groups}>
      {[...cinema, ...music, ...fresh].map((c) => (
        <li key={c.key} className="min-w-0">
          <Card chart={c} />
        </li>
      ))}
    </Top5Rail>
  );
}

/**
 * One chart: dark header with a slanted red stripe, the first entry as a large
 * photo with a red "No. 1" chip (or "New"), then the other four as rows. The card does
 * not clip its content, because the Save pop-up opens over it.
 */
function Card({ chart }: { chart: ChartCard }) {
  const [first, ...rest] = chart.entries;
  return (
    <article
      data-chart={chart.key}
      aria-label={chart.title}
      className="flex h-full flex-col rounded-[26px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_20px_30px_-22px_rgb(20_20_40/0.5)] ring-1 ring-black/[0.06]"
    >
      <header className="on-dark relative flex h-[60px] shrink-0 items-center overflow-hidden rounded-t-[26px] bg-ink pr-4 pl-11 text-white">
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_160%_at_100%_0%,rgb(70_90_255/0.2),transparent_70%)]" />
        <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
        <span aria-hidden className="absolute inset-y-0 -left-3 w-10 -skew-x-[18deg] bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_18px_rgb(215_25_32/0.6)]" />
        <h3
          className={`relative font-display leading-none font-extrabold tracking-[-0.01em] ${chart.title.length > 20 ? "text-[1.15rem] sm:text-[1.25rem]" : "text-[1.55rem]"}`}
        >
          <T>{chart.title}</T>
        </h3>
      </header>

      {/* First entry */}
      <div className="group relative">
        <EntryLink entry={first} className="relative block aspect-[16/10] overflow-hidden bg-night">
          <Image src={first.img} alt="" fill sizes="(min-width: 640px) 400px, 84vw" className={`object-cover ${zoom}`} />
          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden />
          <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/15 to-transparent" aria-hidden />
          <span className={glossSweep} aria-hidden />
          <span className={`absolute top-3.5 left-3.5 inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[14px] leading-none font-extrabold ${glossRed}`}>
            {chart.ranked ? (
              <>
                <Trophy className="size-4" aria-hidden />
                <span>
                  <T>No.</T> 1
                </span>
              </>
            ) : (
              <T>New</T>
            )}
          </span>
          {first.rating != null && (
            <span className={`absolute top-4 right-3.5 ${photoChip} !h-8 !text-[12.5px] !tracking-normal tabular-nums`}>
              <span aria-hidden className="text-[#f5a623]">★</span>
              <span className="sr-only">Dot Punjab rating </span>
              {first.rating.toFixed(1)}
            </span>
          )}
          <span className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 ${first.savable ? "!pr-16" : ""}`}>
            <span className="line-clamp-2 font-display text-[1.45rem] leading-tight font-extrabold text-white drop-shadow">
              <span className={sweep}>{first.title}</span>
            </span>
            <span className="block truncate text-[13px] font-semibold text-white/85">{first.sub}</span>
          </span>
        </EntryLink>
        {first.savable && <SaveButton kind="watchlist" title={first.title} className="!absolute right-3.5 bottom-4" popupClassName="max-[359px]:!top-full max-[359px]:!bottom-auto max-[359px]:mt-3 max-[359px]:!w-60" />}
      </div>

      {/* Links for the first entry */}
      <div className="flex gap-2 px-4 pt-4 pb-2">
        {first.media && (
          <a
            href={first.media.href}
            {...newTab}
            aria-label={first.media.aria}
            className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full px-3 text-[13.5px] font-extrabold whitespace-nowrap ${glossRed}`}
          >
            <MediaIcon entry={first} className="size-4" />
            <T>{first.media.label}</T>
          </a>
        )}
        {first.href && (
          <Link
            href={first.href}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full px-3 text-[13.5px] font-extrabold whitespace-nowrap text-ink ring-1 ring-black/10 transition hover:bg-ink hover:text-white"
          >
            <T>{first.savable ? "Review" : "Song details"}</T>
            <span className="sr-only">: {first.title}</span>
          </Link>
        )}
      </div>

      {/* Entries 2 to 5 */}
      <ol start={2} className="flex-1 divide-y divide-ink/[0.07] px-4 pb-2">
        {rest.map((e, i) => (
          <li key={e.id} className="group flex min-h-[68px] items-center gap-2.5 py-2.5">
            {chart.ranked && (
              <span
                className="grid size-8 shrink-0 place-items-center rounded-xl bg-ink/5 font-display text-[13px] font-extrabold text-ink transition-colors group-hover:bg-brand group-hover:text-white"
                aria-hidden
              >
                {String(i + 2).padStart(2, "0")}
              </span>
            )}
            <EntryLink entry={e} className="flex min-w-0 flex-1 items-center gap-2.5">
              {chart.ranked && <span className="sr-only">Rank {i + 2}: </span>}
              <span className="relative h-[46px] w-[58px] shrink-0 overflow-hidden rounded-xl bg-mist shadow-[0_0_0_2px_#fff,0_8px_16px_-10px_rgb(20_20_40/0.6)] sm:w-[68px]">
                <Image src={e.img} alt="" fill sizes="68px" className={`object-cover ${zoom}`} />
              </span>
              <span className="min-w-0">
                <span className="line-clamp-2 text-[0.98rem] leading-snug font-bold tracking-[-0.01em] text-ink">
                  <span className={sweep}>{e.title}</span>
                </span>
                <span className="block truncate text-xs text-muted">{e.sub}</span>
              </span>
            </EntryLink>
            {e.media && (
              <a
                href={e.media.href}
                {...newTab}
                aria-label={e.media.aria}
                // Very narrow phones: the title keeps its room; a movie's trailer is also on its page.
                className={`grid size-9 shrink-0 place-items-center rounded-full text-ink/65 ring-1 ring-black/[0.08] transition hover:bg-brand hover:text-white ${e.savable ? "max-[359px]:hidden" : ""}`}
              >
                <MediaIcon entry={e} className="size-[17px]" />
              </a>
            )}
            {e.savable && <SaveButton kind="watchlist" title={e.title} popupClassName="max-[359px]:!w-60" />}
          </li>
        ))}
      </ol>
    </article>
  );
}

function MediaIcon({ entry, className }: { entry: Entry; className: string }) {
  return entry.media?.listen ? <Headphones className={className} aria-hidden /> : <Play className={`${className} fill-current`} aria-hidden />;
}

/** The entry's own page, or its video in a new tab when it has no page here. */
function EntryLink({ entry, className, children }: { entry: Entry; className: string; children: React.ReactNode }) {
  if (entry.href) {
    return (
      <Link href={entry.href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={entry.media?.href} {...newTab} className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
