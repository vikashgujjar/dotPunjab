"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Video } from "@/types/content";
import { formatDate, formatDuration } from "@/lib/format";
import { PlatformBadge } from "./PlatformBadge";
import { T } from "@/components/i18n/T";

const SLIDE_MS = 7000;

/**
 * "Channel switcher" for the latest videos: one large stage (details panel +
 * picture) and a row of channel tabs beneath. The stage advances on its own
 * with a progress bar on the active tab; it pauses on hover, on keyboard
 * focus, when off screen, with the pause button (WCAG 2.2.2), and never runs
 * for reduced-motion users.
 */
export function VideoShowcase({ videos }: { videos: Video[] }) {
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const auto = !reduced && videos.length > 1;
  const running = auto && !userPaused && !hovering && onScreen;
  const v = videos[active];
  if (!v) return null;
  const next = () => setActive((i) => (i + 1) % videos.length);

  return (
    <div
      ref={root}
      data-animate="zoom"
      className="overflow-hidden rounded-2xl bg-ink text-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)] ring-1 ring-black/10"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)]">
        {/* Details panel */}
        <div key={v.id} className="hero-enter relative order-2 flex flex-col p-6 sm:p-8 lg:order-1 lg:p-10" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2.5">
            <PlatformBadge platform={v.platform} withLabel />
            <span className="kicker text-brand-bright"><T>{v.category}</T></span>
          </div>
          <h3 className="font-display mt-4 text-[1.75rem] leading-[1.05] font-extrabold tracking-[-0.01em] sm:text-[2.2rem] xl:text-[2.5rem]">
            <Link href={`/watch/${v.slug}`} className="on-dark link-headline">
              {v.title}
            </Link>
          </h3>
          {v.description && <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75">{v.description}</p>}
          <p className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-white/60">
            <time dateTime={v.publishedAt}>{formatDate(v.publishedAt)}</time>
            {v.durationSeconds ? (
              <>
                <span className="size-1 rounded-full bg-white/40" aria-hidden />
                <span className="tabular-nums">{formatDuration(v.durationSeconds)}</span>
              </>
            ) : null}
          </p>
          <div className="mt-6 lg:mt-auto lg:pt-8">
            <Link href={`/watch/${v.slug}`} className="btn btn-red-grad on-dark rounded-full px-6 text-[15px]">
              <Play className="size-4 fill-current" aria-hidden />
              <T>Watch now</T>
            </Link>
          </div>
        </div>

        {/* Stage: pictures cross-fade; the active one links to the video */}
        <Link
          href={`/watch/${v.slug}`}
          aria-label={`Play: ${v.title}`}
          className="on-dark group relative order-1 block aspect-video overflow-hidden bg-night lg:order-2 lg:aspect-auto lg:min-h-[440px]"
        >
          {videos.map((item, i) => (
            <Image
              key={item.id}
              src={item.thumbnail.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className={`object-cover transition-[opacity,transform] duration-[900ms] ease-out ${
                i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
              } group-hover:scale-[1.03]`}
            />
          ))}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/10" aria-hidden />
          <span
            className="play-ring absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/50 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:ring-brand sm:size-20"
            aria-hidden
          >
            <Play className="ml-1 size-7 fill-current sm:size-8" />
          </span>
        </Link>
      </div>

      {/* Channel tabs */}
      <div className="flex items-stretch gap-2 border-t border-white/10 p-3 sm:gap-3 lg:p-4">
        <ul className="scroller min-w-0 flex-1 gap-2 [grid-auto-columns:72%] sm:[grid-auto-columns:45%] md:grid md:grid-flow-row md:grid-cols-4 md:gap-3 md:overflow-visible">
          {videos.map((item, i) => {
            const on = i === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  aria-label={`Show video: ${item.title}`}
                  className={`on-dark relative grid h-full w-full grid-cols-[76px_minmax(0,1fr)] items-center gap-3 overflow-hidden rounded-lg p-2 pb-3 text-left transition-colors ${
                    on ? "bg-white/10 ring-1 ring-white/20" : "hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="relative block aspect-video overflow-hidden rounded-md bg-night">
                    <Image src={item.thumbnail.src} alt="" fill sizes="76px" className="object-cover" />
                  </span>
                  <span className={`line-clamp-2 text-[13px] leading-snug font-bold ${on ? "text-white" : "text-white/65"}`}>{item.title}</span>
                  <span className="absolute inset-x-2 bottom-1 h-[3px] overflow-hidden rounded-full bg-white/10" aria-hidden>
                    {on && (
                      <span
                        key={`${item.id}-${auto}`}
                        className={`block h-full origin-left rounded-full bg-brand ${auto ? "showcase-progress" : ""}`}
                        style={auto ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? "running" : "paused" } : undefined}
                        onAnimationEnd={auto ? next : undefined}
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {auto && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Resume video rotation" : "Pause video rotation"}
            className="on-dark grid w-11 shrink-0 place-items-center rounded-lg text-white ring-1 ring-white/20 transition-colors hover:bg-white/10"
          >
            {userPaused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
