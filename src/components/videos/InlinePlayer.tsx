"use client";

import Image from "next/image";
import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import type { Video } from "@/types/content";
import { platformLabel } from "./PlatformBadge";

/**
 * Click-to-load player. The iframe (and its third-party scripts) loads only
 * after the visitor presses play; no autoplay with sound. Without an approved
 * embed URL it links to the exact post on the official account.
 */
export function InlinePlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const canEmbed = !!video.embedUrl && video.available;

  return (
    <div className="relative aspect-video overflow-hidden rounded-xs bg-black">
      {playing && canEmbed ? (
        <iframe
          src={video.embedUrl}
          title={video.title}
          className="absolute inset-0 size-full"
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          <Image src={video.thumbnail.src} alt={video.thumbnail.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          {canEmbed ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-brand text-white shadow-2xl transition-transform hover:scale-105"
              aria-label={`Play ${video.title}`}
            >
              <Play className="ml-1 size-8 fill-current" aria-hidden />
            </button>
          ) : (
            <a
              href={video.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="on-dark group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white"
            >
              <span className="grid size-20 place-items-center rounded-full bg-brand shadow-2xl transition-transform group-hover:scale-105">
                <Play className="ml-1 size-8 fill-current" aria-hidden />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xs bg-black/60 px-3 py-1.5 text-sm font-bold">
                Watch on {platformLabel[video.platform]}
                <ExternalLink className="size-4" aria-hidden />
              </span>
            </a>
          )}
        </>
      )}
    </div>
  );
}
