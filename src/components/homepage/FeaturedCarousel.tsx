"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Article } from "@/types/content";
import { T, ArticleTitle } from "@/components/i18n/T";
import { ArticleLink } from "@/components/i18n/ArticleLink";

const INTERVAL = 7000; // ms per slide
const TICK = 100;

/** Card positions in the deck: front, 1st behind, 2nd behind, hidden. */
const DECK = [
  { card: "z-30 translate-x-0 scale-100 rotate-0", veil: "opacity-0" },
  { card: "z-20 translate-x-[20%] scale-[0.9] rotate-[2.5deg]", veil: "opacity-40" },
  { card: "z-10 translate-x-[36%] scale-[0.8] rotate-[5deg]", veil: "opacity-70" },
];
const DECK_HIDDEN = { card: "z-0 translate-x-[46%] scale-[0.7] rotate-[7deg] opacity-0", veil: "opacity-100" };

const roundBtn =
  "grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink shadow-[inset_0_-2px_0_rgb(0_0_0/0.04),0_6px_16px_-8px_rgb(20_20_40/0.35)] ring-1 ring-black/[0.07] transition hover:-translate-y-0.5 hover:bg-ink hover:text-white";
const glossRed =
  "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_10px_24px_-10px_rgb(215_25_32/0.8)]";
const sweep =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_3px]";
const pad = (i: number) => String(i).padStart(2, "0");

/**
 * Featured carousel — "Editorial Deck", light theme (Tailwind only).
 *  - Right: the stories as a 3D deck of glossy photo cards; the next ones
 *    peek out behind, the deck shuffles on every change, and clicking a
 *    peeking card brings it to the front.
 *  - Left: the story set like a magazine page — giant outlined number,
 *    chip, display headline, glossy "Read story", segmented progress,
 *    controls and a "Next up" preview.
 *  - Autoplay pauses on hover, keyboard focus and the pause button; off for
 *    reduced-motion users. Swipe the deck on touch.
 */
export function FeaturedCarousel({ slides }: { slides: Article[] }) {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const running = n > 1 && !hold && !paused && !reduced;
  const go = useCallback((i: number) => {
    setIndex(((i % n) + n) % n);
    setElapsed(0);
  }, [n]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((e) => e + TICK), TICK);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (elapsed >= INTERVAL) go(index + 1);
  }, [elapsed, index, go]);

  if (n === 0) return null;
  const progress = reduced || paused ? 1 : Math.min(elapsed / INTERVAL, 1);
  const next = slides[(index + 1) % n];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Top stories"
      className="grid min-w-0 items-center gap-7 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-8 xl:gap-12"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false);
      }}
    >
      {/* ── Deck (right on desktop, first on mobile) ───────────── */}
      <div
        className="relative order-1 aspect-[5/4] w-full touch-pan-y select-none md:order-2"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        {/* soft red halo behind the deck */}
        <div aria-hidden className="absolute -inset-6 rounded-[48px] bg-[radial-gradient(50%_50%_at_45%_55%,rgb(215_25_32/0.16),transparent_70%)] blur-2xl" />

        {slides.map((a, i) => {
          const k = (i - index + n) % n;
          const pos = DECK[k] ?? DECK_HIDDEN;
          const front = k === 0;
          const body = (
            <>
              <Image
                src={a.image.src}
                alt={front ? a.image.alt : ""}
                fill
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                sizes="(min-width: 1280px) 460px, (min-width: 768px) 45vw, 90vw"
                className={`object-cover transition-transform ease-linear ${front && !reduced ? "scale-110 duration-[9000ms]" : "scale-100 duration-700"}`}
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span aria-hidden className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/25 to-transparent" />
              <span aria-hidden className={`absolute inset-0 bg-white transition-opacity duration-700 ${pos.veil}`} />
              <span
                aria-hidden
                className="absolute top-4 left-4 inline-flex h-8 items-center gap-2 rounded-full bg-white/85 px-3 text-[11px] font-extrabold tracking-[0.14em] text-ink uppercase shadow-[0_6px_16px_-8px_rgb(0_0_0/0.4)] ring-1 ring-white backdrop-blur-md"
              >
                <span className="relative flex size-2">
                  {front && i === 0 && <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />}
                  <span className="relative inline-flex size-2 rounded-full bg-brand" />
                </span>
                <T>{i === 0 ? "Top Story" : "Featured"}</T>
              </span>
              <span
                aria-hidden
                className={`absolute right-4 bottom-4 grid size-12 place-items-center rounded-full transition-all duration-500 ${
                  front ? `scale-100 opacity-100 ${glossRed}` : "scale-50 opacity-0"
                }`}
              >
                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </>
          );
          return (
            <div
              key={a.id}
              aria-hidden={!front}
              className={`absolute inset-y-0 left-0 w-[78%] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${pos.card}`}
            >
              <div className="relative size-full overflow-hidden rounded-[28px] bg-ink/5 shadow-[0_40px_70px_-35px_rgb(20_20_40/0.55),0_0_0_1px_rgb(255_255_255)] ring-1 ring-black/5">
                {front ? (
                  <ArticleLink article={a} className="group block size-full" tabIndex={-1}>
                    {body}
                  </ArticleLink>
                ) : (
                  <button type="button" tabIndex={-1} onClick={() => go(i)} className="block size-full cursor-pointer">
                    {body}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Editorial text (left on desktop) ───────────────────── */}
      <div className="relative order-2 min-w-0 md:order-1">
        {/* giant outlined number */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-10 -left-2 font-display text-[7.5rem] leading-none font-black text-transparent select-none [-webkit-text-stroke:1.5px_rgb(215_25_32/0.22)] lg:-top-14 lg:text-[9.5rem]"
        >
          {pad(index + 1)}
        </span>

        {/* captions stacked in one grid cell → no layout jump */}
        <div className="relative grid">
          {slides.map((a, i) => {
            const on = i === index;
            const H = i === 0 ? "h2" : "h3";
            return (
              <div
                key={a.id}
                lang={a.language}
                inert={!on}
                aria-hidden={!on}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${n}`}
                className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out ${
                  on ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-3 opacity-0"
                }`}
              >
                <p className="flex items-center gap-2 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase">
                  <span aria-hidden className="h-[3px] w-6 -skew-x-[14deg] rounded-sm bg-gradient-to-r from-[#ff4a4f] to-brand" />
                  <T>{i === 0 ? "Top Story" : "Featured"}</T>
                </p>
                <ArticleLink article={a} className="group mt-3 block">
                  <H className="font-display text-[2rem] leading-[1.02] font-extrabold tracking-[-0.02em] text-ink sm:text-[2.4rem] lg:text-[2.1rem] xl:text-[2.75rem]">
                    <span className={sweep}>
                      <ArticleTitle article={a} />
                    </span>
                  </H>
                  <span className={`mt-5 inline-flex h-11 items-center gap-2 rounded-full pr-1.5 pl-5 text-[14px] font-extrabold ${glossRed}`}>
                    <T>Read story</T>
                    <span className="grid size-8 place-items-center rounded-full bg-white/20" aria-hidden>
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </span>
                </ArticleLink>
              </div>
            );
          })}
        </div>

        {n > 1 && (
          <>
            {/* progress + controls */}
            <div className="mt-7 flex items-center gap-4">
              <div className="flex flex-1 items-center gap-1.5" aria-hidden>
                {slides.map((a, i) => (
                  <span key={a.id} className="h-1 max-w-16 flex-1 overflow-hidden rounded-full bg-ink/10">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-brand to-brand-bright transition-[width] duration-100 ease-linear"
                      style={{ width: i === index ? `${progress * 100}%` : i < index ? "100%" : "0%" }}
                    />
                  </span>
                ))}
                <span className="ml-2 font-display text-sm font-extrabold text-ink/40 tabular-nums">
                  <span className="text-ink">{pad(index + 1)}</span> / {pad(n)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className={roundBtn} onClick={() => go(index - 1)} aria-label="Previous story">
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  className={roundBtn}
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  aria-pressed={paused}
                >
                  {paused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
                </button>
                <button type="button" className={roundBtn} onClick={() => go(index + 1)} aria-label="Next story">
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </div>
            </div>

            {/* next up */}
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="group mt-4 flex w-full items-center gap-3 rounded-2xl bg-white/70 p-2 pr-4 text-left shadow-[inset_0_1px_0_#fff,0_8px_20px_-14px_rgb(20_20_40/0.4)] ring-1 ring-black/[0.06] backdrop-blur-md transition hover:bg-white hover:ring-brand/25"
            >
              <span className="relative h-11 w-14 shrink-0 overflow-hidden rounded-xl bg-ink/5">
                <Image src={next.image.src} alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] font-extrabold tracking-[0.16em] text-ink/40 uppercase">
                  <T>Next up</T>
                </span>
                <span className="block truncate text-[13.5px] font-bold text-ink">
                  <ArticleTitle article={next} />
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-ink/40 transition group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
            </button>
          </>
        )}
      </div>
    </div>
  );
}