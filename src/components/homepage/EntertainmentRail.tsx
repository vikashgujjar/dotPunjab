"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Headphones, Pause, Play } from "lucide-react";
import { T } from "@/components/i18n/T";
import { Rating } from "@/components/common/Rating";
import { SaveButton } from "@/components/membership/SaveButton";
import { glossRed, glossSweep, photoChip, roundBtn, sweep, zoom } from "./gloss";

type Entry = { id: number; title: string; image: string; href: string } & (
  | { kind: "movie"; rank: number; rating?: number }
  | { kind: "song"; rank: number; artist: string; listenUrl?: string }
  | { kind: "release"; artist: string; released: string }
);
export type RailColumn = { key: string; title: string; cta?: { href: string; label: string }; entries: Entry[] };

const INTERVAL = 7000; // ms per entry (brief: 5 to 10 seconds)
const STAGGER = 140; // ms between neighbouring columns, so the change runs across as a wave

/**
 * Seven equal columns (client correction 03). Each starts at No. 1 and steps
 * through its five entries, then loops; the poster, title, rating or artist and
 * links always change together because they are one entry.
 * Rotation stops on hover, keyboard focus, off screen and with the pause button
 * (WCAG 2.2.2), and never starts for reduced-motion users. The arrow under each
 * poster steps that column by hand. Renders two grid items: columns and controls.
 */
export function EntertainmentRail({
  columns,
  railClass,
  controlsClass,
}: {
  columns: RailColumn[];
  railClass: string;
  controlsClass: string;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [steps, setSteps] = useState<number[]>(() => columns.map(() => 0));
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [scroll, setScroll] = useState({ start: true, end: false, left: 0, size: 0.5 });

  const step = useCallback((i: number) => setSteps((s) => s.map((v, j) => (j === i ? v + 1 : v))), []);

  useEffect(() => {
    const el = rail.current;
    const ul = track.current;
    if (!el || !ul) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    const measure = () =>
      setScroll({
        start: ul.scrollLeft < 8,
        end: ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 8,
        left: ul.scrollLeft / ul.scrollWidth,
        size: ul.clientWidth / ul.scrollWidth,
      });
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    ul.addEventListener("scroll", measure, { passive: true });
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
      ro.disconnect();
      ul.removeEventListener("scroll", measure);
    };
  }, []);

  const running = !reduced && !hold && !paused && onScreen;
  const count = columns.length;
  useEffect(() => {
    if (!running) return;
    let wave: number[] = [];
    const timer = window.setInterval(() => {
      wave = Array.from({ length: count }, (_, i) => window.setTimeout(() => step(i), i * STAGGER));
    }, INTERVAL);
    return () => {
      window.clearInterval(timer);
      wave.forEach((t) => window.clearTimeout(t));
    };
  }, [running, count, step]);

  const slide = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: reduced ? "auto" : "smooth" });

  return (
    <>
      <div
        ref={rail}
        role="group"
        aria-label="Top 5 charts and new releases"
        className={`min-w-0 ${railClass}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false);
        }}
      >
        <ul
          ref={track}
          className="scroller -mx-4 -mt-4 -mb-9 auto-cols-[min(68vw,244px)] scroll-px-4 gap-4 px-4 pt-4 pb-9 lg:gap-5 lg:[mask-image:linear-gradient(90deg,transparent,#000_var(--fade-l),#000_calc(100%_-_var(--fade-r)),transparent)]"
          style={{ "--fade-l": scroll.start ? "0px" : "40px", "--fade-r": scroll.end ? "0px" : "56px" } as React.CSSProperties}
        >
          {columns.map((c, i) => (
            <li key={c.key} className="min-w-0">
              <Column column={c} step={steps[i]} onNext={() => step(i)} />
            </li>
          ))}
        </ul>
      </div>

      <div className={`flex items-center gap-4 ${controlsClass}`}>
        <span aria-hidden className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
          <span
            className="absolute inset-y-0 rounded-full bg-gradient-to-r from-brand to-brand-bright"
            style={{ left: `${scroll.left * 100}%`, width: `${scroll.size * 100}%` }}
          />
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={`${roundBtn} disabled:pointer-events-none disabled:opacity-40`}
            disabled={scroll.start}
            onClick={() => slide(-1)}
            aria-label="Previous columns"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          {!reduced && (
            <button
              type="button"
              className={roundBtn}
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play chart rotation" : "Pause chart rotation"}
            >
              {paused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
            </button>
          )}
          <button
            type="button"
            className={`${roundBtn} disabled:pointer-events-none disabled:opacity-40`}
            disabled={scroll.end}
            onClick={() => slide(1)}
            aria-label="Next columns"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}

function Column({ column, step, onNext }: { column: RailColumn; step: number; onNext: () => void }) {
  const { entries, title, cta } = column;
  const n = entries.length;
  const current = step % n;
  const entry = entries[current];
  const external = entry.kind === "release";
  const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const long = title.length > 20;

  return (
    <article
      data-column={column.key}
      className="flex h-full flex-col rounded-[24px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_26px_-20px_rgb(20_20_40/0.5)] ring-1 ring-black/[0.06]"
    >
      <header className="on-dark relative flex h-[58px] shrink-0 items-center overflow-hidden rounded-t-[24px] bg-ink pr-3 pl-9 text-white">
        <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
        <span aria-hidden className="absolute inset-y-0 -left-3 w-9 -skew-x-[18deg] bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_18px_rgb(215_25_32/0.6)]" />
        <h3 className={`relative font-display font-extrabold text-balance ${long ? "text-[0.98rem] leading-[1.15]" : "text-[1.3rem] leading-none"}`}>
          <T>{title}</T>
        </h3>
      </header>

      {/* Poster: the current entry over the one leaving; the next one is already loading. */}
      <div className="group relative aspect-[5/6] shrink-0 overflow-hidden bg-night">
        {entries.map((e, i) =>
          i === current || i === (current + 1) % n || i === (current + n - 1) % n ? (
            <Image
              key={e.id}
              src={e.image}
              alt=""
              fill
              sizes="244px"
              className={`object-cover !transition-[opacity,scale] duration-700 ${zoom} ${i === current ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
        <a href={entry.href} {...linkProps} tabIndex={-1} aria-hidden className="absolute inset-0">
          <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
          <span className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white/20 to-transparent" />
          <span className={glossSweep} />
          {external && (
            <span className={`absolute inset-0 m-auto grid size-14 place-items-center rounded-full ${glossRed}`}>
              <Play className="ml-0.5 size-5 fill-current" />
            </span>
          )}
        </a>
        <span className={`pointer-events-none absolute top-3 left-3 inline-flex h-8 items-center gap-1 rounded-full px-3 text-[12.5px] font-extrabold tabular-nums ${glossRed}`}>
          {entry.kind === "release" ? (
            <T>New</T>
          ) : (
            <>
              <T>No.</T> {entry.rank}
            </>
          )}
        </span>
        {entry.kind === "movie" && entry.rating != null && (
          <span aria-hidden className={`pointer-events-none absolute top-3 right-3 ${photoChip} !h-8 !text-[12.5px] !tracking-normal tabular-nums`}>
            <span className="text-[#f5a623]">★</span>
            {entry.rating.toFixed(1)}
          </span>
        )}
        {entry.kind === "release" && (
          <span className={`pointer-events-none absolute top-3 right-3 ${photoChip} !h-8`}>{entry.released}</span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col px-4 pt-3 pb-4">
        {/* Which of the entries is showing, and a button for the next one. */}
        <div className="flex items-center gap-1.5">
          {entries.map((e, i) => (
            <span
              key={e.id}
              aria-hidden
              className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? "w-5 bg-brand" : "w-1.5 bg-ink/15"}`}
            />
          ))}
          <button
            type="button"
            onClick={onNext}
            aria-label={`${title}: show the next one`}
            className="ml-auto grid size-7 place-items-center rounded-full text-ink/65 ring-1 ring-black/10 transition hover:bg-ink hover:text-white"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>

        <div key={entry.id} className="group mt-2 transition duration-500 starting:translate-y-1.5 starting:opacity-0">
          <h4 className="line-clamp-2 flex min-h-[2.3em] items-center font-display text-[1.25rem] leading-[1.15] font-extrabold tracking-[-0.005em] text-ink">
            {external ? (
              <a href={entry.href} {...linkProps} className={sweep}>
                {entry.title}
              </a>
            ) : (
              <Link href={entry.href} className={sweep}>
                {entry.title}
              </Link>
            )}
          </h4>
          <div className="mt-1.5 flex h-9 items-center justify-between gap-2">
            {entry.kind === "movie" ? (
              <>
                <Rating value={entry.rating} size="size-[17px]" />
                <SaveButton
                  kind="watchlist"
                  title={entry.title}
                  className="!static ml-auto"
                  popupClassName="!right-3 !left-3 !bottom-[7.25rem] !w-auto"
                />
              </>
            ) : (
              <>
                <span className="truncate text-[14px] font-semibold text-muted">{entry.artist}</span>
                {entry.kind === "song" && entry.listenUrl && (
                  <a
                    href={entry.listenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Listen to ${entry.title} by ${entry.artist} (opens in a new tab)`}
                    className="grid size-9 shrink-0 place-items-center rounded-full text-ink/65 ring-1 ring-black/[0.08] transition hover:bg-brand hover:text-white"
                  >
                    <Headphones className="size-[17px]" aria-hidden />
                  </a>
                )}
              </>
            )}
          </div>
        </div>

        {cta ? (
          <Link href={cta.href} className={pill}>
            <PillContent label={cta.label} />
          </Link>
        ) : (
          <a
            href={entry.href}
            {...linkProps}
            aria-label={`Watch music video: ${entry.title} (opens in a new tab)`}
            className={pill}
          >
            <PillContent label="Watch music video" />
          </a>
        )}
      </div>
    </article>
  );
}

const pill = `group/cta relative mt-3 flex h-10 items-center justify-between gap-2 overflow-hidden rounded-full pr-1 pl-4 text-[13.5px] font-extrabold ${glossRed}`;

function PillContent({ label }: { label: string }) {
  return (
    <>
      <span className="relative">
        <T>{label}</T>
      </span>
      <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-white/20" aria-hidden>
        <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-0.5" />
      </span>
    </>
  );
}
