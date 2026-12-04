import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CategorySlug } from "@/types/content";
import { categories } from "@/lib/site";
import { getArticlesByCategory, getBreaking, getLatest } from "@/services/content";
import { PageHeader, SubNav } from "@/components/layout/PageHeader";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { ArticleCard, ArticleRow } from "@/components/news/ArticleCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BreakingList } from "@/components/news/BreakingList";
import { formatTime } from "@/lib/format";

const LISTING = ["punjab", "india", "world", "opinion", "breaking-news"] as const;
type ListingSlug = (typeof LISTING)[number];

export function generateStaticParams() {
  return LISTING.map((category) => ({ category }));
}

const isListing = (s: string): s is ListingSlug => (LISTING as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isListing(category)) return {};
  const c = categories[category];
  return {
    title: c.name,
    description: c.description,
    alternates: { canonical: `/${category}` },
    openGraph: { title: `${c.name} | Dot Punjab TV`, description: c.description },
  };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const { category } = await params;
  if (!isListing(category)) notFound();
  const c = categories[category as CategorySlug];

  if (category === "breaking-news") return <BreakingNewsPage />;

  const all = await getArticlesByCategory(category);
  const [lead, ...rest] = all;
  const side = rest.slice(0, 4);
  const subs = (c.subcategories ?? []).map((s) => ({
    name: s,
    articles: all.filter((a) => a.subcategory === s),
  })).filter((s) => s.articles.length > 0);

  return (
    <>
      <AdSlot slot="A1" page="category" category={category} className="container-site pt-4" />
      <PageHeader
        title={c.name}
        intro={c.description}
        crumbs={[{ label: c.name }]}
        kicker={category === "opinion" ? "Editorials & columns" : undefined}
      >
        {subs.length > 1 && (
          <SubNav items={subs.map((s) => ({ label: s.name, href: `#${slugify(s.name)}` }))} />
        )}
      </PageHeader>

      {lead && (
        <section aria-labelledby="top-stories" className="container-site py-8 lg:py-10">
          <h2 id="top-stories" className="sr-only">Top {c.name} stories</h2>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
            <div className="grid min-w-0 gap-8 md:grid-cols-[1.35fr_1fr]">
              <ArticleCard article={lead} size="lg" showSummary />
              <ul className="divide-y divide-line border-y border-line md:border-t-0">
                {side.map((a) => (
                  <li key={a.id}>
                    <ArticleRow article={a} showCategory />
                  </li>
                ))}
              </ul>
            </div>
            <AdSlot slot="A2" page="category" category={category} className="mx-auto w-full max-w-[420px] lg:max-w-none" />
          </div>
        </section>
      )}

      {subs.map((s, i) => (
        <div key={s.name}>
        {/* A4 sits between the first and second topic blocks, away from A2 (brief §10: don't stack ads). */}
        {i === 1 && <AdSlot slot="A4" page="category" category={category} className="container-site py-4" />}
        <section
          id={slugify(s.name)}
          aria-labelledby={`h-${slugify(s.name)}`}
          className="reveal container-site scroll-mt-28 py-8 lg:py-10"
        >
          <SectionHeading title={<span id={`h-${slugify(s.name)}`}>{s.name}</span>} />
          <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {s.articles.map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} showSummary />
              </li>
            ))}
          </ul>
        </section>
        </div>
      ))}
      {subs.length === 1 && <AdSlot slot="A4" page="category" category={category} className="container-site py-4" />}
      {subs.length === 0 && all.length === 0 && (
        <p className="container-site py-16 text-center text-muted">No stories here yet. Please check back soon.</p>
      )}
    </>
  );
}

async function BreakingNewsPage() {
  const c = categories["breaking-news"];
  const [alerts, breakingStories, latest] = await Promise.all([
    getBreaking(),
    getArticlesByCategory("breaking-news"),
    getLatest(9),
  ]);
  return (
    <>
      <AdSlot slot="A1" page="category" className="container-site pt-4" />
      <PageHeader title={c.name} intro={c.description} crumbs={[{ label: c.name }]} />
      <div className="container-site grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-10 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <section aria-labelledby="alerts">
            <SectionHeading title={<span id="alerts">Live alerts</span>} />
            <BreakingList
              items={alerts.map((a) => ({ ...a, time: formatTime(a.startsAt) }))}
            />
          </section>
          <section aria-labelledby="developing" className="mt-12">
            <SectionHeading title={<span id="developing">Developing stories</span>} />
            <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2">
              {breakingStories.map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} showSummary />
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="flex flex-col gap-8">
          <AdSlot slot="A2" page="category" className="mx-auto w-full max-w-[420px] lg:max-w-none" />
          <section aria-labelledby="latest">
            <SectionHeading title={<span id="latest">Latest</span>} as="h2" />
            <ul className="divide-y divide-line">
              {latest.map((a) => (
                <li key={a.id}>
                  <ArticleRow article={a} thumb="sm" showCategory />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
