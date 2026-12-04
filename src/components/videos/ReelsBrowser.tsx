"use client";

import { useState } from "react";
import type { Video, VideoPlatform } from "@/types/content";
import { SocialGlyph } from "@/components/common/SocialIcon";
import { ReelGallery } from "./ReelGallery";

const FILTERS: { key: "all" | VideoPlatform; label: string }[] = [
  { key: "all", label: "All" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube Shorts" },
];

export function ReelsBrowser({ videos }: { videos: Video[] }) {
  const [filter, setFilter] = useState<"all" | VideoPlatform>("all");
  const shown = filter === "all" ? videos : videos.filter((v) => v.platform === filter);
  return (
    <>
      <div role="group" aria-label="Filter by platform" className="scroller -mx-4 mb-6 gap-2 px-4 md:mx-0 md:flex md:px-0">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition-colors ${
              filter === f.key ? "border-ink bg-ink text-white" : "border-line text-graphite hover:border-ink"
            }`}
          >
            {f.key !== "all" && <SocialGlyph platform={f.key} className="size-4" />}
            {f.label}
            <span className={`text-xs ${filter === f.key ? "text-white/60" : "text-muted"}`}>
              {f.key === "all" ? videos.length : videos.filter((v) => v.platform === f.key).length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} clips
      </p>
      <ReelGallery videos={shown} layout="grid" />
    </>
  );
}
