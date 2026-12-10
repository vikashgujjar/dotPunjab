import { cacheLife } from "next/cache";
import type {
  AdPage,
  AdSlotId,
  Advertisement,
  Article,
  CategorySlug,
  ChartLanguage,
  WeeklyPicks,
} from "@/types/content";
import { articles } from "@/data/articles";
import { breakingItems } from "@/data/breaking";
import { advertisements } from "@/data/ads";
import { charts, movies, punjabiReleases, songs, weeklyPickIds, WEEK_LABEL, WEEK_START } from "@/data/entertainment";
import { longVideos, shorts } from "@/data/videos";
import { homepageSections } from "@/data/homepage";

/**
 * Content service layer.
 *
 * Every page and component gets its data from these functions only. Today
 * they read the local demo data in src/data; in Phase 4 each function body
 * is replaced by a call to the Laravel REST API (documentation/04-api-design.md)
 * with the same return types, so no component needs to change.
 *
 * Functions that depend on the current time (breaking-news expiry, ad
 * scheduling) are cached for minutes, mirroring the production plan where
 * the Laravel scheduler revalidates these tags at every start/end boundary.
 */

const byNewest = (a: Article, b: Article) => b.publishedAt.localeCompare(a.publishedAt);
const englishFirst = (list: Article[]) => list.filter((a) => a.language === "en");

/* ------------------------------- News -------------------------------- */

export async function getFeatured() {
  const list = englishFirst(articles).filter((a) => a.isFeatured).sort(byNewest);
  return { hero: list[0], supporting: list.slice(1, 3) };
}

export async function getLatest(limit = 5, exclude: number[] = []) {
  return englishFirst(articles)
    .filter((a) => !exclude.includes(a.id))
    .sort(byNewest)
    .slice(0, limit);
}

export async function getArticlesByCategory(
  category: CategorySlug,
  opts: { subcategory?: string; limit?: number } = {},
) {
  let list =
    category === "breaking-news"
      ? articles.filter((a) => a.isBreaking)
      : articles.filter((a) => a.category === category);
  list = englishFirst(list);
  if (opts.subcategory) list = list.filter((a) => a.subcategory === opts.subcategory);
  list = list.sort(byNewest);
  return opts.limit ? list.slice(0, opts.limit) : list;
}

export async function getArticlesByTag(tag: string) {
  return articles
    .filter((a) => a.tags.some((t) => t.toLowerCase() === tag.toLowerCase()))
    .sort(byNewest);
}

export async function getArticle(category: string, slug: string) {
  return articles.find((a) => a.category === category && a.slug === slug);
}

export async function getAllArticleParams() {
  return articles.map((a) => ({ category: a.category, slug: a.slug }));
}

export async function getRelated(article: Article, limit = 3) {
  return englishFirst(articles)
    .filter((a) => a.id !== article.id)
    .map((a) => ({
      a,
      score:
        (a.category === article.category ? 2 : 0) +
        a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score || byNewest(x.a, y.a))
    .slice(0, limit)
    .map((x) => x.a);
}

export async function searchArticles(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return articles
    .filter((a) =>
      [a.title, a.summary, a.subcategory ?? "", ...a.tags].join(" ").toLowerCase().includes(q),
    )
    .sort(byNewest);
}

/* ---------------------- Time-dependent content ----------------------- */

export async function getBreaking() {
  "use cache";
  cacheLife("minutes");
  const now = Date.now();
  return breakingItems.filter(
    (b) => Date.parse(b.startsAt) <= now && Date.parse(b.expiresAt) > now,
  );
}

/**
 * The banner booked in the admin panel (Advertising > Ad banners). Returns
 * undefined when the admin API is not configured or cannot be reached.
 */
async function getBookedAd(
  slot: AdSlotId,
  page: AdPage,
  category?: CategorySlug,
): Promise<Advertisement | null | undefined> {
  const base = process.env.API_URL;
  if (!base) return undefined;
  const query = new URLSearchParams({ slot, page, ...(category && { category }) });
  try {
    const res = await fetch(`${base}/advertisements?${query}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return ((await res.json()) as { data: Advertisement | null }).data;
  } catch (error) {
    console.warn(`Ad ${slot}/${page}: admin API unavailable, using the demo bookings.`, error instanceof Error ? error.message : error);
    return undefined;
  }
}

/**
 * Picks the ad for one slot on one page. Returns null when nothing is
 * booked, so the slot is not rendered (brief §10: hide unbooked slots).
 * Bookings come from the admin panel; the demo bookings are only a stand-in
 * while it is unreachable (remove them with the demo data before launch).
 */
export async function getAd(
  slot: AdSlotId,
  page: AdPage,
  category?: CategorySlug,
): Promise<Advertisement | null> {
  "use cache";
  cacheLife("minutes");
  const booked = await getBookedAd(slot, page, category);
  if (booked !== undefined) return booked;
  const now = Date.now();
  const eligible = advertisements.filter(
    (ad) =>
      ad.slot === slot &&
      ad.status === "active" &&
      ad.pages.includes(page) &&
      (!ad.categories || (category && ad.categories.includes(category))) &&
      Date.parse(ad.startsAt) <= now &&
      Date.parse(ad.endsAt) > now,
  );
  return eligible[0] ?? null;
}

/* --------------------------- Entertainment --------------------------- */

export async function getWeeklyPicks(): Promise<WeeklyPicks> {
  return {
    weekStart: WEEK_START,
    weekLabel: WEEK_LABEL,
    punjabi: movies.find((m) => m.id === weeklyPickIds.punjabi)!,
    hindi: movies.find((m) => m.id === weeklyPickIds.hindi)!,
    english: movies.find((m) => m.id === weeklyPickIds.english)!,
  };
}

export async function getCharts() {
  return { weekLabel: WEEK_LABEL, charts };
}

/** The five newest Punjabi releases, newest first. Future dates stay hidden until release day. */
export async function getLatestPunjabiReleases() {
  "use cache";
  cacheLife("minutes");
  const now = Date.now();
  return punjabiReleases
    .filter((r) => Date.parse(`${r.releasedAt}T00:00:00+05:30`) <= now)
    .sort((a, b) => b.releasedAt.localeCompare(a.releasedAt))
    .slice(0, 5);
}

export async function getChart(language: ChartLanguage) {
  return charts[language];
}

export async function getMovie(slug: string) {
  return movies.find((m) => m.slug === slug);
}

export async function getMovieRank(id: number) {
  for (const lang of Object.keys(charts) as ChartLanguage[]) {
    const e = charts[lang].movies.find((x) => x.item.id === id);
    if (e) return e.rank;
  }
  return undefined;
}

export async function getSong(slug: string) {
  return songs.find((s) => s.slug === slug);
}

export async function getSongRank(id: number) {
  for (const lang of Object.keys(charts) as ChartLanguage[]) {
    const e = charts[lang].songs.find((x) => x.item.id === id);
    if (e) return e.rank;
  }
  return undefined;
}

export async function getAllMovies() {
  return movies;
}

export async function getAllSongs() {
  return songs;
}

/* ------------------------------- Video ------------------------------- */

export async function getShorts(platform?: string) {
  const list = [...shorts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return platform ? list.filter((v) => v.platform === platform) : list;
}

export async function getLongVideos(limit?: number) {
  const list = [...longVideos].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? list.slice(0, limit) : list;
}

export async function getVideo(slug: string) {
  return [...longVideos, ...shorts].find((v) => v.slug === slug);
}

/* ------------------------------ Homepage ----------------------------- */

export async function getHomepageSections() {
  return homepageSections.filter((s) => s.visible).sort((a, b) => a.order - b.order);
}

/* --------------------------- Language variants -------------------------- */

/**
 * Attach `variants`: the headline and link of the story itself plus every
 * editor-linked translation, so cards can follow the reader's interface
 * language. Stories without translations are returned unchanged.
 */
export function withVariants(a: Article): Article {
  if (!a.translations?.length) return a;
  const variants: NonNullable<Article["variants"]> = {
    [a.language]: { title: a.title, href: `/${a.category}/${a.slug}`, language: a.language },
  };
  for (const t of a.translations) {
    const other = articles.find((x) => x.slug === t.slug && x.category === t.category);
    if (other) variants[t.language] = { title: other.title, href: `/${t.category}/${t.slug}`, language: t.language };
  }
  return { ...a, variants };
}

