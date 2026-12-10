import type { Article } from "@/types/content";
import {
  getArticlesByCategory,
  getBreaking,
  getCharts,
  getFeatured,
  getHomepageSections,
  getLatestPunjabiReleases,
  getLongVideos,
  getShorts,
  withVariants,
} from "./content";
import { getYouTubeUploads } from "./youtube";

/**
 * Everything the homepage shows, loaded once. The live homepage and the
 * design-variation previews all render from this, so every design shows the
 * same stories, picks, videos and charts (only the presentation differs).
 */
export async function getHomepageData() {
  const [sections, breaking, featured, releases, storedShorts, storedVideos, punjab, india, world, charts, entertainment] =
    await Promise.all([
      getHomepageSections(),
      getBreaking(),
      getFeatured(),
      getLatestPunjabiReleases(),
      getShorts(),
      getLongVideos(),
      getArticlesByCategory("punjab", { limit: 6 }),
      getArticlesByCategory("india", { limit: 6 }),
      getArticlesByCategory("world", { limit: 6 }),
      getCharts(),
      getArticlesByCategory("entertainment"),
    ]);

  // With the official YouTube channel connected, its uploads replace the stored YouTube
  // ones; Instagram and Facebook reels stay. Newest first across all platforms.
  const [channelVideos, channelShorts] = await Promise.all([getYouTubeUploads("long"), getYouTubeUploads("short")]);
  const longVideos = channelVideos?.length ? channelVideos : storedVideos;
  const shorts = channelShorts?.length
    ? [...channelShorts, ...storedShorts.filter((v) => v.platform !== "youtube")].sort((a, b) =>
        b.publishedAt.localeCompare(a.publishedAt),
      )
    : storedShorts;

  // DOT Punjab Headlines: the two newest stories of each section, dealt in turn
  // (Punjab, India, World, Entertainment, Punjab…). The editors' lead story
  // always takes the first place of its own section.
  const { hero } = featured;
  const newestTwo = [punjab, india, world, entertainment].map((list) =>
    (list.some((a) => a.category === hero.category) ? [hero, ...list.filter((a) => a.id !== hero.id)] : list).slice(0, 2),
  );
  const headlines = [0, 1].flatMap((i) => newestTwo.flatMap((list) => list[i] ?? []));
  const headlineIds = headlines.map((a) => a.id);
  /** Stories already in the headlines are not repeated further down the page. */
  const notFeatured = (list: Article[], n = 3) => list.filter((a) => !headlineIds.includes(a.id)).slice(0, n);

  // DOT Punjab Entertainment Buzz: stories the editors feature first, the rest newest first.
  const buzzOrder = [...entertainment.filter((a) => a.isFeatured), ...entertainment.filter((a) => !a.isFeatured)];
  const tagCount = new Map<string, number>();
  for (const tag of entertainment.flatMap((a) => a.tags)) tagCount.set(tag, (tagCount.get(tag) ?? 0) + 1);

  return {
    sections,
    breaking,
    headlines: headlines.map(withVariants),
    leadId: hero.id,
    releases,
    shorts,
    longVideos,
    regions: [
      { slug: "punjab" as const, title: "Punjab", articles: notFeatured(punjab).map(withVariants) },
      { slug: "india" as const, title: "India", articles: notFeatured(india).map(withVariants) },
      { slug: "world" as const, title: "World", articles: notFeatured(world).map(withVariants) },
    ],
    charts,
    /** Entertainment stories not already in the headlines: the live homepage shows these three. */
    buzz: notFeatured(buzzOrder, 3).map(withVariants),
    /** The most used topics of the entertainment stories; each has a tag page. */
    buzzTopics: [...tagCount].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([tag]) => tag),
    /** The same stories plus the next ones, for layouts with a larger grid. */
    buzzExtended: notFeatured(buzzOrder, 5),
  };
}

export type HomepageData = Awaited<ReturnType<typeof getHomepageData>>;
