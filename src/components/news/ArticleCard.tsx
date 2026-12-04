import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Clock } from "lucide-react";
import type { Article } from "@/types/content";
import { categories } from "@/lib/site";
import { formatDate } from "@/lib/format";

export const articleHref = (a: Pick<Article, "category" | "slug">) => `/${a.category}/${a.slug}`;

/** Section · Subcategory label. `accentClass` lets a block apply its own identity colour. */
export function CategoryLabel({
  article,
  tone = "brand",
  className = "",
  accentClass,
}: {
  article: Article;
  tone?: "brand" | "light";
  className?: string;
  accentClass?: string;
}) {
  const cat = categories[article.category]?.name;
  const main = tone === "light" ? "text-white" : (accentClass ?? "text-brand");
  return (
    <p className={`kicker ${main} ${className}`}>
      {cat}
      {article.subcategory && (
        <span className={tone === "light" ? "text-white/85" : "text-muted"}>
          <span className="mx-1.5 opacity-60" aria-hidden>
            /
          </span>
          {article.subcategory}
        </span>
      )}
    </p>
  );
}

export function ArticleMeta({ article, tone = "dark" }: { article: Article; tone?: "dark" | "light" }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${tone === "light" ? "text-white/80" : "text-muted"}`}>
      <span className={`font-semibold ${tone === "light" ? "text-white" : "text-ink"}`}>{article.author.name}</span>
      <span aria-hidden>·</span>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3" aria-hidden />
        {article.readingMinutes} min read
      </span>
    </p>
  );
}

/**
 * Lead story (feature card): large image with an editorial headline below it.
 * `lcp`: this image is the page's main image, so fetch it first (Next 16: loading + fetchPriority).
 */
export function HeroArticle({ article, lcp = true }: { article: Article; lcp?: boolean }) {
  return (
    <article className="group" lang={article.language}>
      <Link href={articleHref(article)} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-mist sm:aspect-[3/2] xl:aspect-[4/3]">
          <Image
            src={article.image.src}
            alt={article.image.alt}
            fill
            loading={lcp ? "eager" : "lazy"}
            fetchPriority={lcp ? "high" : "auto"}
            sizes="(min-width: 1320px) 760px, (min-width: 1024px) 58vw, 100vw"
            className="img-zoom object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-ink uppercase shadow-sm backdrop-blur">
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-brand align-middle" aria-hidden />
            Lead story
          </span>
        </div>
        <div className="hero-enter pt-5 sm:pt-6">
          <CategoryLabel article={article} />
          <h2 className="headline-xl mt-3 text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] xl:text-[3.4rem]">
            <span className="link-headline">{article.title}</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-muted sm:text-lg">{article.summary}</p>
          <div className="mt-4">
            <ArticleMeta article={article} />
          </div>
        </div>
      </Link>
    </article>
  );
}

/** Editorial card: 3:2 image, label, headline, meta. */
export function ArticleCard({
  article,
  showSummary = false,
  size = "md",
  className = "",
}: {
  article: Article;
  showSummary?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const title =
    size === "lg"
      ? "text-[1.5rem] sm:text-[1.85rem]"
      : size === "sm"
        ? "text-[1.0625rem]"
        : "text-[1.1875rem] sm:text-[1.3rem]";
  return (
    <article className={`group flex flex-col ${className}`} lang={article.language}>
      <Link href={articleHref(article)} className="block overflow-hidden rounded-card bg-mist" tabIndex={-1} aria-hidden>
        <div className="relative aspect-[3/2]">
          <Image
            src={article.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="img-zoom object-cover"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <CategoryLabel article={article} className="mb-2" />
        <h3 className={`headline ${title}`}>
          <Link href={articleHref(article)} className="link-headline">
            {article.title}
          </Link>
        </h3>
        {showSummary && <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{article.summary}</p>}
        <div className="mt-auto pt-3.5">
          <ArticleMeta article={article} />
        </div>
      </div>
    </article>
  );
}

/**
 * Supporting story beside the lead: stacked image + headline on tablet/desktop,
 * a compact thumbnail row on phones (so the lead stays dominant).
 */
export function SupportingCard({ article }: { article: Article }) {
  return (
    <article className="group h-full" lang={article.language}>
      <Link href={articleHref(article)} className="grid h-full grid-cols-[116px_1fr] gap-4 sm:flex sm:flex-col sm:gap-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-mist sm:aspect-[16/10]">
          <Image
            src={article.image.src}
            alt={article.image.alt}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 116px"
            className="img-zoom object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col sm:pt-4">
          <CategoryLabel article={article} className="mb-1.5" />
          <h3 className="headline text-[1.05rem] sm:text-[1.3rem]">
            <span className="link-headline">{article.title}</span>
          </h3>
          <p className="mt-2 hidden text-sm leading-relaxed text-muted sm:line-clamp-3">{article.summary}</p>
          <span className="mt-auto hidden items-center gap-1 pt-3 text-[13px] font-bold text-ink sm:inline-flex">
            Read story
            <ArrowUpRight className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}

/** Compact row: thumbnail left, headline right. */
export function ArticleRow({
  article,
  showChevron = false,
  thumb = "md",
  showCategory = false,
}: {
  article: Article;
  showChevron?: boolean;
  thumb?: "sm" | "md";
  showCategory?: boolean;
}) {
  return (
    <article className="group" lang={article.language}>
      <Link href={articleHref(article)} className="flex items-center gap-4 py-3.5">
        <div
          className={`relative shrink-0 overflow-hidden rounded-card bg-mist ${
            thumb === "sm" ? "h-[64px] w-[88px]" : "h-[76px] w-[112px]"
          }`}
        >
          <Image src={article.image.src} alt="" fill sizes="112px" className="img-zoom object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          {showCategory && <CategoryLabel article={article} className="mb-1 !text-[10px]" />}
          <h3 className="headline text-[1rem] !leading-snug">
            <span className="link-headline">{article.title}</span>
          </h3>
          {!showCategory && (
            <time dateTime={article.publishedAt} className="mt-1.5 block text-xs text-muted">
              {formatDate(article.publishedAt)}
            </time>
          )}
        </div>
        {showChevron && (
          <ChevronRight className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden />
        )}
      </Link>
    </article>
  );
}
