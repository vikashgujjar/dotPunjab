import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Languages } from "lucide-react";
import type { Article } from "@/types/content";
import { categories, site } from "@/lib/site";
import { formatDateTime, languageLabel, languageName } from "@/lib/format";
import { getLatest, getRelated } from "@/services/content";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { ShareBar } from "@/components/common/ShareBar";
import { SaveButton } from "@/components/membership/SaveButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { JsonLd } from "@/components/common/JsonLd";
import { ArticleCard, ArticleRow, articleHref } from "./ArticleCard";

/** Full article page body, shared by /[category]/[slug] and /entertainment/[slug]. */
export async function ArticleView({ article }: { article: Article }) {
  const c = categories[article.category];
  const url = new URL(articleHref(article), site.url).toString();
  const [related, latest] = await Promise.all([getRelated(article, 3), getLatest(5, [article.id])]);

  return (
    <article lang={article.language}>
      <AdSlot slot="A1" page="article" category={article.category} className="container-site pt-4" />
      <div className="container-site pt-6 lg:pt-8">
        <Breadcrumbs
          items={[
            { label: c.name, href: `/${c.slug}` },
            ...(article.subcategory ? [{ label: article.subcategory }] : []),
          ]}
        />
      </div>

      <div className="container-site grid gap-10 pt-5 pb-12 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <header className="max-w-3xl">
            <p className="kicker text-brand">
              {c.name}
              {article.subcategory && <span className="text-muted"> · {article.subcategory}</span>}
            </p>
            <h1 className="headline mt-3 text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem]">{article.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-graphite sm:text-xl">{article.summary}</p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
              <div className="flex items-center gap-3">
                <span className="font-display grid size-11 place-items-center rounded-full bg-ink text-lg font-black text-white" aria-hidden>
                  {article.author.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div className="text-sm">
                  <p className="font-bold">{article.author.name}</p>
                  <p className="text-muted">
                    {article.author.role} ·{" "}
                    <time dateTime={article.publishedAt}>{formatDateTime(article.publishedAt)}</time>
                    {article.updatedAt && (
                      <>
                        {" "}· Updated <time dateTime={article.updatedAt}>{formatDateTime(article.updatedAt)}</time>
                      </>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShareBar url={url} title={article.title} />
                <SaveButton title={article.title} />
              </div>
            </div>

            {article.translations && article.translations.length > 0 && (
              <nav aria-label="Read in another language" className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <Languages className="size-4 text-muted" aria-hidden />
                <span className="text-muted">Also in</span>
                {article.translations.map((t) => (
                  <Link
                    key={t.language}
                    href={`/${t.category}/${t.slug}`}
                    lang={t.language}
                    hrefLang={t.language}
                    className="native-label rounded-full border border-line px-3 py-1 font-semibold hover:border-ink"
                    title={languageName[t.language]}
                  >
                    {languageLabel[t.language]}
                  </Link>
                ))}
              </nav>
            )}
          </header>

          <figure className="mt-7">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xs bg-mist">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1320px) 860px, (min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted">
              {article.image.alt}. Photo: {article.image.credit}
            </figcaption>
          </figure>

          <div className="prose-article mt-8 max-w-[68ch]">
            {article.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {article.correction && (
            <aside className="mt-6 flex max-w-[68ch] gap-3 rounded-sm border-l-4 border-brand bg-brand-tint p-4 text-sm">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
              <div>
                <p className="font-bold">Correction</p>
                <p className="mt-1 text-graphite">{article.correction}</p>
                <Link href="/corrections" className="mt-1 inline-block font-semibold text-brand underline">
                  Our corrections policy
                </Link>
              </div>
            </aside>
          )}

          <div className="mt-8 flex max-w-[68ch] flex-wrap gap-2">
            {article.tags.map((t) => (
              <Link
                key={t}
                href={`/tag/${encodeURIComponent(t.toLowerCase())}`}
                className="rounded-xs bg-mist px-3 py-1.5 text-[13px] font-semibold text-graphite hover:bg-ink hover:text-white"
              >
                #{t}
              </Link>
            ))}
          </div>

          {/* A5: after the main content (brief sheet 4) */}
          <AdSlot slot="A5" page="article" category={article.category} className="mt-10 max-w-[720px]" />
        </div>

        <aside className="flex flex-col gap-8" aria-label="More from Dot Punjab TV">
          {/* Desktop only: on mobile A5 already follows the article, and ads must not stack (brief §10). */}
          <AdSlot slot="A2" page="article" category={article.category} className="hidden lg:block" />
          <section aria-labelledby="side-latest" className="lg:sticky lg:top-16">
            <SectionHeading title={<span id="side-latest">Latest</span>} />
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

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-line bg-mist py-10 lg:py-14">
          <div className="container-site">
            <SectionHeading title={<span id="related">Related stories</span>} />
            <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: article.title,
          description: article.summary,
          inLanguage: article.language,
          image: [new URL(article.image.src, site.url).toString()],
          datePublished: article.publishedAt,
          dateModified: article.updatedAt ?? article.publishedAt,
          author: [{ "@type": "Person", name: article.author.name }],
          publisher: { "@type": "NewsMediaOrganization", name: site.name, url: site.url },
          mainEntityOfPage: url,
          articleSection: c.name,
          keywords: article.tags.join(", "),
        }}
      />
    </article>
  );
}
