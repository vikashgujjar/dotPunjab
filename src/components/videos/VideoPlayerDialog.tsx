"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ExternalLink, Play, X } from "lucide-react";
import type { Video } from "@/types/content";
import { PlatformBadge, platformLabel } from "./PlatformBadge";
import { formatDuration } from "@/lib/format";

/**
 * Plays a reel/video on demand (brief §04): nothing loads until the visitor
 * asks. If the platform offers no approved embed, or the clip is unavailable,
 * the dialog falls back to the exact post link — the page never breaks.
 * Never autoplays with sound: embeds start only after a click.
 */
export function VideoPlayerDialog({
  video,
  onClose,
}: {
  video: Video | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [embedFailed, setEmbedFailed] = useState(false);

  const [lastId, setLastId] = useState<number | null>(null);
  if ((video?.id ?? null) !== lastId) {
    setLastId(video?.id ?? null);
    setPlaying(false);
    setEmbedFailed(false);
  }

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (video && !d.open) d.showModal();
    if (!video && d.open) d.close();
  }, [video]);

  const canEmbed = !!video?.embedUrl && video.available && !embedFailed;
  const vertical = video?.format === "short";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(94vw,880px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm open:animate-fade-up"
      aria-label={video ? video.title : "Video player"}
    >
      {video && (
        <div className="on-dark grid overflow-hidden rounded-sm bg-ink text-white shadow-2xl md:grid-cols-[minmax(0,auto)_1fr]">
          <div
            className={`relative mx-auto w-full bg-black ${
              vertical ? "aspect-[9/16] max-h-[78vh] md:w-[min(42vh,380px)]" : "aspect-video md:col-span-2"
            }`}
          >
            {playing && canEmbed ? (
              <iframe
                src={`${video.embedUrl}${video.embedUrl?.includes("?") ? "&" : "?"}autoplay=1&rel=0&playsinline=1`}
                title={video.title}
                className="absolute inset-0 size-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                onError={() => setEmbedFailed(true)}
              />
            ) : (
              <>
                <Image
                  src={vertical ? (video.thumbnail.portraitSrc ?? video.thumbnail.src) : video.thumbnail.src}
                  alt={video.thumbnail.alt}
                  fill
                  sizes="(min-width: 768px) 380px, 94vw"
                  className={`object-cover ${video.available ? "" : "opacity-40 grayscale"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
                {canEmbed ? (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-brand text-white shadow-xl transition-transform hover:scale-105"
                    aria-label={`Play ${video.title}`}
                  >
                    <Play className="ml-1 size-8 fill-current" aria-hidden />
                  </button>
                ) : (
                  <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                    {!video.available ? (
                      <p className="mx-auto mb-3 flex max-w-xs items-center justify-center gap-2 text-sm font-semibold">
                        <AlertTriangle className="size-4 shrink-0 text-amber-400" aria-hidden />
                        This clip is not available right now.
                      </p>
                    ) : (
                      <p className="mx-auto mb-3 max-w-xs text-sm text-white/80">
                        This clip plays on {platformLabel[video.platform]}.
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex flex-col gap-4 p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <PlatformBadge platform={video.platform} withLabel />
              <button
                type="button"
                onClick={onClose}
                className="icon-btn -mt-2 -mr-2 text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Close video"
                autoFocus
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <h2 className="headline text-[1.5rem]">{video.title}</h2>
            {video.description && <p className="text-sm leading-relaxed text-white/75">{video.description}</p>}
            <p className="text-xs text-white/60">
              {[video.category, formatDuration(video.durationSeconds)].filter(Boolean).join(" · ")}
            </p>
            <a
              href={video.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-auto self-start"
            >
              Watch on {platformLabel[video.platform]}
              <ExternalLink className="size-4" aria-hidden />
            </a>
            <p className="text-[11px] leading-snug text-white/45">
              Opens the post on Dot Punjab TV&apos;s official {platformLabel[video.platform]} account.
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
