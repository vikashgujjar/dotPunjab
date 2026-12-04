import type { Article } from "@/types/content";
import {
  getArticlesByCategory,
  getBreaking,
  getCharts,
  getFeatured,
  getHomepageSections,
  getLatest,
  getLongVideos,
  getShorts,
  getWeeklyPicks,
  withVariants,
} from "./content";

/**
 * Everything the homepage shows, loaded once. The live homepage and the
 * design-variation previews all render from this, so every design shows the
 * same stories, picks, videos and charts (only the presentation differs).
 */
export async function getHomepageData() {
  const [sections, breaking, featured, picks, shorts, longVideos, punjab, india, world, charts, entertainment] =
    await Promise.all([
      getHomepageSections(),
      getBreaking(),
      getFeatured(),
      getWeeklyPicks(),
      getShorts(),
      getLongVideos(4),
      getArticlesByCategory("punjab", { limit: 6 }),
      getArticlesByCategory("india", { limit: 6 }),
      getArticlesByCategory("world", { limit: 6 }),
      getCharts(),
      getArticlesByCategory("entertainment", { limit: 8 }),
    ]);

  const featuredIds = [featured.hero.id, ...featured.supporting.map((a) => a.id)];
  const latest = await getLatest(5, featuredIds);
  const notFeatured = (list: Article[], n = 3) => list.filter((a) => !featuredIds.includes(a.id)).slice(0, n);

  return {
    sections,
    breaking,
    featured: { ...featured, hero: withVariants(featured.hero), supporting: featured.supporting.map(withVariants) },
    latest: latest.map(withVariants),
    picks,
    shorts,
    longVideos,
    regions: [
      { slug: "punjab" as const, title: "Punjab", articles: notFeatured(punjab).map(withVariants) },
      { slug: "india" as const, title: "India", articles: notFeatured(india).map(withVariants) },
      { slug: "world" as const, title: "World", articles: notFeatured(world).map(withVariants) },
    ],
    charts,
    /** Entertainment stories not already in the featured block: the live homepage shows these three. */
    buzz: notFeatured(entertainment.slice(0, 4), 3).map(withVariants),
    /** The same stories plus the next ones, for layouts with a larger grid. */
    buzzExtended: notFeatured(entertainment, 5),
  };
}

export type HomepageData = Awaited<ReturnType<typeof getHomepageData>>;
