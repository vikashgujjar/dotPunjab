import type { Video } from "@/types/content";

/**
 * Muted, looping autoplay preview for a reel card. Only YouTube allows a
 * site to autoplay its embeds (muted); Instagram and Facebook embeds cannot
 * autoplay, so those reels keep their thumbnail. Returns null when there is
 * no usable YouTube embed URL.
 */
export function mutedPreviewUrl(video: Video): string | null {
  if (!video.available || video.platform !== "youtube" || !video.embedUrl) return null;
  try {
    const url = new URL(video.embedUrl);
    if (!/(^|\.)youtube(-nocookie)?\.com$/.test(url.hostname)) return null;
    const id = url.pathname.split("/").filter(Boolean).pop();
    if (!id || !url.pathname.includes("/embed/")) return null;
    url.search = "";
    const params = { autoplay: "1", mute: "1", playsinline: "1", loop: "1", playlist: id, controls: "0", rel: "0", disablekb: "1" };
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    return url.toString();
  } catch {
    return null;
  }
}

/** Autoplay is skipped for reduced-motion users and on data-saver connections. */
export function canAutoplayPreviews(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !conn?.saveData;
}
