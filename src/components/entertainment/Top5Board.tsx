"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Headphones } from "lucide-react";
import type { ChartLanguage, Movie, Song } from "@/types/content";
import { SaveButton } from "@/components/membership/SaveButton";
import { T } from "@/components/i18n/T";
import { formatDuration } from "@/lib/format";

type Charts = Record<
  ChartLanguage,
  { movies: { rank: number; item: Movie }[]; songs: { rank: number; item: Song }[] }
>;

const LANGS: { key: ChartLanguage; label: string; native: string }[] = [
  { key: "punjabi", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { key: "hindi", label: "Hindi", native: "हिंदी" },
  { key: "english", label: "English", native: "English" },
];

/**
 * Entertainment Top 5: three columns on desktop, language tabs on mobile.
 * Each language has its own Movies | Songs toggle (6 lists, 30 entries).
 */
export function Top5Board({ charts }: { charts: Charts }) {
  const [lang, setLang] = useState<ChartLanguage>("punjabi");
  const id = useId();

  return (
    <div>
      {/* Mobile / tablet language tabs */}
      <div role="tablist" aria-label="Chart language" className="mb-4 grid grid-cols-3 gap-1 rounded-sm border border-line bg-white p-1 lg:hidden">
        {LANGS.map((l) => {
          const selected = lang === l.key;
          return (
            <button
              key={l.key}
              role="tab"
              type="button"
              id={`${id}-tab-${l.key}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${l.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setLang(l.key)}
              onKeyDown={(e) => {
                const i = LANGS.findIndex((x) => x.key === lang);
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  const next = LANGS[(i + (e.key === "ArrowRight" ? 1 : LANGS.length - 1)) % LANGS.length];
                  setLang(next.key);
                  document.getElementById(`${id}-tab-${next.key}`)?.focus();
                }
              }}
              className={`min-h-11 rounded-xs text-sm font-bold transition-colors ${
                selected ? "bg-brand text-white" : "text-graphite hover:bg-mist"
              }`}
            >
              <T>{l.label}</T>
            </button>
          );
        })}
      </div>

      <div data-animate="stagger" className="grid gap-6 lg:grid-cols-3 lg:gap-5">
        {LANGS.map((l) => (
          <div
            key={l.key}
            id={`${id}-panel-${l.key}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${l.key}`}
            className={lang === l.key ? "block" : "hidden lg:block"}
          >
            <ChartColumn label={l.label} chart={charts[l.key]} />
          </div>
        ))}
      </div>
    </div>
  );
}

type Row = { rank: number; title: string; sub: string; href: string; img: string; action: React.ReactNode };

function toRows(chart: Charts[ChartLanguage], kind: "movies" | "songs"): Row[] {
  if (kind === "movies") {
    return chart.movies.map(({ rank, item }) => ({
      rank,
      title: item.title,
      sub: "Movie",
      href: `/entertainment/movies/${item.slug}`,
      img: item.poster.src,
      action: <SaveButton kind="watchlist" title={item.title} />,
    }));
  }
  return chart.songs.map(({ rank, item }) => ({
    rank,
    title: item.title,
    sub: `${item.artist} · ${formatDuration(item.durationSeconds)}`,
    href: `/entertainment/songs/${item.slug}`,
    img: item.artwork.src,
    action: item.listenUrl ? (
      <a
        href={item.listenUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="icon-btn size-9 text-muted hover:bg-mist hover:text-brand"
        aria-label={`Listen to ${item.title} by ${item.artist} (opens in a new tab)`}
      >
        <Headphones className="size-[18px]" aria-hidden />
      </a>
    ) : null,
  }));
}

/**
 * One language chart as a "podium": black header with the Movies | Songs
 * switch, the #1 entry as a large picture with a big rank numeral, then
 * ranks 2–5 as slim rows with outlined numerals.
 */
function ChartColumn({ label, chart }: { label: string; chart: Charts[ChartLanguage] }) {
  const [kind, setKind] = useState<"movies" | "songs">("movies");
  const [first, ...rest] = toRows(chart, kind);
  return (
    <section
      aria-label={`${label} Top 5`}
      className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05),0_18px_40px_-24px_rgb(0_0_0/0.4)] ring-1 ring-black/[0.06]"
    >
      <header className="on-dark relative flex items-center justify-between gap-3 overflow-hidden bg-ink py-3 pr-3 pl-5 text-white">
        <span aria-hidden className="absolute inset-y-0 -left-3 w-8 -skew-x-[18deg] bg-gradient-to-b from-brand-bright to-brand-deep" />
        <h3 className="font-display relative pl-4 text-[1.5rem] leading-tight font-extrabold"><T>{label}</T></h3>
        <div className="flex rounded-full bg-white/10 p-1" role="group" aria-label={`${label}: movies or songs`}>
          {(["movies", "songs"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`min-h-8 rounded-full px-3.5 text-[13px] font-bold transition-colors ${
                kind === k ? "bg-brand text-white shadow" : "text-white/75 hover:text-white"
              }`}
            >
              <T>{k === "movies" ? "Movies" : "Songs"}</T>
            </button>
          ))}
        </div>
      </header>

      {first && (
        <div className="group relative">
          <Link href={first.href} className="relative block aspect-[16/9] overflow-hidden bg-night">
            <Image src={first.img} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className="img-zoom object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden />
            <span className="rank-hero font-display absolute top-1 left-3 text-[5.5rem] leading-none font-black" aria-hidden>
              1
            </span>
            <span className="sr-only">Rank 1: </span>
            <span className="absolute inset-x-0 bottom-0 p-4 pr-14">
              <span className="font-display block truncate text-[1.45rem] leading-tight font-extrabold text-white">{first.title}</span>
              <span className="block truncate text-[12.5px] font-medium text-white/80"><T>{first.sub}</T></span>
            </span>
          </Link>
          {first.action && (
            <span className="absolute right-2.5 bottom-3 rounded-full bg-white/90 shadow-md">{first.action}</span>
          )}
        </div>
      )}

      <ol className="flex-1 divide-y divide-line px-4">
        {rest.map((r) => (
          <li key={r.href} className="group flex items-center gap-3 py-2.5">
            <span className="rank-outline font-display w-7 shrink-0 text-center text-[1.75rem] leading-none font-black" aria-hidden>
              {r.rank}
            </span>
            <Link href={r.href} className="flex min-w-0 flex-1 items-center gap-3">
              <span className="sr-only">Rank {r.rank}: </span>
              <span className="relative h-[44px] w-[70px] shrink-0 overflow-hidden rounded-md bg-mist">
                <Image src={r.img} alt="" fill sizes="70px" className="img-zoom object-cover" />
              </span>
              <span className="min-w-0">
                <span className="headline link-headline block truncate text-[0.98rem]">{r.title}</span>
                <span className="block truncate text-xs text-muted"><T>{r.sub}</T></span>
              </span>
            </Link>
            {r.action}
          </li>
        ))}
      </ol>
    </section>
  );
}
