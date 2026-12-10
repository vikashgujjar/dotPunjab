"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Article } from "@/types/content";
import { T, ArticleTitle } from "@/components/i18n/T";
import { ArticleLink } from "@/components/i18n/ArticleLink";
import { categories } from "@/lib/site";
import { glossRed, glossSweep, photoChip, roundBtn, sweep, zoom } from "./gloss";

const INTERVAL = 5000; // ms per step
const GAP = 20; // px between cards (gap used in the offsets below)
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * DOT Punjab Headlines (client correction 02): vertical news cards for Punjab,
 * India, World and Entertainment in an endless horizontal loop.
 *  - Each card holds its photo, category label, bold headline and a link to
 *    the full story; the lead story keeps its "Top Story" chip.
 *  - Endless without cloned cards: every card gets an offset from the current
 *    one, and a card that leaves on the left rejoins the queue on the right
 *    while it is out of sight.
 *  - Moves by itself; pauses on hover, keyboard focus, off screen and with the
 *    pause button (WCAG 2.2.2); still for reduced-motion users. Swipe or drag.
 *  - Cards out of view are inert, so Tab never lands on a hidden link.
 */
export function HeadlinesCarousel({ stories, leadId }: { stories: Article[]; leadId?: number }) {
  const n = stories.length;
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [perView, setPerView] = useState(3);
  const viewport = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    // How many cards fit completely: the others are inert.
    const ro = new ResizeObserver(() => {
      const card = el.querySelector<HTMLElement>("[data-card]");
      if (card) setPerView(Math.max(1, Math.floor((el.clientWidth + GAP + 2) / (card.offsetWidth + GAP))));
    });
    ro.observe(el);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const go = useCallback((step: number) => setIndex((i) => (((i + step) % n) + n) % n), [n]);

  if (n === 0) return null;
  const loops = n > perView;
  const auto = loops && !reduced;
  const running = auto && !hold && !paused && onScreen;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="News slideshow"
      className="min-w-0"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false);
      }}
    >
      <div
        ref={viewport}
        className="relative -mx-4 touch-pan-y overflow-hidden px-4 pt-1 pb-9 select-none md:mx-0 md:px-0"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          dragged.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (loops && Math.abs(dx) > 40) {
            dragged.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => (startX.current = null)}
        onClickCapture={(e) => {
          // A drag is not a click on the card under the pointer.
          if (dragged.current) {
            e.preventDefault();
            e.stopPropagation();
            dragged.current = false;
          }
        }}
      >
        <ul className="relative aspect-[var(--deck)] [--deck:100/122] [--w:78%] sm:[--deck:100/72] sm:[--w:46%] md:[--deck:100/98] md:[--w:66%] lg:[--deck:100/72] lg:[--w:calc((100%_-_20px)/2)] xl:[--deck:100/53] xl:[--w:calc((100%_-_40px)/3)]">
          {stories.map((a, i) => {
            // Offset from the current card, wrapped to -2 … n-3.
            let k = (i - index + n) % n;
            if (loops && k > n - 3) k -= n;
            const shown = k >= 0 && k < perView;
            // Only cards at or next to the visible area glide; the rest jump, unseen.
            const glide = k >= -1 && k <= perView + 1;
            return (
              <li
                key={a.id}
                data-card
                inert={!shown}
                style={{ transform: `translate3d(calc(${k} * (100% + ${GAP}px)), 0, 0)` }}
                className={`absolute inset-y-0 left-0 w-[var(--w)] ${
                  glide ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" : ""
                }`}
              >
                <StoryCard article={a} lead={a.id === leadId} eager={i < 3} />
              </li>
            );
          })}
        </ul>
      </div>

      {loops && (
        <div className="flex items-center gap-4">
          <div className="flex flex-1 items-center gap-1.5" aria-hidden>
            {stories.map((a, i) => (
              <span key={a.id} className="h-1 max-w-12 flex-1 overflow-hidden rounded-full bg-ink/10">
                {i === index && (
                  <span
                    key={`${index}-${auto}`}
                    className={`block h-full origin-left rounded-full bg-gradient-to-r from-brand to-brand-bright ${auto ? "showcase-progress" : ""}`}
                    style={auto ? { animationDuration: `${INTERVAL}ms`, animationPlayState: running ? "running" : "paused" } : undefined}
                    onAnimationEnd={auto ? () => go(1) : undefined}
                  />
                )}
              </span>
            ))}
            <span className="ml-2 font-display text-sm font-extrabold text-muted tabular-nums">
              <span className="text-ink">{pad(index + 1)}</span> / {pad(n)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className={roundBtn} onClick={() => go(-1)} aria-label="Previous story">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            {auto && (
              <button
                type="button"
                className={roundBtn}
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              >
                {paused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
              </button>
            )}
            <button type="button" className={roundBtn} onClick={() => go(1)} aria-label="Next story">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** One vertical news card: the whole card links to the story. */
function StoryCard({ article, lead, eager }: { article: Article; lead: boolean; eager: boolean }) {
  return (
    <ArticleLink
      article={article}
      draggable={false}
      className="group relative block size-full overflow-hidden rounded-[24px] bg-ink text-white shadow-[0_24px_34px_-24px_rgb(20_20_40/0.75)] ring-1 ring-black/5"
    >
      <Image
        src={article.image.portraitSrc ?? article.image.src}
        alt={article.image.alt}
        fill
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={lead ? "high" : "auto"}
        sizes="(min-width: 1280px) 290px, (min-width: 1024px) 320px, (min-width: 640px) 46vw, 78vw"
        className={`object-cover ${zoom}`}
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 via-40% to-transparent to-75%" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white/20 to-transparent" />
      <span aria-hidden className={glossSweep} />

      <span className="absolute top-4 left-4 flex flex-wrap items-center gap-2 pr-4">
        <span className={photoChip}>
          <span aria-hidden className="size-2 rounded-full bg-brand" />
          <T>{categories[article.category].name}</T>
        </span>
        {lead && (
          <span className={`inline-flex h-7 items-center rounded-full px-2.5 text-[10.5px] font-extrabold tracking-[0.12em] uppercase ${glossRed}`}>
            <T>Top Story</T>
          </span>
        )}
      </span>

      <span className="absolute inset-x-0 bottom-0 flex flex-col items-start p-5">
        <h3 className="line-clamp-5 font-display text-[1.5rem] leading-[1.1] font-extrabold tracking-[-0.01em] text-balance drop-shadow">
          <span className={sweep}>
            <ArticleTitle article={article} />
          </span>
        </h3>
        <span className={`mt-4 inline-flex h-9 items-center gap-2 rounded-full pr-1 pl-4 text-[13px] font-extrabold ${glossRed}`}>
          <T>Read story</T>
          <span className="grid size-7 place-items-center rounded-full bg-white/20" aria-hidden>
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </span>
      </span>
    </ArticleLink>
  );
}
