"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { T } from "@/components/i18n/T";
import { glossRed, roundBtn } from "@/components/homepage/gloss";

/**
 * Horizontal track for the Top 5 cards (client correction 10): swipe on touch
 * screens, arrows everywhere, and buttons that jump to a group of cards.
 * `index` is the position of the group's first card.
 */
export function Top5Rail({ groups, children }: { groups: { label: string; index: number }[]; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: true, end: false, group: 0 });

  useEffect(() => {
    const ul = track.current;
    if (!ul) return;
    const measure = () => {
      const left = (i: number) => (ul.children[i] as HTMLElement | undefined)?.offsetLeft ?? 0;
      const end = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 8;
      const at = ul.scrollLeft + left(0) + 24;
      const passed = groups.filter((g) => left(g.index) <= at).length - 1;
      setView({ start: ul.scrollLeft < 8, end, group: end ? groups.length - 1 : Math.max(0, passed) });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    ul.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      ul.removeEventListener("scroll", measure);
    };
  }, [groups]);

  const behavior = (): ScrollBehavior => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  const slide = (dir: 1 | -1) => {
    const ul = track.current;
    ul?.scrollBy({ left: dir * ul.clientWidth * 0.8, behavior: behavior() });
  };
  const jump = (index: number) => {
    const ul = track.current;
    if (!ul) return;
    const card = (i: number) => (ul.children[i] as HTMLElement).offsetLeft;
    ul.scrollTo({ left: card(index) - card(0), behavior: behavior() });
  };

  const arrow = `${roundBtn} disabled:pointer-events-none disabled:opacity-40`;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Jump to charts"
          className="flex gap-1 rounded-full bg-white p-1.5 shadow-[inset_0_-2px_0_rgb(0_0_0/0.03),0_10px_24px_-14px_rgb(20_20_40/0.4)] ring-1 ring-black/[0.07]"
        >
          {groups.map((g, i) => (
            <button
              key={g.label}
              type="button"
              onClick={() => jump(g.index)}
              aria-current={view.group === i ? "true" : undefined}
              className={`min-h-9 rounded-full px-3 text-[13px] font-extrabold whitespace-nowrap transition sm:px-5 sm:text-sm ${
                view.group === i ? glossRed : "text-ink/75 hover:bg-ink/5 hover:text-ink"
              }`}
            >
              <T>{g.label}</T>
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={`${arrow} max-sm:hidden`} disabled={view.start} onClick={() => slide(-1)} aria-label="Previous charts">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={`${arrow} max-sm:hidden`} disabled={view.end} onClick={() => slide(1)} aria-label="Next charts">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        aria-label="Top 5 charts and new song releases"
        className="scroller relative -mx-4 auto-cols-[min(84vw,380px)] scroll-px-4 gap-4 px-4 pt-3 pb-9 lg:auto-cols-[calc((100%_-_3rem)/2.4)] lg:gap-5 xl:auto-cols-[calc((100%_-_3.75rem)/3.15)]"
      >
        {children}
      </ul>
      {/* Phones: arrows under the cards, where the thumb is */}
      <div className="-mt-3 flex justify-center gap-3 sm:hidden">
        <button type="button" className={arrow} disabled={view.start} onClick={() => slide(-1)} aria-label="Previous charts">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" className={arrow} disabled={view.end} onClick={() => slide(1)} aria-label="Next charts">
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
