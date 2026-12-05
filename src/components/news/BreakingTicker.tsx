"use client";

import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { BreakingItem } from "@/types/content";
import { T } from "@/components/i18n/T";
import { formatTime } from "@/lib/format";

type Appearance = "light" | "ink" | "red";

/** Per-appearance Tailwind classes (glossy "Liquid Glass" theme). */
const THEME: Record<
  Appearance,
  {
    band: string;
    glow: string;
    tab: string;
    tabText: string;
    dot: string;
    time: string;
    headline: string;
    sep: string;
    btn: string;
  }
> = {
  light: {
    band: "border-y border-ink/[0.06] bg-white/85 backdrop-blur-xl",
    glow: "bg-[radial-gradient(30%_200%_at_0%_50%,rgb(215_25_32/0.08),transparent_70%)]",
    tab: "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_6px_16px_-6px_rgb(215_25_32/0.7)]",
    tabText: "text-white",
    dot: "bg-white",
    time: "bg-brand/10 text-brand",
    headline: "text-ink decoration-brand/60 hover:text-brand",
    sep: "bg-brand/70",
    btn: "bg-white text-ink ring-1 ring-black/10 shadow-[inset_0_-2px_0_rgb(0_0_0/0.04),0_4px_10px_-4px_rgb(20_20_40/0.25)] hover:bg-ink hover:text-white",
  },
  ink: {
    band: "bg-ink text-white",
    glow: "bg-[radial-gradient(30%_220%_at_0%_50%,rgb(215_25_32/0.35),transparent_70%),radial-gradient(25%_220%_at_100%_50%,rgb(70_90_255/0.18),transparent_70%)]",
    tab: "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_6px_18px_-6px_rgb(215_25_32/0.9)]",
    tabText: "text-white",
    dot: "bg-white",
    time: "bg-white/10 text-white/80 ring-1 ring-white/10",
    headline: "text-white decoration-white/50",
    sep: "bg-brand-bright",
    btn: "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white hover:text-ink",
  },
  red: {
    band: "bg-gradient-to-b from-[#e3262d] via-brand to-[#b8121a] text-white",
    glow: "bg-[radial-gradient(35%_220%_at_100%_50%,rgb(255_170_60/0.25),transparent_70%)]",
    tab: "bg-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.15),0_6px_18px_-6px_rgb(0_0_0/0.6)]",
    tabText: "text-white",
    dot: "bg-brand-bright",
    time: "bg-black/20 text-white ring-1 ring-white/15",
    headline: "text-white decoration-white/60",
    sep: "bg-white/70",
    btn: "bg-white/15 text-white ring-1 ring-white/30 hover:bg-white hover:text-brand",
  },
};

export function BreakingTicker({
  items,
  appearance = "light",
}: {
  items: BreakingItem[];
  /** "red": glossy brand ribbon (homepage). "ink": dark glass ribbon. "light": frosted white. */
  appearance?: Appearance;
}) {
  const th = THEME[appearance];
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;

  const duration = Math.max(28, items.length * 16);
  const list = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.id} className="flex items-center whitespace-nowrap">
          <time
            dateTime={item.startsAt}
            className={`mr-3 inline-flex h-6 items-center rounded-full px-2.5 text-[11.5px] font-bold tabular-nums ${th.time}`}
          >
            {formatTime(item.startsAt)}
          </time>
          {item.href ? (
            <Link
              href={item.href}
              tabIndex={hidden ? -1 : undefined}
              className={`inline-flex min-h-6 items-center font-semibold underline-offset-4 transition-colors hover:underline ${th.headline}`}
            >
              {item.headline}
            </Link>
          ) : (
            <span className={`font-semibold ${th.headline}`}>{item.headline}</span>
          )}
          <span className={`mx-7 size-1.5 rotate-45 rounded-[1px] ${th.sep}`} aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Breaking news" className={`relative overflow-hidden ${appearance !== "light" ? "on-dark" : ""} ${th.band}`}>
      {/* gloss layers */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${th.glow}`} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent" />

      <div className="container-site relative flex h-12 items-center gap-3 sm:h-14 sm:gap-5">
        {/* slanted BREAKING tab */}
        <Link
          href="/breaking-news"
          className={`group/tab relative z-10 flex h-8 shrink-0 items-center gap-2 px-4 text-[12px] font-extrabold tracking-[0.12em] uppercase sm:h-9 sm:px-5 sm:text-[13px] ${th.tabText}`}
        >
          <span aria-hidden className={`absolute inset-0 -skew-x-[14deg] rounded-md transition-transform group-hover/tab:scale-[1.04] ${th.tab}`} />
          <span aria-hidden className="absolute inset-x-1 top-0 h-1/2 -skew-x-[14deg] rounded-t-md bg-gradient-to-b from-white/25 to-transparent" />
          <span className="relative flex size-2" aria-hidden>
            <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${th.dot}`} />
            <span className={`relative inline-flex size-2 rounded-full ${th.dot}`} />
          </span>
          <span className="relative">
            <T>Breaking</T>
          </span>
        </Link>

        {/* scrolling track */}
        <div
          className="group relative min-w-0 flex-1 overflow-hidden text-[14px] [mask-image:linear-gradient(90deg,transparent,#000_40px,#000_calc(100%-40px),transparent)] sm:text-[15px] motion-reduce:overflow-x-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            className="flex h-full w-max items-center animate-ticker motion-reduce:animate-none"
            style={{ ["--ticker-duration" as string]: `${duration}s`, animationPlayState: paused ? "paused" : "running" }}
          >
            {list(false)}
            {list(true)}
          </div>
        </div>

        {/* pause / play */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full transition motion-reduce:hidden ${th.btn}`}
          aria-label={paused ? "Resume breaking news ticker" : "Pause breaking news ticker"}
          aria-pressed={paused}
        >
          {paused ? <Play className="size-3.5 fill-current" aria-hidden /> : <Pause className="size-3.5 fill-current" aria-hidden />}
        </button>
      </div>
    </section>
  );
}