"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Headphones } from "lucide-react";
import type { ChartLanguage, Movie, Song } from "@/types/content";
import { SaveButton } from "@/components/membership/SaveButton";
import { T } from "@/components/i18n/T";
import { formatDuration } from "@/lib/format";
import { glossRed, glossSweep, sweep, zoom } from "@/components/homepage/gloss";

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
      <div role="tablist" aria-label="Chart language" className="mx-auto mb-5 grid max-w-md grid-cols-3 gap-1 rounded-full bg-white p-1.5 shadow-[inset_0_-2px_0_rgb(0_0_0/0.03),0_10px_24px_-14px_rgb(20_20_40/0.4)] ring-1 ring-black/[0.07] lg:hidden">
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
              className={`min-h-10 rounded-full text-sm font-extrabold transition ${
                selected ? glossRed : "text-ink/75 hover:bg-ink/5 hover:text-ink"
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
        className="icon-btn size-9 text-muted ring-1 ring-black/[0.07] hover:bg-brand hover:text-white"
        aria-label={`Listen to ${item.title} by ${item.artist} (opens in a new tab)`}
      >
        <Headphones className="size-[18px]" aria-hidden />
      </a>
    ) : null,
  }));
}

/**
 * One language chart as a glossy card (same build as the Punjab / India /
 * World cards): dark header with a slanted red stripe and the Movies | Songs
 * switch, the #1 entry as a large photo with a glossy rank chip, then ranks
 * 2–5 as rows with rank chips that light up red on hover.
 */
function ChartColumn({ label, chart }: { label: string; chart: Charts[ChartLanguage] }) {
  const [kind, setKind] = useState<"movies" | "songs">("movies");
  const [first, ...rest] = toRows(chart, kind);
  return (
    <section
      aria-label={`${label} Top 5`}
      className="flex h-full flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-28px_rgb(20_20_40/0.4)] ring-1 ring-black/[0.06] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_32px_56px_-28px_rgb(20_20_40/0.45)]"
    >
      <header className="on-dark relative flex items-center justify-between gap-3 overflow-hidden bg-ink px-5 py-3.5 text-white">
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_160%_at_100%_0%,rgb(70_90_255/0.2),transparent_70%)]" />
        <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
        <span aria-hidden className="absolute inset-y-0 -left-3 w-10 -skew-x-[18deg] bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_18px_rgb(215_25_32/0.6)]" />
        <h3 className="relative pl-6 font-display text-[1.55rem] leading-none font-extrabold tracking-[-0.01em]"><T>{label}</T></h3>
        <div className="relative flex rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur-md" role="group" aria-label={`${label}: movies or songs`}>
          {(["movies", "songs"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`min-h-8 rounded-full px-3.5 text-[13px] font-bold transition ${
                kind === k ? glossRed : "text-white/80 hover:text-white"
              }`}
            >
              <T>{k === "movies" ? "Movies" : "Songs"}</T>
            </button>
          ))}
        </div>
      </header>

      {first && (
        <div className="group relative">
          <Link href={first.href} className="relative block aspect-[16/10] overflow-hidden bg-night">
            <Image src={first.img} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className={`object-cover ${zoom}`} />
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden />
            <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/15 to-transparent" aria-hidden />
            <span className={glossSweep} aria-hidden />
            <span
              className={`absolute top-3.5 left-3.5 grid h-9 min-w-11 place-items-center rounded-full px-3 font-display text-[15px] leading-none font-extrabold ${glossRed}`}
              aria-hidden
            >
              01
            </span>
            <span className="sr-only">Rank 1: </span>
            <span className="absolute inset-x-0 bottom-0 p-4 pr-16 sm:p-5 sm:pr-16">
              <span className="block truncate font-display text-[1.45rem] leading-tight font-extrabold text-white drop-shadow">
                <span className={sweep}>{first.title}</span>
              </span>
              <span className="block truncate text-[12.5px] font-semibold text-white/85"><T>{first.sub}</T></span>
            </span>
          </Link>
          {first.action && (
            <span className="absolute right-3 bottom-4 rounded-full bg-white shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)]">{first.action}</span>
          )}
        </div>
      )}

      <ol className="flex-1 divide-y divide-ink/[0.07] px-4 py-1">
        {rest.map((r) => (
          <li key={r.href} className="group flex items-center gap-3 py-2.5">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-xl bg-ink/5 font-display text-[13px] font-extrabold text-ink transition-colors group-hover:bg-brand group-hover:text-white"
              aria-hidden
            >
              {String(r.rank).padStart(2, "0")}
            </span>
            <Link href={r.href} className="flex min-w-0 flex-1 items-center gap-3">
              <span className="sr-only">Rank {r.rank}: </span>
              <span className="relative h-[46px] w-[68px] shrink-0 overflow-hidden rounded-xl bg-mist shadow-[0_0_0_2px_#fff,0_8px_16px_-10px_rgb(20_20_40/0.6)]">
                <Image src={r.img} alt="" fill sizes="68px" className={`object-cover ${zoom}`} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[0.98rem] leading-snug font-bold tracking-[-0.01em] text-ink">
                  <span className={sweep}>{r.title}</span>
                </span>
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
