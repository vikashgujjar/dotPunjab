import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getAllArticleParams, getAllMovies, getAllSongs, getLongVideos } from "@/services/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string) => new URL(p, site.url).toString();
  const staticPaths = [
    "/", "/breaking-news", "/punjab", "/india", "/world", "/entertainment", "/watch", "/reels", "/opinion",
    "/membership", "/about", "/contact", "/advertise", "/privacy", "/terms", "/corrections",
  ];
  const [articles, movies, songs, videos] = await Promise.all([
    getAllArticleParams(),
    getAllMovies(),
    getAllSongs(),
    getLongVideos(),
  ]);
  return [
    ...staticPaths.map((p) => ({ url: u(p) })),
    ...articles.map((a) => ({ url: u(`/${a.category}/${a.slug}`) })),
    ...movies.map((m) => ({ url: u(`/entertainment/movies/${m.slug}`) })),
    ...songs.map((s) => ({ url: u(`/entertainment/songs/${s.slug}`) })),
    ...videos.map((v) => ({ url: u(`/watch/${v.slug}`) })),
  ];
}
