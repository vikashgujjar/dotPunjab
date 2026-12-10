"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Play } from "lucide-react";
import type { Video } from "@/types/content";
import { formatDate, formatDuration } from "@/lib/format";
import { SocialGlyph } from "@/components/common/SocialIcon";
import { platformLabel } from "./PlatformBadge";
import { VideoPlayerDialog } from "./VideoPlayerDialog";
import { frame, glossRed, glossSweep, photoChip, roundBtn, sweep, zoom } from "@/components/homepage/gloss";
import { T } from "@/components/i18n/T";

const glyphColor = { instagram: "text-instagram", facebook: "text-facebook", youtube: "text-youtube" } as const;

/**
 * DOT Punjab Latest Videos (client correction 05).
 *  - Main player: the newest long-form upload, with its title, description and
 *    date. It stays there until the visitor picks another video. Pressing play
 *    starts the YouTube player in place; a video without an embed opens its own
 *    page instead. Nothing loads from YouTube's player before that click.
 *  - Playlist: every other upload, newest first, in a horizontal row below.
 *  - Shorts: a vertical 9:16 panel beside the player on laptops and desktops,
 *    and a horizontal row under it on smaller screens, so the player keeps its size.
 */
export function VideoShowcase({ videos, shorts }: { videos: Video[]; shorts: Video[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [short, setShort] = useState<Video | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const v = videos[active];
  if (!v) return null;

  const canPlay = !!v.embedUrl && v.available;
  const live = canPlay ? { href: v.postUrl, target: "_blank", rel: "noopener noreferrer" } : { href: `/watch/${v.slug}` };
  const pick = (i: number) => {
    setActive(i);
    setPlaying(!!videos[i].embedUrl && videos[i].available);
    stage.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div
      data-animate="zoom"
      className="rounded-[30px] bg-white/80 p-3 shadow-[inset_0_1px_0_#fff,0_40px_80px_-44px_rgb(20_20_40/0.5)] ring-1 ring-black/[0.06] backdrop-blur-xl sm:p-4"
    >
      <div className={shorts.length ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_200px] xl:grid-cols-[minmax(0,1fr)_236px]" : ""}>
        <div className="min-w-0">
          {/* Main player */}
          <div ref={stage} className={`relative m-1 aspect-video scroll-mt-24 overflow-hidden bg-night ${frame}`}>
            {playing ? (
              <iframe
                key={v.id}
                src={`${v.embedUrl}?autoplay=1&rel=0&playsinline=1`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <Poster video={v} onPlay={canPlay ? () => setPlaying(true) : undefined} />
            )}
          </div>

          {/* Details of the video in the player */}
          <div className="flex flex-col gap-4 px-2 pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:px-3" aria-live="polite">
            <div key={v.id} className="min-w-0 transition duration-500 starting:translate-y-1.5 starting:opacity-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-semibold text-muted">
                <span className={photoChip}>
                  <SocialGlyph platform={v.platform} className={`size-3.5 ${glyphColor[v.platform]}`} />
                  {platformLabel[v.platform]}
                </span>
                {active === 0 && (
                  <span className={`inline-flex h-7 items-center rounded-full px-2.5 text-[10.5px] font-extrabold tracking-[0.12em] uppercase ${glossRed}`}>
                    <T>Newest</T>
                  </span>
                )}
                <time dateTime={v.publishedAt}>{formatDate(v.publishedAt)}</time>
                {v.durationSeconds ? <span className="tabular-nums">{formatDuration(v.durationSeconds)}</span> : null}
              </div>
              <h3 className="mt-3 line-clamp-2 font-display text-[1.6rem] leading-[1.08] font-extrabold tracking-[-0.015em] text-ink sm:text-[1.95rem]">
                <Link {...live} className="group">
                  <span className={sweep}>{v.title}</span>
                </Link>
              </h3>
              {v.description && <p className="mt-2 line-clamp-2 max-w-2xl text-[15px] leading-relaxed text-ink/75">{v.description}</p>}
            </div>
            {!playing && (
              <PlayAction video={v} onPlay={canPlay ? () => setPlaying(true) : undefined} />
            )}
          </div>

          {videos.length > 1 && (
            <Scroller axis="x" label="Video playlist" className="mt-5">
              {videos.map((item, i) => {
                const on = i === active;
                return (
                  <li key={item.id} className="w-[268px] shrink-0 snap-start">
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      aria-pressed={on}
                      className={`group relative grid h-full w-full grid-cols-[112px_minmax(0,1fr)] items-center gap-3 rounded-2xl p-2 text-left transition ${
                        on
                          ? "bg-white shadow-[0_10px_18px_-12px_rgb(20_20_40/0.5)] ring-2 ring-brand/60"
                          : "bg-ink/[0.035] ring-1 ring-transparent hover:bg-white hover:ring-black/[0.07]"
                      }`}
                    >
                      <span className="sr-only">{item.embedUrl && item.available ? "Play: " : "Show: "}</span>
                      <span className="relative block aspect-video overflow-hidden rounded-xl bg-night">
                        <Image src={item.thumbnail.src} alt="" fill sizes="112px" className={`object-cover ${zoom}`} />
                        {item.durationSeconds ? (
                          <span className="absolute right-1 bottom-1 rounded bg-black/75 px-1.5 py-0.5 text-[10.5px] leading-none font-bold text-white tabular-nums">
                            {formatDuration(item.durationSeconds)}
                          </span>
                        ) : null}
                      </span>
                      <span className="min-w-0">
                        <span className={`line-clamp-2 text-[13px] leading-snug font-bold ${on ? "text-ink" : "text-ink/80 group-hover:text-ink"}`}>
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[11.5px] font-semibold text-muted">{formatDate(item.publishedAt)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </Scroller>
          )}
        </div>

        {shorts.length > 0 && (
          <section aria-labelledby="yt-shorts" className="relative min-w-0 border-t border-ink/[0.07] pt-4 lg:border-t-0 lg:pt-0">
            {/* On large screens the panel takes the player column's height and scrolls inside it. */}
            <div className="flex flex-col lg:absolute lg:inset-0">
              <h3 id="yt-shorts" className="mb-3 flex items-center gap-2 px-1 font-display text-[1.25rem] leading-none font-extrabold text-ink lg:pt-2">
                <SocialGlyph platform="youtube" className="size-5 text-youtube" />
                <T>YouTube Shorts</T>
              </h3>
              <Scroller axis="y" label="YouTube Shorts" className="min-h-0 lg:flex-1">
                {shorts.map((s) => (
                  <li key={s.id} className="w-[150px] shrink-0 snap-start sm:w-[170px] lg:w-full">
                    <ShortCard video={s} onOpen={() => setShort(s)} />
                  </li>
                ))}
              </Scroller>
            </div>
          </section>
        )}
      </div>
      <VideoPlayerDialog video={short} onClose={() => setShort(null)} />
    </div>
  );
}

/** The still before playback: a button when the video can play here, otherwise a link to its page. */
function Poster({ video, onPlay }: { video: Video; onPlay?: () => void }) {
  const inner = (
    <>
      <Image
        key={video.id}
        src={video.thumbnail.src}
        alt=""
        fill
        sizes="(min-width: 1280px) 960px, 100vw"
        className="object-cover transition duration-700 ease-out group-hover:scale-[1.03] starting:opacity-0"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden />
      <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/15 to-transparent" aria-hidden />
      <span className={glossSweep} aria-hidden />
      <span
        className={`play-ring absolute inset-0 m-auto grid size-16 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 sm:size-20 ${glossRed}`}
        aria-hidden
      >
        <Play className="ml-1 size-7 fill-current sm:size-8" />
      </span>
    </>
  );
  const cls = "group absolute inset-0 block size-full overflow-hidden";
  return onPlay ? (
    <button type="button" onClick={onPlay} aria-label={`Play: ${video.title}`} className={cls}>
      {inner}
    </button>
  ) : (
    <Link href={`/watch/${video.slug}`} aria-label={`Play: ${video.title}`} className={cls}>
      {inner}
    </Link>
  );
}

function PlayAction({ video, onPlay }: { video: Video; onPlay?: () => void }) {
  const cls = `group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full pr-1.5 pl-5 text-[14px] font-extrabold sm:mt-1 ${glossRed}`;
  const inner = (
    <>
      <T>Watch now</T>
      <span className="grid size-8 place-items-center rounded-full bg-white/20" aria-hidden>
        {onPlay ? <Play className="ml-0.5 size-3.5 fill-current" /> : <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />}
      </span>
    </>
  );
  return onPlay ? (
    <button type="button" onClick={onPlay} className={cls}>
      {inner}
    </button>
  ) : (
    <Link href={`/watch/${video.slug}`} className={cls}>
      {inner}
    </Link>
  );
}

function ShortCard({ video, onOpen }: { video: Video; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[18px] bg-night text-left text-white ring-1 ring-black/10"
    >
      <Image
        src={video.thumbnail.portraitSrc ?? video.thumbnail.src}
        alt=""
        fill
        // A landscape YouTube still is cropped to 9:16, so it needs a wider source.
        sizes={video.thumbnail.portraitSrc ? "236px" : "640px"}
        className={`object-cover ${zoom} ${video.available ? "" : "opacity-50 grayscale"}`}
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" aria-hidden />
      <span className={glossSweep} aria-hidden />
      <span className={`absolute inset-0 m-auto grid size-11 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${glossRed}`} aria-hidden>
        <Play className="ml-0.5 size-4 fill-current" />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-3">
        <span className="sr-only">Play: </span>
        <span className="line-clamp-3 text-[13px] leading-snug font-extrabold drop-shadow">{video.title}</span>
        <span className="mt-1 block text-[11px] font-semibold text-white/80">{video.available ? formatDate(video.publishedAt) : "Unavailable"}</span>
      </span>
    </button>
  );
}

/** Scrollable row with arrow buttons. `axis="y"` turns into a vertical column on large screens. */
function Scroller({ axis, label, className, children }: { axis: "x" | "y"; label: string; className: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = list.current;
    if (!el) return;
    const down = el.scrollHeight > el.clientHeight + 8;
    const [pos, size, full] = down ? [el.scrollTop, el.clientHeight, el.scrollHeight] : [el.scrollLeft, el.clientWidth, el.scrollWidth];
    setEdge({ start: pos < 8, end: pos + size >= full - 8 });
  }, []);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const move = (dir: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    el.scrollBy({ left: dir * el.clientWidth * 0.8, top: dir * el.clientHeight * 0.8, behavior });
  };

  const y = axis === "y";
  const arrow = (dir: 1 | -1) => {
    const Across = dir === 1 ? ChevronRight : ChevronLeft;
    const Down = dir === 1 ? ChevronDown : ChevronUp;
    const place = y
      ? `top-1/2 -translate-y-1/2 ${dir === 1 ? "right-0" : "left-0"} lg:inset-x-0 lg:mx-auto lg:translate-y-0 ${dir === 1 ? "lg:top-auto lg:bottom-2" : "lg:top-2"}`
      : `top-1/2 -translate-y-1/2 ${dir === 1 ? "-right-1" : "-left-1"}`;
    return (
      <button
        type="button"
        onClick={() => move(dir)}
        aria-label={`${label}: ${dir === 1 ? "next" : "previous"}`}
        className={`${roundBtn.replace("hover:-translate-y-0.5 ", "")} absolute z-10 ${place}`}
      >
        <Across className={`size-5 ${y ? "lg:hidden" : ""}`} aria-hidden />
        {y && <Down className="hidden size-5 lg:block" aria-hidden />}
      </button>
    );
  };

  return (
    <div className={`relative ${className}`}>
      <ul
        ref={list}
        aria-label={label}
        className={`flex snap-x scroll-p-1 gap-3 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          y ? "lg:h-full lg:snap-y lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:rounded-[20px]" : "pb-3"
        }`}
      >
        {children}
      </ul>
      {!edge.start && arrow(-1)}
      {!edge.end && arrow(1)}
    </div>
  );
}
