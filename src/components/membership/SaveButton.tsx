"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Bookmark, BookmarkPlus, X } from "lucide-react";

const glossRed =
  "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_8px_18px_-8px_rgb(215_25_32/0.8)]";

/**
 * Save / Watchlist button — "Liquid Glass" theme (Tailwind only).
 *
 * Saving needs a free DOT Punjab TV Club account (brief §06). Membership is
 * connected to the Laravel API in Phase 4, so for now the button explains
 * that and links to sign-up instead of pretending to save.
 *
 * The pop-up is a frosted glass card that springs open above the button.
 * It stays mounted (inert while closed) so it can animate in and out.
 */
export function SaveButton({
  kind = "story",
  title,
  variant = "icon",
  tone = "light",
  className = "",
  popupClassName = "",
}: {
  kind?: "story" | "video" | "watchlist";
  title: string;
  variant?: "icon" | "button";
  tone?: "light" | "dark";
  className?: string;
  /** Repositions the pop-up, e.g. to fit inside a narrow scrolling card. */
  popupClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const label = kind === "watchlist" ? `Save ${title} to watchlist` : `Save ${title}`;
  const dark = tone === "dark";

  const surface = open
    ? `${glossRed} ring-0`
    : dark
      ? "bg-white/10 text-white/85 ring-1 ring-white/20 backdrop-blur-md hover:bg-white hover:text-ink"
      : "bg-white text-ink/65 shadow-[inset_0_-2px_0_rgb(0_0_0/0.04),0_4px_12px_-6px_rgb(20_20_40/0.35)] ring-1 ring-black/[0.08] hover:text-brand hover:ring-brand/30";

  return (
    <div ref={ref} className={`relative ${className}`}>
      {variant === "icon" ? (
        <button
          type="button"
          aria-label={label}
          aria-expanded={open}
          aria-controls={id}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          className={`grid size-9 place-items-center rounded-full transition ${surface}`}
        >
          <Bookmark className={`size-[17px] ${open ? "fill-current" : ""}`} aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-bold transition ${surface}`}
        >
          <BookmarkPlus className="size-4" aria-hidden />
          {kind === "watchlist" ? "Save to Watchlist" : "Save"}
        </button>
      )}

      {/* ── Pop-up ─────────────────────────────────────────────── */}
      <div
        id={id}
        role="dialog"
        aria-label="Join free to save"
        aria-hidden={!open}
        inert={!open}
        className={`absolute right-0 bottom-full z-30 mb-3 w-72 origin-bottom-right rounded-[22px] bg-white/90 p-4 text-left text-ink shadow-[inset_0_1px_0_#fff,0_24px_50px_-20px_rgb(10_10_20/0.5),0_0_0_1px_rgb(0_0_0/0.06)] backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0"
        } ${popupClassName}`}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 grid size-7 place-items-center rounded-full text-ink/50 transition hover:bg-ink/5 hover:text-ink"
          aria-label="Close"
        >
          <X className="size-4" aria-hidden />
        </button>
        <div className="flex items-start gap-3 pr-6">
          <span className={`grid size-10 shrink-0 place-items-center rounded-2xl ${glossRed}`} aria-hidden>
            <Bookmark className="size-[18px] fill-current" />
          </span>
          <div>
            <p className="text-[15px] font-extrabold tracking-[-0.01em]">{kind === "watchlist" ? "Build your watchlist" : "Save it for later"}</p>
            <p className="mt-1 text-[13px] leading-snug text-ink/60">
              Join the DOT Punjab TV Club free to save stories, videos and movies across your devices.
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Link
            href="/membership"
            className={`relative inline-flex h-10 flex-1 items-center justify-center overflow-hidden rounded-full text-[13.5px] font-extrabold ${glossRed}`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
            <span className="relative">Join Free</span>
          </Link>
          <Link
            href="/membership#sign-in"
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full text-[13.5px] font-bold text-ink ring-1 ring-black/10 transition hover:bg-ink hover:text-white"
          >
            Sign in
          </Link>
        </div>
        {/* little tail */}
        <span aria-hidden className="absolute -bottom-1.5 right-4 size-3 rotate-45 rounded-[3px] bg-white/90 shadow-[2px_2px_0_0_rgb(0_0_0/0.04)]" />
      </div>
    </div>
  );
}