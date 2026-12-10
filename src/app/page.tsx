import type { Metadata } from "next";
import type { HomepageSectionKey } from "@/types/content";
import { getHomepageData } from "@/services/homepage";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/common/JsonLd";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { BreakingTicker } from "@/components/news/BreakingTicker";
import { TopEntertainment } from "@/components/homepage/TopEntertainment";
import { ClubBanner } from "@/components/membership/ClubBanner";
import {
  BetweenSectionsAd,
  BuzzSection,
  HeadlinesSection,
  LatestVideosSection,
  RegionalColumns,
  ReelsSection,
  Top5Section,
} from "@/components/homepage/HomeSections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Sections rendered eagerly (ticker, A1, lead stories); the rest use content-visibility. */
const ABOVE_FOLD_SECTIONS = 3;

/** Tells search engines who publishes the site. Add `logo` and `sameAs` once the official logo and accounts are confirmed. */
const siteData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "NewsMediaOrganization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      description: site.description,
      inLanguage: ["en", "pa", "hi"],
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default async function HomePage() {
  const { sections, breaking, headlines, leadId, releases, shorts, longVideos, regions, charts, buzz, buzzTopics } =
    await getHomepageData();

  // Each key maps to one editor-orderable section (homepage_sections table).
  const render: Record<HomepageSectionKey, () => React.ReactNode> = {
    "ad-a1": () => <AdSlot slot="A1" page="home" variant="band" />,
    breaking: () => <BreakingTicker items={breaking} appearance="red" />,
    featured: () => <HeadlinesSection stories={headlines} leadId={leadId} />,
    "movie-banner": () => <TopEntertainment charts={charts.charts} releases={releases} />,
    reels: () => <ReelsSection videos={shorts} />,
    "latest-videos": () => <LatestVideosSection videos={longVideos} shorts={shorts.filter((v) => v.platform === "youtube")} />,
    regional: () => (
      <RegionalColumns columns={regions} />
    ),
    "ad-a4": () => <BetweenSectionsAd />,
    "entertainment-top5": () => <Top5Section charts={charts.charts} releases={releases} weekLabel={charts.weekLabel} />,
    "entertainment-buzz": () => (
      <BuzzSection articles={buzz} topics={buzzTopics} />
    ),
    club: () => <ClubBanner />,
  };

  return (
    <>
      <JsonLd data={siteData} />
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
