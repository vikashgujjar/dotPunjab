import Image from "next/image";
import Link from "next/link";
import { Clapperboard, Headphones, MonitorPlay, Ticket } from "lucide-react";
import type { Movie, Song } from "@/types/content";
import { Rating } from "@/components/common/Rating";
import { SaveButton } from "@/components/membership/SaveButton";
import { formatDuration, formatRuntime } from "@/lib/format";
import { RankBadge } from "./ChartList";

/** Full movie card (brief §03): poster, title, recommendation, trailer, legal viewing link. */
export function MovieCardFull({ movie, rank }: { movie: Movie; rank: number }) {
  const href = `/entertainment/movies/${movie.slug}`;
  return (
    <article className="group grid grid-cols-[112px_1fr] gap-4 rounded-xs border border-line bg-white p-3 transition-shadow hover:shadow-lg hover:shadow-black/5 sm:grid-cols-[128px_1fr]">
      <Link href={href} className="relative block aspect-[2/3] overflow-hidden rounded-xs bg-mist" tabIndex={-1} aria-hidden>
        <Image
          src={movie.poster.portraitSrc ?? movie.poster.src}
          alt=""
          fill
          sizes="128px"
          className="img-zoom object-cover"
        />
        <span className="absolute top-1.5 left-1.5">
          <RankBadge rank={rank} />
        </span>
      </Link>
      <div className="flex min-w-0 flex-col">
        <p className="text-[11.5px] font-semibold text-muted">
          {movie.genres.join(" · ")} · {formatRuntime(movie.runtimeMinutes)}
        </p>
        <h3 className="headline mt-0.5 text-[1.2rem]">
          <Link href={href} className="link-headline">
            <span className="sr-only">Number {rank}: </span>
            {movie.title}
          </Link>
        </h3>
        <Rating value={movie.editorialRating} size="size-3.5" className="mt-1" />
        <p className="mt-2 line-clamp-3 text-[13.5px] leading-snug text-graphite">{movie.recommendation}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
          {movie.trailerUrl && (
            <a
              href={movie.trailerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-xs bg-ink px-2.5 text-xs font-bold text-white hover:bg-brand"
            >
              <Clapperboard className="size-3.5" aria-hidden />
              Trailer
            </a>
          )}
          <WatchInfo movie={movie} />
          <SaveButton kind="watchlist" title={movie.title} className="ml-auto" />
        </div>
      </div>
    </article>
  );
}

export function WatchInfo({ movie, large = false }: { movie: Movie; large?: boolean }) {
  const Icon = movie.watchProvider === "In cinemas" ? Ticket : MonitorPlay;
  const cls = large
    ? "btn btn-outline"
    : "inline-flex h-8 items-center gap-1.5 rounded-xs border border-line px-2.5 text-xs font-bold text-graphite";
  if (movie.watchUrl) {
    return (
      <a href={movie.watchUrl} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-ink`}>
        <Icon className={large ? "size-4" : "size-3.5"} aria-hidden />
        Watch: {movie.watchProvider}
      </a>
    );
  }
  return (
    <span className={cls} title="Where to watch">
      <Icon className={large ? "size-4" : "size-3.5"} aria-hidden />
      {movie.watchProvider}
    </span>
  );
}

/** Full song card (brief §03): title, artist, artwork, official listening link. */
export function SongCardFull({ song, rank }: { song: Song; rank: number }) {
  const href = `/entertainment/songs/${song.slug}`;
  return (
    <article className="group flex items-center gap-3.5 rounded-xs border border-line bg-white p-3 transition-shadow hover:shadow-lg hover:shadow-black/5">
      <RankBadge rank={rank} />
      <Link href={href} className="relative size-16 shrink-0 overflow-hidden rounded-xs bg-mist" tabIndex={-1} aria-hidden>
        <Image src={song.artwork.src} alt="" fill sizes="64px" className="img-zoom object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <h3 className="headline text-[1.05rem]">
          <Link href={href} className="link-headline">
            {song.title}
          </Link>
        </h3>
        <p className="truncate text-[13px] text-muted">
          {song.artist} · {formatDuration(song.durationSeconds)}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[12.5px] text-graphite">{song.note}</p>
      </div>
      {song.listenUrl && (
        <a
          href={song.listenUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xs bg-brand px-3 text-xs font-bold text-white hover:bg-brand-deep"
          aria-label={`Listen to ${song.title} by ${song.artist} (opens in a new tab)`}
        >
          <Headphones className="size-4" aria-hidden />
          <span className="hidden sm:inline">Listen</span>
        </a>
      )}
    </article>
  );
}
