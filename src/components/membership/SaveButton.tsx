"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Bookmark, BookmarkPlus, X } from "lucide-react";

/**
 * Save / Watchlist button.
 *
 * Saving needs a free Dot Punjab Club account (brief §06). Membership is
 * connected to the Laravel API in Phase 4, so for now the button explains
 * that and links to sign-up instead of pretending to save.
 */
export function SaveButton({
  kind = "story",
  title,
  variant = "icon",
  tone = "light",
  className = "",
}: {
  kind?: "story" | "video" | "watchlist";
  title: string;
  variant?: "icon" | "button";
  tone?: "light" | "dark";
  className?: string;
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

  const label =
    kind === "watchlist" ? `Save ${title} to watchlist` : `Save ${title}`;
  const dark = tone === "dark";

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
          className={`icon-btn size-9 ${
            dark ? "text-white/80 hover:bg-white/10 hover:text-white" : "text-muted hover:bg-mist hover:text-ink"
          }`}
        >
          <Bookmark className="size-[18px]" aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className={`btn btn-sm ${dark ? "btn-outline-light" : "btn-outline"}`}
        >
          <BookmarkPlus className="size-4" aria-hidden />
          {kind === "watchlist" ? "Save to Watchlist" : "Save"}
        </button>
      )}

      {open && (
        <div
          id={id}
          role="dialog"
          aria-label="Join free to save"
          className="absolute right-0 bottom-full z-30 mb-2 w-64 rounded-sm border border-line bg-white p-4 text-left text-ink shadow-xl shadow-black/20 motion-safe:animate-fade-up"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 grid size-7 place-items-center rounded-sm text-muted hover:bg-mist"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden />
          </button>
          <p className="pr-6 text-sm font-bold">
            {kind === "watchlist" ? "Build your watchlist" : "Save it for later"}
          </p>
          <p className="mt-1 text-[13px] leading-snug text-muted">
            Join the Dot Punjab Club free to save stories, videos and movies across your devices.
          </p>
          <div className="mt-3 flex gap-2">
            <Link href="/membership" className="btn btn-primary btn-sm flex-1">
              Join Free
            </Link>
            <Link href="/membership#sign-in" className="btn btn-outline btn-sm flex-1">
              Sign in
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
