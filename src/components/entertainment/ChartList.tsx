import Image from "next/image";
import Link from "next/link";
import { Headphones } from "lucide-react";
import type { Movie, Song } from "@/types/content";
import { SaveButton } from "@/components/membership/SaveButton";
import { formatDuration } from "@/lib/format";

type Entry<T> = { rank: number; item: T };
type RowVariant = "default" | "chart";

export function RankBadge({ rank, size = "md" }: { rank: number; size?: "md" | "lg" }) {
  return (
    <span
      className={`btn-red-grad font-display grid shrink-0 place-items-center rounded-[5px] font-black ${
        size === "lg" ? "size-10 text-xl" : "size-7 text-[15px]"
      }`}
      aria-label={`Rank ${rank}`}
    >
      {rank}
    </span>
  );
}

/** Large outlined numeral used by the homepage chart (#1 is solid red). */
function RankNumeral({ rank }: { rank: number }) {
  return (
    <span className="flex w-9 shrink-0 justify-center">
      <span className="rank-numeral text-[2.6rem]" data-top={rank === 1} aria-hidden>
        {rank}
      </span>
      <span className="sr-only">Rank {rank}</span>
    </span>
  );
}

function rowClass(variant: RowVariant, rank: number) {
  if (variant !== "chart") return "group flex items-center gap-3 py-2.5";
  return `group flex items-center gap-3 py-3 ${rank === 1 ? "-mx-3 rounded-card bg-brand-tint px-3" : ""}`;
}

export function MovieRows({
  entries,
  compact = false,
  wide = false,
  variant = "default",
}: {
  entries: Entry<Movie>[];
  compact?: boolean;
  /** Landscape stills and a short "Movie" line (homepage Top 5, client design). */
  wide?: boolean;
  variant?: RowVariant;
}) {
  return (
    <ol className={variant === "chart" ? "divide-y divide-line/70" : "divide-y divide-line"}>
      {entries.map(({ rank, item }) => {
        const top = variant === "chart" && rank === 1;
        return (
          <li key={item.id} className={rowClass(variant, rank)}>
            {variant === "chart" ? <RankNumeral rank={rank} /> : <RankBadge rank={rank} />}
            <Link href={`/entertainment/movies/${item.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
              <span
                className={`relative shrink-0 overflow-hidden bg-mist shadow-sm ${
                  wide ? "h-[50px] w-[80px] rounded-md" : top ? "h-[84px] w-[56px] rounded-sm" : "h-[60px] w-[42px] rounded-sm"
                }`}
              >
                <Image src={wide ? item.poster.src : (item.poster.portraitSrc ?? item.poster.src)} alt="" fill sizes={wide ? "80px" : "56px"} className="img-zoom object-cover" />
              </span>
              <span className="min-w-0">
                <span className={`headline link-headline block truncate ${top ? "text-[1.15rem]" : "text-[1rem]"}`}>{item.title}</span>
                <span className="block truncate text-xs text-muted">
                  {wide ? "Movie" : `Movie · ${item.genres[0]}${compact ? "" : ` · ${item.year}`}`}
                </span>
              </span>
            </Link>
            <SaveButton kind="watchlist" title={item.title} />
          </li>
        );
      })}
    </ol>
  );
}

export function SongRows({ entries, variant = "default" }: { entries: Entry<Song>[]; variant?: RowVariant }) {
  return (
    <ol className={variant === "chart" ? "divide-y divide-line/70" : "divide-y divide-line"}>
      {entries.map(({ rank, item }) => {
        const top = variant === "chart" && rank === 1;
        return (
          <li key={item.id} className={rowClass(variant, rank)}>
            {variant === "chart" ? <RankNumeral rank={rank} /> : <RankBadge rank={rank} />}
            <Link href={`/entertainment/songs/${item.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
              <span className={`relative shrink-0 overflow-hidden rounded-sm bg-mist shadow-sm ${top ? "size-[64px]" : "size-[48px]"}`}>
                <Image src={item.artwork.src} alt="" fill sizes="64px" className="img-zoom object-cover" />
              </span>
              <span className="min-w-0">
                <span className={`headline link-headline block truncate ${top ? "text-[1.15rem]" : "text-[1rem]"}`}>{item.title}</span>
                <span className="block truncate text-xs text-muted">
                  {item.artist} · {formatDuration(item.durationSeconds)}
                </span>
              </span>
            </Link>
            {item.listenUrl && (
              <a
                href={item.listenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn size-9 text-muted hover:bg-mist hover:text-brand"
                aria-label={`Listen to ${item.title} by ${item.artist} (opens in a new tab)`}
              >
                <Headphones className="size-[18px]" aria-hidden />
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}
