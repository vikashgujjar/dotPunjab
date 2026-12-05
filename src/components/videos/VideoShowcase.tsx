"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import type { Video } from "@/types/content";
import { formatDate, formatDuration } from "@/lib/format";
import { SocialGlyph } from "@/components/common/SocialIcon";
import { platformLabel } from "./PlatformBadge";
import { frame, glossRed, glossSweep, photoChip, roundBtn, sweep } from "@/components/homepage/gloss";
import { T } from "@/components/i18n/T";

const SLIDE_MS = 7000;

const pad = (i: number) => String(i).padStart(2, "0");
const glyphColor = { instagram: "text-instagram", facebook: "text-facebook", youtube: "text-youtube" } as const;

/**
 * "Channel switcher" for the latest videos, in the light glossy homepage
 * style: a glass panel holding the story text (giant outlined number, chips,
 * display headline, glossy "Watch now") beside a white-mounted screen, and a
 * row of channel tabs beneath. The stage advances on its own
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
      className="relative rounded-[30px] bg-white/80 p-3 shadow-[inset_0_1px_0_#fff,0_40px_80px_-44px_rgb(20_20_40/0.5)] ring-1 ring-black/[0.06] backdrop-blur-xl sm:p-4"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] lg:gap-8">
        {/* Details panel */}
        <div key={v.id} className="hero-enter relative order-2 flex min-w-0 flex-col px-2 pb-2 sm:px-4 lg:order-1 lg:py-6 lg:pl-6" aria-live="polite">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-6 right-2 hidden font-display lg:block text-[6.5rem] leading-none font-black text-transparent select-none [-webkit-text-stroke:1.5px_rgb(215_25_32/0.2)] lg:-top-6 lg:text-[8rem]"
          >
            {pad(active + 1)}
          </span>
          <div className="relative flex flex-wrap items-center gap-3">
            <span className={photoChip}>
              <SocialGlyph platform={v.platform} className={`size-3.5 ${glyphColor[v.platform]}`} />
              {platformLabel[v.platform]}
            </span>
            <span className="flex items-center gap-2 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase">
              <span aria-hidden className="h-[3px] w-6 -skew-x-[14deg] rounded-sm bg-gradient-to-r from-[#ff4a4f] to-brand" />
              <T>{v.category}</T>
            </span>
          </div>
          <h3 className="relative mt-4 font-display text-[1.75rem] leading-[1.04] font-extrabold tracking-[-0.02em] text-ink sm:text-[2.2rem] xl:text-[2.5rem]">
            <Link href={`/watch/${v.slug}`} className="group">
              <span className={sweep}>{v.title}</span>
            </Link>
          </h3>
          {v.description && <p className="relative mt-3 max-w-md text-[15px] leading-relaxed text-ink/75">{v.description}</p>}
          <p className="relative mt-4 flex items-center gap-2 text-[13px] font-semibold text-muted">
            <time dateTime={v.publishedAt}>{formatDate(v.publishedAt)}</time>
            {v.durationSeconds ? (
              <>
                <span className="size-1 rounded-full bg-ink/30" aria-hidden />
                <span className="tabular-nums">{formatDuration(v.durationSeconds)}</span>
              </>
            ) : null}
          </p>
          <div className="relative mt-6">
            <Link href={`/watch/${v.slug}`} className={`group inline-flex h-11 items-center gap-2 rounded-full pr-1.5 pl-5 text-[14px] font-extrabold ${glossRed}`}>
              <T>Watch now</T>
              <span className="grid size-8 place-items-center rounded-full bg-white/20" aria-hidden>
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>
          </div>
        </div>

        {/* Screen: pictures cross-fade; the active one links to the video */}
        <Link
          href={`/watch/${v.slug}`}
          aria-label={`Play: ${v.title}`}
          className={`group relative order-1 m-1 block aspect-video overflow-hidden bg-night lg:order-2 ${frame}`}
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
              } group-hover:scale-[1.04]`}
            />
          ))}
          <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden />
          <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/20 to-transparent" aria-hidden />
          <span className={glossSweep} aria-hidden />
          <span
            className={`play-ring absolute inset-0 m-auto grid size-16 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 sm:size-20 ${glossRed}`}
            aria-hidden
          >
            <Play className="ml-1 size-7 fill-current sm:size-8" />
          </span>
        </Link>
      </div>

      {/* Channel tabs */}
      <div className="mt-4 flex items-stretch gap-2 sm:gap-3">
        <ul className="scroller min-w-0 flex-1 gap-2 py-1 [grid-auto-columns:72%] sm:[grid-auto-columns:45%] md:grid md:grid-flow-row md:grid-cols-4 md:gap-3 md:overflow-visible">
          {videos.map((item, i) => {
            const on = i === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  aria-label={`Show video: ${item.title}`}
                  className={`group relative grid h-full w-full grid-cols-[76px_minmax(0,1fr)] items-center gap-3 overflow-hidden rounded-2xl p-2 pb-3 text-left transition ${
                    on
                      ? "bg-white shadow-[0_12px_26px_-16px_rgb(20_20_40/0.5)] ring-1 ring-brand/30"
                      : "bg-ink/[0.035] ring-1 ring-transparent hover:bg-white hover:ring-black/[0.07]"
                  }`}
                >
                  <span className="relative block aspect-video overflow-hidden rounded-xl bg-night">
                    <Image src={item.thumbnail.src} alt="" fill sizes="76px" className="object-cover" />
                  </span>
                  <span className={`line-clamp-2 text-[13px] leading-snug font-bold ${on ? "text-ink" : "text-ink/75 group-hover:text-ink"}`}>{item.title}</span>
                  <span className="absolute inset-x-3 bottom-1 h-[3px] overflow-hidden rounded-full bg-ink/10" aria-hidden>
                    {on && (
                      <span
                        key={`${item.id}-${auto}`}
                        className={`block h-full origin-left rounded-full bg-gradient-to-r from-brand to-brand-bright ${auto ? "showcase-progress" : ""}`}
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
            className={`self-center ${roundBtn}`}
          >
            {userPaused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
