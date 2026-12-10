import { cacheLife } from "next/cache";
import type { Video } from "@/types/content";
import { youtubeChannelId } from "@/lib/site";

/**
 * Newest uploads of the official YouTube channel (client corrections 04 and 05),
 * read from YouTube's public channel feeds: no API key and no login. YouTube keeps
 * two automatic playlists per channel, one for long-form videos (UULF…) and one for
 * Shorts (UUSH…); each feed lists the 15 newest with title, description, date and
 * thumbnail (the feed has no durations).
 *
 * Returns null when no channel is set or YouTube cannot be reached; the homepage
 * then shows its stored videos instead.
 */
export async function getYouTubeUploads(format: Video["format"]): Promise<Video[] | null> {
  "use cache";
  // New uploads appear within about 15 minutes.
  cacheLife({ stale: 300, revalidate: 900, expire: 86400 });

  if (!youtubeChannelId || !/^UC[\w-]{22}$/.test(youtubeChannelId)) return null;
  const playlist = (format === "long" ? "UULF" : "UUSH") + youtubeChannelId.slice(2);
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${playlist}`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const entries = (await res.text()).split("<entry>").slice(1);
    const videos = await Promise.all(entries.map((xml, i) => toVideo(xml, format, i)));
    return videos
      .filter((v): v is Video => v !== null)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  } catch (error) {
    console.warn(`YouTube ${format} feed unavailable:`, error instanceof Error ? error.message : error);
    return null;
  }
}

async function toVideo(xml: string, format: Video["format"], i: number): Promise<Video | null> {
  const tag = (name: string) => decode(xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? "");
  const id = tag("yt:videoId");
  const title = tag("title");
  const published = new Date(tag("published"));
  if (!/^[\w-]{11}$/.test(id) || !title || Number.isNaN(published.getTime())) return null;
  return {
    id: (format === "long" ? 910_000 : 920_000) + i,
    slug: id,
    format,
    platform: "youtube",
    title,
    thumbnail: { src: await thumbnail(id), alt: title },
    postUrl: format === "long" ? `https://www.youtube.com/watch?v=${id}` : `https://www.youtube.com/shorts/${id}`,
    // Privacy-enhanced player: no YouTube cookies until the visitor presses play.
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    category: "",
    language: "en",
    publishedAt: published.toISOString(),
    available: true,
    description: intro(tag("media:description")),
  };
}

/** The large thumbnail when the upload has one, otherwise the standard one. */
async function thumbnail(id: string) {
  const large = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const ok = await fetch(large, { method: "HEAD", signal: AbortSignal.timeout(4000) }).then((r) => r.ok, () => false);
  return ok ? large : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** First paragraph of the YouTube description, without links, cut at a word. */
function intro(text: string) {
  const first = text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim())
    .find((p) => p.length > 20);
  if (!first) return undefined;
  return first.length <= 220 ? first : `${first.slice(0, 220).replace(/\s+\S*$/, "")}…`;
}

function decode(s: string) {
  const named: Record<string, string> = { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" };
  return s
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(lt|gt|quot|apos|amp));/gi, (_, dec, hex, name) =>
      name ? named[name.toLowerCase()] : String.fromCodePoint(dec ? Number(dec) : parseInt(hex, 16)),
    )
    .trim();
}
