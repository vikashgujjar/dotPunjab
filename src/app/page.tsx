import type { Metadata } from "next";
import { T } from "@/components/i18n/T";
import type { HomepageSectionKey } from "@/types/content";
import { getHomepageData } from "@/services/homepage";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { BreakingTicker } from "@/components/news/BreakingTicker";
import { MovieBanner } from "@/components/entertainment/MovieBanner";
import { Top5Board } from "@/components/entertainment/Top5Board";
import { ClubBanner } from "@/components/membership/ClubBanner";
import {
  BetweenSectionsAd,
  BlockHeading,
  BuzzSection,
  FeaturedSection,
  LatestVideosSection,
  RegionalColumns,
  ReelsSection,
} from "@/components/homepage/HomeSections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Sections rendered eagerly (ticker, A1, lead stories); the rest use content-visibility. */
const ABOVE_FOLD_SECTIONS = 3;

export default async function HomePage() {
  const { sections, breaking, featured, latest, picks, shorts, longVideos, regions, charts, buzz } =
    await getHomepageData();

  // Each key maps to one editor-orderable section (homepage_sections table).
  const render: Record<HomepageSectionKey, () => React.ReactNode> = {
    "ad-a1": () => <AdSlot slot="A1" page="home" variant="band" />,
    breaking: () => <BreakingTicker items={breaking} appearance="red" />,
    featured: () => (
      <FeaturedSection hero={featured.hero} supporting={featured.supporting} latest={latest} />
    ),
    "movie-banner": () => <MovieBanner picks={picks} />,
    reels: () => <ReelsSection videos={shorts} />,
    "latest-videos": () => <LatestVideosSection videos={longVideos} />,
    regional: () => (
      <RegionalColumns columns={regions} />
    ),
    "ad-a4": () => <BetweenSectionsAd />,
    "entertainment-top5": () => (
      <section aria-labelledby="top5-title">
        <div className="container-site pt-6 pb-10 lg:pt-8 lg:pb-12">
          <BlockHeading id="top5-title" title="Entertainment Top 5" />
          <Top5Board charts={charts.charts} />
          <p className="mt-4 text-xs text-muted">
            <T>Dot Punjab Weekly Picks</T> · {charts.weekLabel}.{" "}
            <T>Rankings are chosen by Dot Punjab editors and are never sold. Audience favourites are shown separately.</T>
          </p>
        </div>
      </section>
    ),
    "entertainment-buzz": () => (
      <BuzzSection articles={buzz} />
    ),
    club: () => <ClubBanner />,
  };

  return (
    <>
      <h1 className="sr-only">Dot Punjab TV — News, culture and entertainment from Punjab, India and the world</h1>
      {sections.map((s, i) => (
        // The first sections form the opening screen; later ones defer layout until scrolled near.
        <div key={s.key} data-section={s.key} className={i >= ABOVE_FOLD_SECTIONS ? "defer-render" : undefined}>
          {render[s.key]()}
        </div>
      ))}
    </>
  );
}
