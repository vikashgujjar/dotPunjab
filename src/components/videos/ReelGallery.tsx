"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, VolumeX } from "lucide-react";
import { SocialGlyph } from "@/components/common/SocialIcon";
import { T } from "@/components/i18n/T";
import { glossRed, glossSweep, photoChip, roundBtn } from "@/components/homepage/gloss";
import type { Video } from "@/types/content";
import { formatDuration } from "@/lib/format";
import { canAutoplayPreviews, mutedPreviewUrl } from "@/lib/reel-preview";
import { PlatformBadge, platformLabel } from "./PlatformBadge";
import { VideoPlayerDialog } from "./VideoPlayerDialog";

/**
 * Horizontally scrollable reels/shorts gallery (brief §04):
 * swipe on touch, arrow buttons on desktop, newest first, players on demand.
 * Reels with a YouTube embed play a muted, looping preview while they are on
 * screen (Instagram and Facebook do not allow autoplaying embeds).
 * `layout="grid"` renders the same cards as a wrapping grid (Reels page).
 */
export function ReelGallery({
  videos,
  layout = "carousel",
  density = "default",
  appearance = "default",
}: {
  videos: Video[];
  layout?: "carousel" | "grid";
  /** "roomy": fewer, larger cards with the next one peeking (design variation 3). */
  density?: "default" | "roomy";
  /** "gloss": homepage look (white-mounted frames, glossy red play button). */
  appearance?: "default" | "gloss";
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<Video | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [visible, setVisible] = useState<Set<number>>(() => new Set());
  const listRef = useRef<HTMLDivElement>(null);
  const hasPreviews = videos.some((v) => mutedPreviewUrl(v));
  const gloss = appearance === "gloss";

  // Track which cards are on screen, so only those previews load and play.
  useEffect(() => {
    const root = listRef.current;
    if (!root || !hasPreviews || !canAutoplayPreviews()) return;
    const io = new IntersectionObserver(
      (entries) =>
        setVisible((prev) => {
          const next = new Set(prev);
          for (const e of entries) {
            const id = Number((e.target as HTMLElement).dataset.reelId);
            if (e.isIntersecting) next.add(id);
            else next.delete(id);
          }
          return next;
        }),
      { threshold: 0.6 },
    );
    root.querySelectorAll("[data-reel-id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [hasPreviews, videos, layout]);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || layout !== "carousel") return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [layout, update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const cards = videos.map((v) => (
    <li key={v.id} data-reel-id={v.id}>
      {gloss ? (
        <GlossReelCard video={v} onOpen={() => setActive(v)} playing={visible.has(v.id) && active === null} />
      ) : (
        <ReelCard video={v} onOpen={() => setActive(v)} playing={visible.has(v.id) && active === null} />
      )}
    </li>
  ));

  return (
    <div ref={listRef} className="relative">
      {layout === "carousel" ? (
        <>
          <ul
            ref={track}
            data-animate="stagger"
            className={`scroller -mx-4 px-4 ${gloss ? "-mt-3 -mb-7 scroll-px-4 pt-3 pb-10 md:-mx-2 md:scroll-px-2 md:px-2" : "pb-1 md:mx-0 md:px-0"} ${
              density === "roomy"
                ? "gap-4 [grid-auto-columns:64%] xs:[grid-auto-columns:56%] sm:[grid-auto-columns:38%] md:[grid-auto-columns:30%] lg:gap-5 lg:[grid-auto-columns:calc((100%-3.3*1.25rem)/4.3)]"
                : "gap-3 [grid-auto-columns:44%] xs:[grid-auto-columns:40%] sm:[grid-auto-columns:30%] md:[grid-auto-columns:23%] lg:gap-4 lg:[grid-auto-columns:calc((100%-4*1rem)/5)]"
            }`}
            aria-label="Latest reels and shorts"
          >
            {cards}
          </ul>
          <ArrowButton dir={-1} hidden={edges.start} onClick={() => scroll(-1)} gloss={gloss} />
          <ArrowButton dir={1} hidden={edges.end} onClick={() => scroll(1)} gloss={gloss} />
        </>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">{cards}</ul>
      )}
      <VideoPlayerDialog video={active} onClose={() => setActive(null)} />
    </div>
  );
}

function ArrowButton({ dir, hidden, onClick, gloss = false }: { dir: 1 | -1; hidden: boolean; onClick: () => void; gloss?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Scroll reels right" : "Scroll reels left"}
      tabIndex={hidden ? -1 : 0}
      className={`absolute top-1/2 z-10 hidden -translate-y-1/2 md:grid ${
        gloss ? `${roundBtn.replace(/^grid /, "")} !-translate-y-1/2` : "size-11 place-items-center rounded-full bg-white text-ink shadow-lg ring-1 ring-black/10 transition-all hover:bg-brand hover:text-white"
      } ${
        dir === 1 ? "-right-5" : "-left-5"
      } ${hidden ? "pointer-events-none scale-90 opacity-0" : "opacity-100"}`}
    >
      {dir === 1 ? <ChevronRight className="size-5" aria-hidden /> : <ChevronLeft className="size-5" aria-hidden />}
    </button>
  );
}

export function ReelCard({ video, onOpen, playing = false }: { video: Video; onOpen: () => void; playing?: boolean }) {
  const duration = formatDuration(video.durationSeconds);
  const preview = playing ? mutedPreviewUrl(video) : null;
  return (
    <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-reel bg-night text-white shadow-card transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift has-[:focus-visible]:-translate-y-1">
      <Image
        src={video.thumbnail.portraitSrc ?? video.thumbnail.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 300px, (min-width: 640px) 38vw, 64vw"
        className={`img-zoom object-cover ${video.available ? "" : "opacity-50 grayscale"}`}
      />
      {preview && (
        // Muted, looping preview; decorative (the button below opens the full player).
        <iframe
          src={preview}
          title={`Muted preview: ${video.title}`}
          aria-hidden
          tabIndex={-1}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] border-0"
        />
      )}
      <button
        type="button"
        onClick={onOpen}
        className="absolute inset-0 block text-left"
        data-unavailable={video.available ? undefined : "true"}
      >
        <span className="sr-only">Play: </span>
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/25" aria-hidden />
        <PlatformBadge platform={video.platform} className="absolute top-2.5 left-2.5" />
        {preview ? (
          <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-black/50 backdrop-blur" title="Muted preview" aria-hidden>
            <VolumeX className="size-3.5" />
          </span>
        ) : (
          <span
            className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full border border-white/60 bg-white/20 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand"
            aria-hidden
          >
            <Play className="ml-0.5 size-5 fill-current" />
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 p-3">
          <span className="line-clamp-3 text-[14px] leading-snug font-bold">{video.title}</span>
          <span className="mt-1.5 flex items-center justify-between text-[11px] text-white/75">
            <span>{video.available ? platformLabel[video.platform] : "Unavailable"}</span>
            {duration && <span className="rounded-full bg-white/20 px-2 py-0.5 font-semibold tabular-nums backdrop-blur">{duration}</span>}
          </span>
        </span>
      </button>
    </div>
  );
}

const glyphColor: Record<Video["platform"], string> = {
  instagram: "text-instagram",
  facebook: "text-facebook",
  youtube: "text-youtube",
};

/**
 * Homepage reel card: a white-mounted photo frame (as on the movie posters),
 * a platform chip, a glossy red play button and a gloss streak on hover.
 */
function GlossReelCard({ video, onOpen, playing = false }: { video: Video; onOpen: () => void; playing?: boolean }) {
  const duration = formatDuration(video.durationSeconds);
  const preview = playing ? mutedPreviewUrl(video) : null;
  return (
    <div
      className={`group relative aspect-[9/16] w-full overflow-hidden bg-night text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 has-[:focus-visible]:-translate-y-1.5 rounded-[22px] shadow-[0_0_0_4px_#fff,0_0_0_5px_rgb(0_0_0/0.06),0_16px_26px_-18px_rgb(20_20_40/0.7)]`}
    >
      <Image
        src={video.thumbnail.portraitSrc ?? video.thumbnail.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 44vw"
        className={`object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] ${video.available ? "" : "opacity-50 grayscale"}`}
      />
      {preview && (
        // Muted, looping preview; decorative (the button below opens the full player).
        <iframe
          src={preview}
          title={`Muted preview: ${video.title}`}
          aria-hidden
          tabIndex={-1}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] border-0"
        />
      )}
      <button
        type="button"
        onClick={onOpen}
        className="absolute inset-0 block overflow-hidden text-left"
        data-unavailable={video.available ? undefined : "true"}
      >
        <span className="sr-only">Play: </span>
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" aria-hidden />
        <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/20 to-transparent" aria-hidden />
        <span className={glossSweep} aria-hidden />
        <span className={`absolute top-3 left-3 ${photoChip}`}>
          <SocialGlyph platform={video.platform} className={`size-3.5 ${glyphColor[video.platform]}`} />
          {platformLabel[video.platform]}
        </span>
        {preview ? (
          <span className="absolute top-3 right-3 grid size-7 place-items-center rounded-full bg-black/50 backdrop-blur" title="Muted preview" aria-hidden>
            <VolumeX className="size-3.5" />
          </span>
        ) : (
          <span
            className={`absolute inset-0 m-auto grid size-14 scale-90 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${glossRed}`}
            aria-hidden
          >
            <Play className="ml-0.5 size-5 fill-current" />
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 p-3.5">
          <span className="line-clamp-3 text-[14px] leading-snug font-extrabold tracking-[-0.01em] drop-shadow">{video.title}</span>
          <span className="mt-2 flex items-center justify-between gap-2 text-[11px] font-semibold text-white/80">
            <span>{video.available ? <T>Watch now</T> : "Unavailable"}</span>
            {duration && (
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-bold tabular-nums ring-1 ring-white/25 backdrop-blur">{duration}</span>
            )}
          </span>
        </span>
      </button>
    </div>
  );
}
