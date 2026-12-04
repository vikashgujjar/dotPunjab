import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Video } from "@/types/content";
import { formatDate, formatDuration } from "@/lib/format";
import { PlatformBadge } from "./PlatformBadge";

export function VideoCard({ video, tone = "light" }: { video: Video; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <article className="group">
      <Link href={`/watch/${video.slug}`} className="block">
        <div className="relative aspect-video overflow-hidden rounded-card bg-night">
          <Image
            src={video.thumbnail.src}
            alt={video.thumbnail.alt}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 85vw"
            className="img-zoom object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" aria-hidden />
          <span
            className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-white/95 text-brand shadow-lg transition-transform duration-300 group-hover:scale-110"
            aria-hidden
          >
            <Play className="ml-0.5 size-4 fill-current" />
          </span>
          <PlatformBadge platform={video.platform} className="absolute top-2.5 left-2.5" />
          {video.durationSeconds && (
            <span className="absolute right-2.5 bottom-3 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
              {formatDuration(video.durationSeconds)}
            </span>
          )}
        </div>
        <p className={`kicker mt-3 ${dark ? "text-white/60" : "text-brand"}`}>{video.category}</p>
        <h3 className={`headline mt-1.5 text-[1.1rem] ${dark ? "text-white" : ""}`}>
          <span className="link-headline">{video.title}</span>
        </h3>
        <time dateTime={video.publishedAt} className={`mt-1.5 block text-xs ${dark ? "text-white/55" : "text-muted"}`}>
          {formatDate(video.publishedAt)}
        </time>
      </Link>
    </article>
  );
}
