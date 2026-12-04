import Link from "next/link";
import type { Article } from "@/types/content";
import { ViewAllLink } from "@/components/common/SectionHeading";
import { formatTime } from "@/lib/format";
import { articleHref, CategoryLabel } from "./ArticleCard";

/** Numbered "Latest" rail beside the lead story. */
export function LatestHeadlines({ articles }: { articles: Article[] }) {
  return (
    <section aria-labelledby="latest-headlines" className="rounded-card bg-soft p-5 lg:p-6">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 id="latest-headlines" className="section-title flex items-center gap-2.5 text-[1.5rem]">
          <span className="live-dot size-2 rounded-full bg-brand" aria-hidden />
          Latest
        </h2>
        <ViewAllLink href="/breaking-news" />
      </div>
      <ol>
        {articles.map((a, i) => (
          <li key={a.id} className="border-b border-line last:border-0">
            <Link href={articleHref(a)} className="group flex gap-4 py-4" lang={a.language}>
              <span className="rank-numeral w-7 shrink-0 pt-1 text-[2.1rem]" data-top={i === 0} aria-hidden>
                {i + 1}
              </span>
              <span className="min-w-0">
                <CategoryLabel article={a} className="mb-1 !text-[10px]" />
                <span className="headline block text-[1rem] !leading-snug">
                  <span className="link-headline">{a.title}</span>
                </span>
                <time dateTime={a.publishedAt} className="mt-1.5 block text-xs text-muted">
                  {formatTime(a.publishedAt)} IST
                </time>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
