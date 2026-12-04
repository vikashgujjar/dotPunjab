import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchIcon } from "lucide-react";
import { searchArticles } from "@/services/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleRow } from "@/components/news/ArticleCard";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false },
};

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <>
      <PageHeader title="Search" crumbs={[{ label: "Search" }]}>
        <Suspense fallback={<SearchForm />}>
          <SearchFormWithQuery searchParams={searchParams} />
        </Suspense>
      </PageHeader>
      <div className="container-site py-8 lg:py-10">
        <Suspense fallback={<ResultsSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function getQuery(searchParams: PageProps<"/search">["searchParams"]) {
  const q = (await searchParams).q;
  return (Array.isArray(q) ? q[0] : q)?.slice(0, 100) ?? "";
}

async function SearchFormWithQuery({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  return <SearchForm defaultValue={await getQuery(searchParams)} />;
}

function SearchForm({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form action="/search" role="search" aria-label="Search again" className="flex max-w-2xl gap-2">
      <label htmlFor="search-page-input" className="sr-only">
        Search stories
      </label>
      <input
        id="search-page-input"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Search stories, places, topics…"
        className="field h-12 text-base"
      />
      <button type="submit" className="btn btn-primary h-12">
        <SearchIcon className="size-4" aria-hidden />
        Search
      </button>
    </form>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const q = await getQuery(searchParams);
  if (!q) {
    return <p className="text-muted">Type a word above, such as &ldquo;Malerkotla&rdquo;, &ldquo;music&rdquo; or &ldquo;farmers&rdquo;.</p>;
  }
  const results = await searchArticles(q);
  return (
    <section aria-live="polite" aria-labelledby="results-heading">
      <h2 id="results-heading" className="sr-only">Search results</h2>
      <p className="mb-4 text-sm font-semibold text-muted">
        {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{q}&rdquo;
      </p>
      {results.length === 0 ? (
        <p className="rounded-sm bg-mist p-6">No stories matched. Try a shorter or different word.</p>
      ) : (
        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {results.map((a) => (
            <li key={a.id}>
              <ArticleRow article={a} showCategory />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ResultsSkeleton() {
  return (
    <div className="max-w-3xl space-y-4" aria-hidden>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex animate-pulse gap-4">
          <div className="h-[72px] w-[108px] rounded-xs bg-mist" />
          <div className="flex-1 space-y-2 py-2">
            <div className="h-3 w-24 rounded bg-mist" />
            <div className="h-4 w-full rounded bg-mist" />
          </div>
        </div>
      ))}
    </div>
  );
}
