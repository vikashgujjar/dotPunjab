import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import { getArticlesByTag } from "@/services/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleCard } from "@/components/news/ArticleCard";

export function generateStaticParams() {
  const tags = new Set(articles.flatMap((a) => a.tags.map((t) => t.toLowerCase())));
  // Raw values: Next.js encodes them for the URL itself (encoding here caused 404s for "Rural Punjab", ਖੇਤੀਬਾੜੀ…).
  return [...tags].map((tag) => ({ tag }));
}

/** Params may arrive encoded or decoded depending on how the page was reached. */
function readTag(raw: string) {
  try {
    return decodeURIComponent(raw).toLowerCase();
  } catch {
    return raw.toLowerCase();
  }
}

export async function generateMetadata({ params }: PageProps<"/tag/[tag]">): Promise<Metadata> {
  const tag = readTag((await params).tag);
  return { title: `#${tag}`, alternates: { canonical: `/tag/${encodeURIComponent(tag)}` } };
}

export default async function TagPage({ params }: PageProps<"/tag/[tag]">) {
  const tag = readTag((await params).tag);
  const list = await getArticlesByTag(tag);
  if (list.length === 0) notFound();
  const label = list[0].tags.find((t) => t.toLowerCase() === tag) ?? tag;
  return (
    <>
      <PageHeader title={`#${label}`} intro={`${list.length} ${list.length === 1 ? "story" : "stories"} tagged ${label}.`} crumbs={[{ label: "Topics" }, { label }]} />
      <ul className="container-site grid gap-x-6 gap-y-9 py-8 sm:grid-cols-2 lg:grid-cols-3 lg:py-10">
        {list.map((a) => (
          <li key={a.id}>
            <ArticleCard article={a} showSummary />
          </li>
        ))}
      </ul>
    </>
  );
}
