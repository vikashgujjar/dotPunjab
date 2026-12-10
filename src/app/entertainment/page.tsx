import type { Metadata } from "next";
import { Film, Music2 } from "lucide-react";
import type { ChartLanguage } from "@/types/content";
import { getArticlesByCategory, getCharts, getWeeklyPicks } from "@/services/content";
import { MovieBanner } from "@/components/entertainment/MovieBanner";
import { MovieCardFull, SongCardFull } from "@/components/entertainment/EntertainmentCards";
import { Breadcrumbs, SubNav } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { ArticleCard, HeroArticle } from "@/components/news/ArticleCard";

export const metadata: Metadata = {
  title: "Entertainment — Weekly Top 5 Movies and Songs",
  description:
    "Dot Punjab Weekly Picks: the Top 5 Punjabi, Hindi and English movies and songs, plus entertainment news.",
  alternates: { canonical: "/entertainment" },
};

const LANGS: { key: ChartLanguage; label: string; native?: string; nativeLang?: string }[] = [
  { key: "punjabi", label: "Punjabi", native: "ਪੰਜਾਬੀ", nativeLang: "pa" },
  { key: "hindi", label: "Hindi", native: "हिंदी", nativeLang: "hi" },
  { key: "english", label: "English" },
];

export default async function EntertainmentPage() {
  const [picks, { charts, weekLabel }, news] = await Promise.all([
    getWeeklyPicks(),
    getCharts(),
    getArticlesByCategory("entertainment"),
  ]);
  const [lead, ...moreNews] = news;

  return (
    <>
      <AdSlot slot="A1" page="entertainment" className="container-site pt-4" />
      <div className="container-site pt-6 pb-4">
        <Breadcrumbs items={[{ label: "Entertainment" }]} />
      </div>
      <MovieBanner picks={picks} page="entertainment" headingLevel="h1" />

      <section id="top-5" aria-labelledby="top5" className="scroll-mt-28 bg-mist py-10 lg:py-14">
        <div className="container-site">
          <SectionHeading
            kicker="Dot Punjab Weekly Picks"
            title={<span id="top5">Weekly Top 5</span>}
          >
            <span className="text-[13px] font-semibold text-muted">{weekLabel}</span>
          </SectionHeading>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-sm text-muted">
              Six lists, 30 picks, updated every week by our editors. Rankings are never sold; sponsors buy a labelled
              advertising space only. Audience favourites, when they launch, will appear separately.
            </p>
            <SubNav items={LANGS.map((l) => ({ label: l.label, href: `#top-5-${l.key}` }))} />
          </div>

          <div className="space-y-12">
            {LANGS.map((l) => (
              <section key={l.key} id={`top-5-${l.key}`} aria-labelledby={`t5-${l.key}`} className="scroll-mt-28">
                <div className="mb-5 flex items-center gap-3">
                  <h3 id={`t5-${l.key}`} className="font-display bg-brand px-3 py-1.5 text-2xl font-black text-white uppercase">
                    {l.label}
                  </h3>
                  {l.native && (
                    <span lang={l.nativeLang} className="native-label text-lg font-semibold text-muted">
                      {l.native}
                    </span>
                  )}
                </div>
                <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
                      <Film className="size-4 text-brand" aria-hidden /> Top 5 Movies
                    </h4>
                    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      {charts[l.key].movies.map(({ rank, item }) => (
                        <li key={item.id} className={rank === 5 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}>
                          <MovieCardFull movie={item} rank={rank} />
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
                      <Music2 className="size-4 text-brand" aria-hidden /> Top 5 Songs
                    </h4>
                    <ol className="grid gap-3">
                      {charts[l.key].songs.map(({ rank, item }) => (
                        <li key={item.id}>
                          <SongCardFull song={item} rank={rank} />
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {lead && (
        <section aria-labelledby="ent-news" className="reveal container-site py-10 lg:py-14">
          <SectionHeading title={<span id="ent-news" className="scroll-mt-12">Entertainment news</span>} />
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <HeroArticle article={lead} lcp={false} />
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              {moreNews.slice(0, 2).map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </div>
          {moreNews.length > 2 && (
            <ul className="mt-9 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {moreNews.slice(2).map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}
