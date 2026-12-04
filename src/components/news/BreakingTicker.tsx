"use client";

import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { BreakingItem } from "@/types/content";
import { T } from "@/components/i18n/T";
import { formatTime } from "@/lib/format";

/**
 * Breaking-news strip: light, hairline-framed, with a red live pill. Scrolls
 * continuously; pauses on hover, on keyboard focus and with the pause button
 * (WCAG 2.2.2). Reduced-motion users get a static, horizontally scrollable list.
 */
export function BreakingTicker({
  items,
  appearance = "light",
}: {
  items: BreakingItem[];
  /** "red": solid brand strip (homepage, client design). "ink": black strip. */
  appearance?: "light" | "ink" | "red";
}) {
  const red = appearance === "red";
  const ink = appearance === "ink" || red;
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;

  const duration = Math.max(28, items.length * 16);
  const list = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.id} className="flex items-center whitespace-nowrap">
          <time dateTime={item.startsAt} className={`mr-2.5 text-[12px] font-bold tabular-nums ${red ? "text-white" : ink ? "text-white/70" : "text-brand"}`}>
            {formatTime(item.startsAt)}
          </time>
          {item.href ? (
            <Link href={item.href} tabIndex={hidden ? -1 : undefined} className={`inline-flex min-h-6 items-center font-semibold hover:underline ${ink ? "text-white" : "text-ink hover:text-brand"}`}>
              {item.headline}
            </Link>
          ) : (
            <span className={`font-semibold ${ink ? "text-white" : "text-ink"}`}>{item.headline}</span>
          )}
          <span className={`mx-6 h-3.5 w-px ${red ? "bg-white/50" : ink ? "bg-white/25" : "bg-line"}`} aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Breaking news" className={`on-dark ${red ? "bg-brand text-white" : ink ? "bg-[#111] text-white" : "border-y border-line bg-white"}`}>
      <div className={`container-site flex items-center gap-3 sm:gap-4 ${red ? "h-11 sm:h-12" : "h-12 sm:h-14"}`}>
        {red ? (
          <Link
            href="/breaking-news"
            className="relative z-10 flex h-full shrink-0 items-center gap-2 pr-3 text-[14px] font-extrabold tracking-[0.06em] text-white uppercase hover:underline sm:pr-4 sm:text-[15px]"
          >
            <T>Breaking</T>
            <span className="ml-2 h-5 w-px bg-white/60 sm:ml-3" aria-hidden />
          </Link>
        ) : (
          <Link
            href="/breaking-news"
            className="relative z-10 flex shrink-0 items-center gap-2 rounded-full bg-brand py-1.5 pr-3.5 pl-3 text-[12px] font-extrabold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brand-deep"
          >
            <span className="live-dot size-2 rounded-full bg-white" aria-hidden />
            <T>Breaking</T>
          </Link>
        )}

        <div
          className="group relative min-w-0 flex-1 overflow-hidden text-[14px] [mask-image:linear-gradient(90deg,transparent,#000_32px,#000_calc(100%-32px),transparent)] sm:text-[15px] motion-reduce:overflow-x-auto"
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

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full border ${red ? "border-white/60 bg-transparent text-white hover:bg-white hover:text-brand" : ink ? "border-white/30 bg-[#111] text-white hover:border-white" : "border-line bg-white text-ink hover:border-ink"} transition-colors motion-reduce:hidden`}
          aria-label={paused ? "Resume breaking news ticker" : "Pause breaking news ticker"}
          aria-pressed={paused}
        >
          {paused ? <Play className="size-3.5 fill-current" aria-hidden /> : <Pause className="size-3.5 fill-current" aria-hidden />}
        </button>
      </div>
    </section>
  );
}
