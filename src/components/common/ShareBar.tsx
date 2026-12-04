"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle, Share2 } from "lucide-react";
import { SocialGlyph } from "./SocialIcon";

/** Share buttons that open the real share dialogs of each service. */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const links = [
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <MessageCircle className="size-4" aria-hidden />, cls: "hover:bg-[#25d366]" },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <SocialGlyph platform="facebook" />, cls: "hover:bg-facebook" },
    { label: "Share on X", href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: <SocialGlyph platform="x" />, cls: "hover:bg-ink" },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Share this story">
      <span className="kicker mr-1 text-muted">Share</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${l.label} (opens in a new tab)`}
          className={`grid size-9 place-items-center rounded-full border border-line text-graphite transition-colors hover:border-transparent hover:text-white ${l.cls}`}
        >
          {l.icon}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Link copied" : "Copy link"}
        className="grid size-9 place-items-center rounded-full border border-line text-graphite transition-colors hover:border-ink hover:bg-ink hover:text-white"
      >
        {copied ? <Check className="size-4 text-green-600" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
      </button>
      <button
        type="button"
        onClick={nativeShare}
        aria-label="More sharing options"
        className="grid size-9 place-items-center rounded-full border border-line text-graphite transition-colors hover:border-ink hover:bg-ink hover:text-white sm:hidden"
      >
        <Share2 className="size-4" aria-hidden />
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
